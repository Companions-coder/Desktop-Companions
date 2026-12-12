# Desktop models

The app includes Bal Ganesh. Choose **Companion library** from the desktop or tray menu to download a favorite or the whole collection. Select **Use** to switch. These downloads go into the app’s own cache.

For development and tests, install the models you want into the source checkout with their IDs.

```powershell
npm run model -- eve
npm run model -- muse dot grok
```

Available IDs are `muse`, `dot`, `grok`, `eve`, `wall-e`, `small-hero`, `bb-8`, `big-hero`, `shinchan`, `snowman`, `baby-groot`, `classic`, `miles` and `gwen`. Each [catalog entry](../app/downloads.json) specifies the release file, size and SHA-256 hash. The CLI preserves different local builds.

Each runtime GLB contains its textures and animations. Optional GLBs live in [GitHub Releases](https://github.com/Companions-coder/Desktop-Companions/releases/tag/v0.2.0). Links to earlier Blender scenes and motion studies point to an archived revision. Download only the inputs you need for a rebuild into the matching model’s `authoring` folder.

**All rights to the depicted characters and designs remain with their respective owners.** See [credits and earlier model licenses](../NOTICE.md) and [project terms](../LICENSE). No general asset reuse license is granted.

| Companion | Clips | Runtime | Editable scene | Preview |
| --- | ---: | --- | --- | --- |
| Muse | 17 | [GLB](https://github.com/Companions-coder/Desktop-Companions/releases/download/v0.2.0/muse.glb) | — | [Portrait](../app/library/portraits/muse.webp) |
| Dot | 15 | [GLB](https://github.com/Companions-coder/Desktop-Companions/releases/download/v0.2.0/dot.glb) | — | [Portrait](../app/library/portraits/dot.webp) |
| Grok | 17 | [GLB](https://github.com/Companions-coder/Desktop-Companions/releases/download/v0.2.0/grok.glb) | — | [Portrait](../app/library/portraits/grok.webp) |
| Shinchan | 18 | [GLB](https://github.com/Companions-coder/Desktop-Companions/releases/download/v0.2.0/shinchan.glb) | — | [Portrait](../app/library/portraits/shinchan.webp) |
| Snowman | 17 | [GLB](https://github.com/Companions-coder/Desktop-Companions/releases/download/v0.2.0/snowman.glb) | — | [Portrait](../app/library/portraits/snowman.webp) |
| EVE | 18 | [GLB](https://github.com/Companions-coder/Desktop-Companions/releases/download/v0.2.0/eve.glb) | [Blender](https://github.com/Companions-coder/Desktop-Companions/blob/e136c0c4c13c78ec1c20dfeb3fda218337b0e19e/models/eve/authoring/EVE.blend) | [Views](https://github.com/Companions-coder/Desktop-Companions/blob/e136c0c4c13c78ec1c20dfeb3fda218337b0e19e/models/eve/authoring/Turnaround.png) |
| WALL·E | 15 | [GLB](https://github.com/Companions-coder/Desktop-Companions/releases/download/v0.2.0/wall-e.glb) | [Blender](https://github.com/Companions-coder/Desktop-Companions/blob/e136c0c4c13c78ec1c20dfeb3fda218337b0e19e/models/wall-e/authoring/WALL-E.blend) | [Views](https://github.com/Companions-coder/Desktop-Companions/blob/e136c0c4c13c78ec1c20dfeb3fda218337b0e19e/models/wall-e/authoring/Turnaround.png) · [Motion](https://github.com/Companions-coder/Desktop-Companions/blob/e136c0c4c13c78ec1c20dfeb3fda218337b0e19e/models/wall-e/authoring/Motion.mp4) · [Sleep](https://github.com/Companions-coder/Desktop-Companions/blob/e136c0c4c13c78ec1c20dfeb3fda218337b0e19e/models/wall-e/authoring/Sleep.mp4) |
| BB-8 | 15 | [GLB](https://github.com/Companions-coder/Desktop-Companions/releases/download/v0.2.0/bb-8.glb) | [Blender](https://github.com/Companions-coder/Desktop-Companions/blob/e136c0c4c13c78ec1c20dfeb3fda218337b0e19e/models/bb-8/authoring/BB-8.blend) | [Views](https://github.com/Companions-coder/Desktop-Companions/blob/e136c0c4c13c78ec1c20dfeb3fda218337b0e19e/models/bb-8/authoring/Turnaround.png) |
| Small Hero | 15 | [GLB](https://github.com/Companions-coder/Desktop-Companions/releases/download/v0.2.0/small-hero.glb) | [Blender](https://github.com/Companions-coder/Desktop-Companions/blob/e136c0c4c13c78ec1c20dfeb3fda218337b0e19e/models/small-hero/authoring/Small%20Hero.blend) | [Views](https://github.com/Companions-coder/Desktop-Companions/blob/e136c0c4c13c78ec1c20dfeb3fda218337b0e19e/models/small-hero/authoring/Turnaround.png) |
| Big Hero | 15 | [GLB](https://github.com/Companions-coder/Desktop-Companions/releases/download/v0.2.0/big-hero.glb) | [Blender](https://github.com/Companions-coder/Desktop-Companions/blob/e136c0c4c13c78ec1c20dfeb3fda218337b0e19e/models/big-hero/authoring/Big%20Hero.blend) | [Views](https://github.com/Companions-coder/Desktop-Companions/blob/e136c0c4c13c78ec1c20dfeb3fda218337b0e19e/models/big-hero/authoring/Turnaround.png) · [Wave and sleep](https://github.com/Companions-coder/Desktop-Companions/blob/e136c0c4c13c78ec1c20dfeb3fda218337b0e19e/models/big-hero/authoring/Wave-and-sleep.mp4) |
| Baby Groot | 19 | [GLB](https://github.com/Companions-coder/Desktop-Companions/releases/download/v0.2.0/baby-groot.glb) | [Blender](https://github.com/Companions-coder/Desktop-Companions/blob/e136c0c4c13c78ec1c20dfeb3fda218337b0e19e/models/baby-groot/authoring/Baby%20Groot.blend) | [Views](https://github.com/Companions-coder/Desktop-Companions/blob/e136c0c4c13c78ec1c20dfeb3fda218337b0e19e/models/baby-groot/authoring/Turnaround.png) · [Motion](https://github.com/Companions-coder/Desktop-Companions/blob/e136c0c4c13c78ec1c20dfeb3fda218337b0e19e/models/baby-groot/actions.mp4) |
| Bal Ganesh | 11 | [GLB](bal-ganesh/bal-ganesh.glb) | [Blender](https://github.com/Companions-coder/Desktop-Companions/blob/e136c0c4c13c78ec1c20dfeb3fda218337b0e19e/models/bal-ganesh/authoring/Bal%20Ganesh%20-%20Motion.blend) | [Portrait](https://github.com/Companions-coder/Desktop-Companions/blob/e136c0c4c13c78ec1c20dfeb3fda218337b0e19e/models/bal-ganesh/authoring/Portrait.png) · [Motion](https://github.com/Companions-coder/Desktop-Companions/blob/e136c0c4c13c78ec1c20dfeb3fda218337b0e19e/models/bal-ganesh/authoring/Motion.mp4) · [On Guard](https://github.com/Companions-coder/Desktop-Companions/blob/e136c0c4c13c78ec1c20dfeb3fda218337b0e19e/models/bal-ganesh/authoring/On%20Guard.mp4) |
| Spider-Man Classic | 31 | [GLB](https://github.com/Companions-coder/Desktop-Companions/releases/download/v0.2.0/classic.glb) | [Blender](https://github.com/Companions-coder/Desktop-Companions/blob/e136c0c4c13c78ec1c20dfeb3fda218337b0e19e/models/spider-man/authoring/Classic.blend) | [Cast](https://github.com/Companions-coder/Desktop-Companions/blob/e136c0c4c13c78ec1c20dfeb3fda218337b0e19e/models/spider-man/preview.png) |
| Miles Morales | 31 | [GLB](https://github.com/Companions-coder/Desktop-Companions/releases/download/v0.2.0/miles.glb) | [Blender](https://github.com/Companions-coder/Desktop-Companions/blob/e136c0c4c13c78ec1c20dfeb3fda218337b0e19e/models/spider-man/authoring/Miles%20Morales.blend) | [Motion](https://github.com/Companions-coder/Desktop-Companions/blob/e136c0c4c13c78ec1c20dfeb3fda218337b0e19e/models/spider-man/actions.mp4) |
| Spider-Gwen | 31 | [GLB](https://github.com/Companions-coder/Desktop-Companions/releases/download/v0.2.0/gwen.glb) | [Blender](https://github.com/Companions-coder/Desktop-Companions/blob/e136c0c4c13c78ec1c20dfeb3fda218337b0e19e/models/spider-man/authoring/Spider-Gwen.blend) | [Views](https://github.com/Companions-coder/Desktop-Companions/blob/e136c0c4c13c78ec1c20dfeb3fda218337b0e19e/models/spider-man/authoring/Turnaround.png) · [Swings](https://github.com/Companions-coder/Desktop-Companions/blob/e136c0c4c13c78ec1c20dfeb3fda218337b0e19e/models/spider-man/authoring/Web-swing.mp4) |

Clip counts include transitions, loops and activity poses. The [character registry](../app/characters.mjs), [robot registry](../app/robots.mjs), [EVE manifest](eve/manifest.json) and [Spider-Man manifest](spider-man/manifest.json) define menu actions. The current three suits share a rig. Noir and 2099 have been retired.

## Rebuild a model

Use Blender 5.3 in a fresh background process. Run the commands from the repository root after `npm ci`. Run only the generator you need. The robot and Spider-Man generators overwrite the corresponding runtime files and scenes. Back up local models first. Optional files are ignored by Git.

```powershell
blender -b --factory-startup --disable-autoexec --python-exit-code 1 -P tools/build_eve.py -- --animate --views
blender -b --factory-startup --disable-autoexec --python-exit-code 1 -P tools/build_walle.py -- --animate --views
blender -b --factory-startup --disable-autoexec --python-exit-code 1 -P tools/build_robots.py -- --animate --views
blender -b --factory-startup --disable-autoexec --python-exit-code 1 -P tools/build_models.py -- --output models/spider-man
node_modules/.bin/electron.cmd tools/spider_preview.cjs
```

The third command builds both Heroes and BB-8. To rebuild just one, append `small-hero`, `big-hero` or `bb-8`. The last command renders Spider-Man previews. A single GLB contains its own textures and animations.

### Baby Groot

[Baby Groot poses](https://github.com/Companions-coder/Desktop-Companions/blob/e136c0c4c13c78ec1c20dfeb3fda218337b0e19e/models/baby-groot/preview.png)

The Blender timeline has a marker for each clip. **Dance** alternates raised knees and open palms. **Caught dancing** pauses mid-sway for a sideways peek. **Leaf dance** grows a short skirt and cuffs. **Shy curtsy** and **Leaf serenade** grow a full gown with blue flowers. The serenade is silent.

```powershell
blender -b --factory-startup --disable-autoexec --python-exit-code 1 -P tools/build_groot.py -- --animate
```

Review the results in `build/groot/models` before copying `baby-groot.glb` into `models/baby-groot` and `Baby Groot.blend` into its `authoring` folder.

### Bal Ganesh

Run `node tools/build_bal_ganesh.mjs` to combine the [standing sculpt](https://github.com/Companions-coder/Desktop-Companions/blob/e136c0c4c13c78ec1c20dfeb3fda218337b0e19e/models/bal-ganesh/authoring/Standing.glb) with the [face and ears](https://github.com/Companions-coder/Desktop-Companions/blob/e136c0c4c13c78ec1c20dfeb3fda218337b0e19e/models/bal-ganesh/authoring/Portrait.glb). The rig fits the necklace to the chest and binds both to the same bones. Recreate the editable timeline with the following command.

```powershell
blender -b --factory-startup --disable-autoexec --python-exit-code 1 -P tools/ganesh_animation_review.py
```

For a new portrait, use Python with NumPy, SciPy and scikit-image installed.

```powershell
python tools/ganesh_sculpt.py
blender -b --factory-startup --disable-autoexec --python-exit-code 1 -P tools/ganesh_portrait.py
node tools/build_bal_ganesh.mjs --preview
```

Review `build/bal/portrait`. Copy the approved `Portrait.glb` into `models/bal-ganesh/authoring` before rebuilding the desktop model.

## Before committing

Run `npm test`. Check the silhouette from multiple angles, the foot and hand contacts, and the start and end of each loop. Keep reference photographs, private videos, backup files and local file paths out of commits. Hidden sides, costume details and some gestures are artistic interpretations.
