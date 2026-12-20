"""Bake the CC0 MakeHuman mesh, targets and system pack to self-contained GLBs.
Run from the extracted pack directory with base.obj, default.mhskel, default_weights.mhw
and the target files listed in docs/askreative-city-assets.md alongside the folders.
Requires Python 3, numpy and ImageMagick 7.
"""
import json, re, struct, subprocess
from pathlib import Path
import numpy as np

out=Path(__file__).resolve().parents[1]/"public"/"staff"
out.mkdir(exist_ok=True)
rig=json.load(open('default.mhskel'))
weights=json.load(open('default_weights.mhw'))['weights']
def obj(file,skip=set()):
    xyz,uv,faces,ids=[],[],[],{}
    use=True
    for line in open(file):
        a=line.split()
        if not a:continue
        if a[0]=='v':xyz.append(a[1:4])
        elif a[0]=='vt':uv.append(a[1:3])
        elif a[0]=='g' and file=='base.obj':use=a[1]=='body'
        elif use and a[0]=='f':
            pairs=[tuple(int(v)-1 for v in p.split('/')[:2]) for p in a[1:]]
            if all(i in skip for i,_ in pairs):continue
            f=[ids.setdefault(p,len(ids)) for p in pairs]
            for i in range(2,len(f)):faces.append([f[0],f[i-1],f[i]])
    v,t=np.array(list(ids)).T
    uv=np.array(uv,float)[t]
    uv[:,1]=1-uv[:,1]
    return np.array(xyz,float),v,uv,np.array(faces)
base=obj('base.obj')[0]
def target(name):
    v=np.zeros_like(base)
    t=np.loadtxt(name+'.target')
    v[t[:,0].astype(int)]=t[:,1:]
    return v
def unit(x):return x/np.linalg.norm(x)
def rotate(u,v):
    u,v=unit(u),unit(v)
    x,y,z=np.cross(u,v)
    k=np.array([[0,-z,y],[z,0,-x],[-y,x,0]])
    return np.eye(3)+k+k@k/(1+np.dot(u,v))
def frame(a,b):
    z=unit(a); y=unit(np.cross(z,b)); x=np.cross(y,z)
    return np.column_stack((x,y,z))

