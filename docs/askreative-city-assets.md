# Askreative City asset inventory

Phase 1 uses original geometry and procedural materials created in the project. These follow the project's ownership terms and bring no third-party model or texture licences. The aerial poster is generated with ImageGen for this project.

| Phase 1 asset | Source and rights |
| --- | --- |
| HQ and eight distinct building shells, floor slabs, fins, façade panels, glass bands, plinths and roof elements | Original mesh geometry and procedural materials |
| Plaza, outline of the HQ fountain court, plot pads, lawns, parking footprints | Original geometry and solid materials |
| Road mesh, asphalt grain and wear, footpath pavers, verges, medians, kerbs, lane lines, arrows, crossings, stop bars and drain covers | Original geometry and procedural surface textures |
| Streetlights and basic median palms, shade trees and distant building silhouettes for scale | Original proxy geometry |
| Golden-hour sky, reflection environment, sunlight, haze | Procedural lighting in Three.js, no downloaded HDRI |
| ASKREATIVE rooftop sign and service entrance motifs | Original geometry and Canvas lettering |
| Loading and fallback aerial | ImageGen output made for this project. The original and its prompt are in this folder |

Later phases need detailed shells and doors, the eight signature installations, HQ and service-specific interiors and props, solar and HVAC equipment, the fountain and sports court, gates and street furniture, varied trees and flower beds, café and shop assets, parking equipment, rigged vehicles and pedestrian models, decals, light maps and PBR surfaces. Produce these as original assets where possible. Record the exact source and licence of any asset selected from elsewhere before importing it.

## HQ night exterior

The reflection environment uses Greg Zaal’s [Shanghai Bund, 1K HDR](https://polyhaven.com/a/shanghai_bund), [CC0](https://polyhaven.com/license). The HQ frame, floors, furnishings, panels, balcony planting, doors, custom sign lettering, lights, rooftop equipment, water jets and paving are original procedural project assets. No crowd or vehicle assets are included in this review.

## Service offices and street activity

Daylight uses [Kloppenheim 06 Pure Sky](https://polyhaven.com/a/kloppenheim_06_puresky), Greg Zaal and Jarod Guest, CC0. Night uses the Shanghai Bund map above. The service architecture, lettering, screens, landscaping, outdoor furnishings, road fixtures and routes are original project geometry and canvas textures. The district GLB contains original vehicle and pedestrian models with wheel and limb animations. Regenerate it with `node client/scripts/city-models.mjs`.

## Drive mode and sky

Sprint is an original sports car in district.glb. The checkpoint rings and sky shader are original procedural assets. Web Audio synthesizes engine harmonics, filtered tyre noise and checkpoint melodies locally. These additions contain no external samples, textures or third-party model files.

## Building entry

The sliding glass doors, lobby, reception desk, planters, wall slats and illuminated panels are original project geometry and canvas lettering. All nine locations share one lobby design with building-specific signs, colours and descriptions. Service topics are editorial examples based on the service overview in WEBSITE_CONTENT.md.

## Office tours and client wall

The nine offices share circulation and reception fixtures, with distinct service exhibits, materials, lighting and wall treatments. The seated staff meshes, procedural flooring, service dashboards, street signs, chairs, computer equipment and office decorations are original project assets. Regenerate the staff and vehicle file with `node client/scripts/city-models.mjs`. The dashboard charts illustrate examples and do not represent client results.

The client supplied the original Ignite, Teacher Diaries Podcast and Zenith Sports Arena logo files for use in this project. They are in `client/public/clients/`. Rights remain with the respective owners. The shared wall identifies company clients and makes no claims about which services they purchased.

To add approved logos, place the files in that directory and update the clients list in `client/src/city/officeGuide.js`. The current wall has three positions. Reception answers are scripted, with optional locally generated narration. No microphone or backend is used.

## Office characters and recorded narration

The reception desk and separate staff workspace now use six textured models in `client/public/staff`. These load on entry. The earlier Operator meshes in the street asset are no longer used indoors.

The body, weights and facial targets come from the [MakeHuman core data](https://github.com/makehumancommunity/makehuman/tree/master/makehuman/data). The skin, hair, brows, eyelashes, eyes, teeth, suits and shoes come from the [MakeHuman system assets pack](https://static.makehumancommunity.org/assets/assetpacks/makehuman_system_assets.html). Both sets of graphical assets are [CC0](https://github.com/makehumancommunity/makehuman/blob/master/LICENSE.md). The GLBs contain fitted outfits, custom seated or standing poses, neck and wrist bones, eyelid controls and facial morph targets.

To regenerate, extract the CC0 system pack to a temporary folder. Place the following core files at its root, using just the filenames.

- `3dobjs/base.obj`, `rigs/default.mhskel`, `rigs/default_weights.mhw`
- `targets/macrodetails/{asian,african,caucasian}-{female,male}-young.target`
- `targets/expression/units/asian/{eye-left-closure,eye-right-closure,mouth-open,mouth-pursing,mouth-corner-puller}.target`

Run the project's `client/scripts/office-people.py` from that folder with Python, NumPy and ImageMagick 7 installed.

Narration is generated offline with [Kokoro 82M](https://huggingface.co/hexgrad/Kokoro-82M) (Apache 2.0). The voice profiles are af_heart and am_michael. The website ships the resulting MP3s and phoneme timing cues. No voice model, microphone, operating-system voice or cloud speech service is required at runtime.

After changing the copy, use Python 3.12 with kokoro-onnx 0.6.1, onnx, Node.js and ffmpeg. Download kokoro-v1.0.int8.onnx and voices-v1.0.bin from [the v1.0 release](https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0) as kokoro.onnx and voices.bin in a temporary directory. Run the project's `client/scripts/office-audio.py` from that directory. It reads the service descriptions and introduction scripts, exports speech and derives timings from the encoder durations. It overwrites `client/public/narration` clips and `client/src/city/mouthCues.json`.
