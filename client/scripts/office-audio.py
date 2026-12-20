"""Generate local speech and mouth cues. Requires kokoro-onnx, onnx, ffmpeg, Node."""
import sys,onnx,json,subprocess,re
from pathlib import Path
from kokoro_onnx import Kokoro
from tempfile import TemporaryDirectory
root=Path(__file__).resolve().parents[1]
out=root/'public'/'narration'
out.mkdir(exist_ok=True)
# Expose Kokoro v1.0's per-token frame counts as a second output.
m=onnx.load('kokoro.onnx')
m.graph.node.append(onnx.helper.make_node('Identity',['/encoder/Gather_output_0'],['duration']))
m.graph.output.append(onnx.helper.make_tensor_value_info('duration',onnx.TensorProto.INT64,[None]))
with TemporaryDirectory() as tmp:
    path=str(Path(tmp)/'timed.onnx')
    onnx.save(m,path)
    import onnxruntime as rt
    options=rt.SessionOptions()
    options.intra_op_num_threads=1
    options.inter_op_num_threads=1
    k=Kokoro.from_session(rt.InferenceSession(path,options),'voices.bin')
lines=json.loads(subprocess.check_output(['node',root/'scripts'/'office-lines.mjs']))
cue_file=root/'src'/'city'/'mouthCues.json'
data=json.loads(cue_file.read_text()) if '--only-missing' in sys.argv and cue_file.exists() else {}
for key,row in lines.items():
    voice='am_michael' if row['host']=='director' else 'af_heart'
    for label,text in row['clips'].items():
        name=key+'-'+label
        if name in data and (out/(name+'.mp3')).is_file():continue
        text=re.sub(r'\b(CRM|ERP|SEO|QR|AI)\b',lambda m:' '.join(m[1]),text).replace('Askreative','Ask Creative')
        audio,sr,times=k.create_timed(text,voice=voice,speed=.96)
        assert times and times[-1].end<=len(audio)/sr+.05
        subprocess.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-b:a','72k',str(out/(name+'.mp3'))],input=audio.astype('<f4').tobytes(),check=True)
        cues=[]
        for t in times:
            p=t.phoneme
            if p in 'ˈˌː':continue
            shape=0 if p in ' ,.?!;:mbp' else 1 if p in 'fvszʃʒθð' else 2 if p in 'uwʊoɔɒ' else 3 if p in 'iɪɛeæ' else 4 if p in 'aɑʌɐəɚ' else 5
            cues.append([round(t.start*1000),round(t.end*1000),shape])
        data[name]=cues
        print(name,flush=True)
    print(key,len(data),flush=True)
cue_file.write_text(json.dumps(data,separators=(',',':')))