def person(name,sex,hair,suit,mix,skin,standing=False):
    raw=base+sum(t*target(r+'-'+sex+'-young') for r,t in zip(['asian','african','caucasian'],mix))
    def joint(key):return raw[rig['joints'][rig['bones'][key]['head']]].mean(axis=0)
    hip=joint('upperleg01.L')
    scale=(1.72/np.ptp(raw[:13380,1])) if standing else .72/(joint('eye.L')[1]-hip[1])
    origin=np.array([0,-raw[:13380,1].min()*scale if standing else .53-hip[1]*scale,-hip[2]*scale])
    pts=raw*scale+origin
    def j(n):return joint(n)*scale+origin
    poses={}
    bones={'Root':[0,0,0],'Neck':j('neck02').tolist()}
    for side,sign in [('.L',1),('.R',-1)]:
        def place(parts,src,end,dst,dstEnd,extra=None):
            r=rotate(end-src,dstEnd-dst) if extra is None else extra
            for part in parts:poses[part+side]=(src,dst,r)
        shoulder,elbow,wrist=[j(k+side) for k in ['upperarm01','lowerarm01','wrist']]
        elbow2=np.array([.204*sign,1.065 if standing else .754,.083])
        wrist2=np.array([.139*sign,1.112 if standing else .838,.345])
        place(['upperarm01','upperarm02'],shoulder,elbow,shoulder,elbow2)
        place(['lowerarm01','lowerarm02'],elbow,wrist,elbow2,wrist2)
        fingers=[k[:-2] for k in weights if k.endswith(side) and k.startswith(('finger','metacarpal'))]
        hand=frame(j('finger3-2'+side)-wrist,j('finger5-1'+side)-j('finger2-1'+side))
        goal=frame(np.array([-.22*sign,-.09,1]),np.array([sign,0,0]))
        place(fingers+['wrist'],wrist,wrist,wrist2,wrist2,goal@hand.T)
        bones['Hand'+side[-1]]=wrist2.tolist()
        if not standing:
            thigh,knee,ankle=[j(k+side) for k in ['upperleg01','lowerleg01','foot']]
            k2=np.array([sign*.109,.5,.416])
            a2=np.array([sign*.118,.092,.38])
            place(['upperleg01','upperleg02'],thigh,knee,thigh,k2)
            place(['lowerleg01','lowerleg02'],knee,ankle,k2,a2)
            place(['foot']+[k[:-2] for k in weights if k.endswith(side) and k.startswith('toe')],ankle,ankle,a2,a2,np.eye(3))
    posed=np.zeros_like(raw)
    total=np.zeros(len(raw))
    for key,data in weights.items():
        ix,w=np.array(data).T
        ix=ix.astype(int)
        p=pts[ix]
        if key in poses:
            a,b,r=poses[key];p=(p-a)@r.T+b
        posed[ix]+=p*w[:,None]; total[ix]+=w
    valid=total>0
    posed[valid]/=total[valid,None]
    posed[~valid]=pts[~valid]
    gltf=dict(asset={'version':'2.0','generator':'Askreative Office / MakeHuman CC0'},scenes=[{'nodes':[]}],scene=0,
              nodes=[],meshes=[],accessors=[],bufferViews=[],skins=[],textures=[],materials=[],images=[])
    buf=bytearray()
    def view(blob):
        while len(buf)%4:buf.append(0)
        gltf['bufferViews'].append(dict(buffer=0,byteOffset=len(buf),byteLength=len(blob)))
        buf.extend(blob)
        return len(gltf['bufferViews'])-1
    def acc(a,typ=5126):
        v=np.asarray(a,dtype={5126:'<f4',5123:'<u2',5121:'u1'}[typ])
        item=dict(bufferView=view(v.tobytes()),componentType=typ,count=len(v),type={1:'SCALAR',2:'VEC2',3:'VEC3',4:'VEC4',16:'MAT4'}[v.shape[-1]])
        if v.shape[-1]==3:item.update(min=v.min(axis=0).tolist(),max=v.max(axis=0).tolist())
        gltf['accessors'].append(item);return len(gltf['accessors'])-1
    def node(**args):
        gltf['scenes'][0]['nodes'].append(len(gltf['nodes']))
        gltf['nodes'].append(args)
    inv=[]
    for key,p in bones.items():
        node(name=key,translation=p)
        m=np.eye(4);m[3,:3]=-np.array(p);inv.append(m.flatten())
    gltf['skins'].append(dict(joints=list(range(4)),inverseBindMatrices=acc(inv)))
    skip=set()
    assets=['clothes/'+suit,'clothes/shoes02','hair/'+hair,'eyes/low-poly','eyebrows/eyebrow003','eyelashes/eyelashes01','teeth/teeth_base','body']
    for path in assets:
        kind=path.split('/')[0]
        if kind=='body':
            _,vid,uv,faces=obj('base.obj',skip)
            pos=posed.copy()
            texture=next(Path('skins/young_'+skin+'_'+sex).glob('*.png'))
        else:
            folder=Path(path)
            _,vid,uv,faces=obj(next(folder.glob('*.obj')))
            text=next(folder.glob('*.mhclo')).read_text()
            if 'delete_verts' in text:
                for lo,hi in re.findall(r'(\d+)(?:\s*-\s*(\d+))?',text.split('delete_verts')[1]):
                    skip.update(range(int(lo),int(hi or lo)+1))
            rows=[l.split() for l in text.split('verts 0')[1].split('delete_verts')[0].splitlines() if l.strip() and l.strip()[0].isdigit()]
            mapping=np.array(rows,float)
            if mapping.shape[1]==1: mapping=np.column_stack((mapping,np.zeros((len(mapping),2)),np.ones(len(mapping)),np.zeros((len(mapping),5))))
            ix=mapping[:,:3].astype(int)
            def mapped(p):return (p[ix]*mapping[:,3:6,None]).sum(axis=1)
            factors=np.ones(3)
            for axis,a,b,v in re.findall(r'([xyz])_scale (\d+) (\d+) ([.\d]+)',text):
                d='xyz'.index(axis);factors[d]=abs(raw[int(a),d]-raw[int(b),d])/float(v)
            pos=mapped(posed)+mapping[:,6:9]*scale*factors
            texture=Path('eyes/materials/brown_eye.png') if kind=='eyes' else next(p for p in folder.glob('*.png') if not re.search('normal|_ao|specular',p.name))
        xyz=pos[vid]
        a,b,d=xyz[faces].transpose(1,0,2)
        normals=np.zeros_like(pos)
        for i in range(3):np.add.at(normals,vid[faces[:,i]],np.cross(b-a,d-a))
        normals/=np.maximum(1e-10,np.linalg.norm(normals,axis=1)[:,None])
        skinning=np.zeros((len(vid),4))
        skinning[:,1]=np.clip((xyz[:,1]-j('neck01')[1])/.11,0,1)
        if kind in ('hair','teeth','eyebrows','eyelashes','eyes'):skinning[:,1]=1
        if kind=='body':
            for side,sign in [('L',1),('R',-1)]:
                wrist=bones['Hand'+side]
                skinning[:,2 if sign==1 else 3]=np.clip((xyz[:,2]-.14)/.18,0,1)*(xyz[:,0]*sign>0)*(abs(xyz[:,1]-wrist[1])<.12)
        skinning[:,0]=1-skinning.sum(axis=1)
        attrs=dict(POSITION=acc(xyz),NORMAL=acc(normals[vid]),TEXCOORD_0=acc(uv),JOINTS_0=acc(np.tile(np.arange(4),(len(vid),1)),5121),WEIGHTS_0=acc(skinning))
        if path=='clothes/female_elegantsuit01' and name=='host':
            # Use the unpatterned fabric shading. In this MakeHuman mesh the
            # first 395 OBJ positions form the skirt, followed by the blouse.
            texture=folder/'female_elegantsuit01_ao.png'
            ivory=[1.0,.965,.89]
            navy=[.018,.042,.10]
            attrs['COLOR_0']=acc(np.where((vid<395)[:,None],navy,ivory))
        mask=kind in ('hair','eyebrows','eyelashes')
        fmt='png' if mask else 'jpeg'
        size=1536 if kind=='body' else 768 if kind in ('hair','clothes') else 384
        data=subprocess.check_output(['magick',str(texture),'-resize',str(size)+'x'+str(size)+'>','-strip','-quality','87',fmt+':-'])
        n=len(gltf['meshes'])
        gltf['images'].append(dict(bufferView=view(data),mimeType='image/'+fmt))
        gltf['textures'].append(dict(source=n))
        mat=dict(name=kind,doubleSided=True,pbrMetallicRoughness=dict(baseColorTexture={'index':n},metallicFactor=0,roughnessFactor=.69))
        if mask:mat.update(alphaMode='MASK',alphaCutoff=.3)
        gltf['materials'].append(mat)
        prim=dict(attributes=attrs,indices=acc(faces.reshape(-1,1),5123),material=n)
        mesh=dict(primitives=[prim])
        if kind in ('body','teeth'):
            shapes={'Blink':target('eye-left-closure')+target('eye-right-closure')}
            if standing:shapes.update(Open=target('mouth-open'),Round=target('mouth-pursing'),Smile=target('mouth-corner-puller'))
            mesh.update(extras=dict(targetNames=list(shapes)),weights=[0]*len(shapes))
            prim['targets']=[dict(POSITION=acc((p if kind=='body' else mapped(p))[vid]*scale)) for p in shapes.values()]
        gltf['meshes'].append(mesh)
        node(name=kind+str(n),mesh=n,skin=0)
    gltf['buffers']=[dict(byteLength=len(buf))]
    js=json.dumps(gltf,separators=(',',':')).encode()
    js+=b' '*(-len(js)%4)
    buf.extend(bytes(-len(buf)%4))
    (out/(name+'.glb')).write_bytes(struct.pack('<4sIII4s',b'glTF',2,len(js)+len(buf)+28,len(js),b'JSON')+js+struct.pack('<I4s',len(buf),b'BIN\0')+buf)
    print(name,len(buf))
person('host','female','ponytail01','female_elegantsuit01',[.45,.18,.37],'asian',True)
person('designer','female','bob01','female_casualsuit01',[.21,.54,.25],'african')
person('analyst','male','short04','male_casualsuit01',[.5,.24,.26],'asian')
person('manager','male','short02','male_casualsuit05',[.24,.5,.26],'african')
person('director','male','short01','male_elegantsuit01',[.33,.28,.39],'asian',True)
person('editor','male','short03','male_casualsuit03',[.42,.13,.45],'caucasian')
