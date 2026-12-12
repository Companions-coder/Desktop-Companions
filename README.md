[![Desktop Companions for Windows. Muse, Dot and Grok wave hello.](docs/showcase.webp)](https://github.com/Companions-coder/Desktop-Companions/releases/download/v0.2.0/Desktop-Companions.mp4)

# Desktop Companions

[**Download for Windows x64**](https://github.com/Companions-coder/Desktop-Companions/releases/download/v0.2.0/Desktop-Companions-Windows-x64.zip)  ·  [**Watch the 34-second showcase**](https://github.com/Companions-coder/Desktop-Companions/releases/download/v0.2.0/Desktop-Companions.mp4)  ·  [Release notes](https://github.com/Companions-coder/Desktop-Companions/releases/tag/v0.2.0)

Give a little 3D character a spot on your desktop. Let EVE follow your cursor, send WALL·E out on patrol, or leave Bal Ganesh beside your taskbar while you work.

## Get started

1. Extract the **Windows ZIP** and open `Companions-win32-x64/Companions.exe`. Keep the folder together. This portable build is unsigned.
2. **Bal Ganesh** greets you on first launch. Click him or the tray icon and open **Companion library**.
3. Choose **Download** on a character, queue a few, or use **Download all** for the whole collection. Select **Use** to switch.

Only Bal Ganesh ships with the app. You can browse the library offline. Installed companions work offline too, and the app remembers your choice. No account required.

![The companion library showing Bal Ganesh installed and individual download sizes for the rest](docs/library.webp)

## Make it yours

| What you want | How to do it |
| --- | --- |
| Pick a spot | Drag your companion and release to save the position. |
| Go for a walk | Select **Follow** to chase the cursor or **On Guard** to patrol the taskbar. Dot and EVE float. |
| Try a signature move | Open the action menu. Try Dot’s **Beret flip**, Shinchan’s **Heart wink** or Snowman’s **One-foot cheer**. |
| Send a greeting | Choose **Merry Christmas!** with Muse or Grok for a voiced greeting. |
| Take a break | Choose **Sleep** and later **Wake up**, or press **Alt+Shift+Space** to hide and show the companion. |

[Windows controls](docs/Windows.md) · [Models and animations](models/README.md) · [Optional coding plugins](docs/Plugin.md)

## Run from source

Use 64-bit Windows, Node.js 22.12 or later and npm. The [starter source ZIP](https://github.com/Companions-coder/Desktop-Companions/releases/download/v0.2.0/Desktop-Companions-Starter.zip) and this shallow clone both skip historical model files.

```powershell
git clone --depth 1 --single-branch --branch main https://github.com/Companions-coder/Desktop-Companions.git
cd Desktop-Companions
npm ci
npm start
```

If you extracted the source ZIP, run the last two commands in the project folder. Blender is only needed to edit models. To install optional characters in a development checkout, run `npm run model -- muse dot` with the [IDs you want](models/README.md).

### Test and package

```powershell
npm test
npm run package:win
```

Model-specific tests run when those files are present. The packager includes only Bal Ganesh, even with every model installed locally. Quit any running copy before rebuilding. Launch the result at `dist/Companions/Companions-win32-x64/Companions.exe`.

From a Git checkout on `main`, `npm run starter` builds a source ZIP and a single-snapshot Git bundle from the index in `dist/`.

## Rights and attribution

**All rights to the characters, names, designs and trademarks belong to their respective owners.** Companions is an unofficial fan project. No studio or character owner sponsors or endorses it.

The contributors reserve their rights in the original project work. This repository grants no general reuse license for the code or artwork. Third-party materials retain their own terms. See [LICENSE](LICENSE) and [character and software credits](NOTICE.md), including the credits for earlier model versions.
