[![Desktop Companions for Windows, macOS and Linux. Muse, Dot and Grok wave hello.](docs/showcase.webp)](https://github.com/Companions-coder/Desktop-Companions/releases/download/v0.2.0/Desktop-Companions.mp4)

# Desktop Companions

Give a little 3D character a spot on your desktop. Let EVE follow your cursor, send WALL·E out on patrol, or leave Bal Ganesh beside your work while you focus.

[Watch the Windows showcase](https://github.com/Companions-coder/Desktop-Companions/releases/download/v0.2.0/Desktop-Companions.mp4) · [Release notes and checksums](https://github.com/Companions-coder/Desktop-Companions/releases/tag/v0.3.0) · [Controls](docs/Desktop.md)

## Download

| Platform | Download | Launch |
| --- | --- | --- |
| Windows | [x64 ZIP](https://github.com/Companions-coder/Desktop-Companions/releases/download/v0.3.0/Desktop-Companions-Windows-x64.zip) | Extract and open `Companions.exe` inside the platform folder. |
| macOS | [Apple silicon ZIP](https://github.com/Companions-coder/Desktop-Companions/releases/download/v0.3.0/Desktop-Companions-macOS-arm64.zip) · [Intel ZIP](https://github.com/Companions-coder/Desktop-Companions/releases/download/v0.3.0/Desktop-Companions-macOS-x64.zip) | Extract, move `Companions.app` to Applications and open it. |
| Linux | [x64 tar.gz](https://github.com/Companions-coder/Desktop-Companions/releases/download/v0.3.0/Desktop-Companions-Linux-x64.tar.gz) · [ARM64 tar.gz](https://github.com/Companions-coder/Desktop-Companions/releases/download/v0.3.0/Desktop-Companions-Linux-arm64.tar.gz) | Extract and run `./Companions` inside the platform folder. |

Keep the support files together. Windows builds are unsigned. Mac builds use ad hoc signatures and are not notarized by Apple. Linux needs an X11 display or XWayland. [Read the setup notes](docs/Desktop.md) for details.

## Get started

1. Launch the app. Look for the astronaut in your system tray or Mac menu bar.
2. **Bal Ganesh** greets you on first launch. Click him and open **Companion library**.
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

[Desktop controls](docs/Desktop.md) · [Models and animations](models/README.md) · [Optional coding plugins](docs/Plugin.md)

## Run from source

Use Windows, macOS or Linux with Node.js 22.12 or later and npm. The [starter source ZIP](https://github.com/Companions-coder/Desktop-Companions/releases/download/v0.3.0/Desktop-Companions-Starter.zip) and this shallow clone both skip historical model files. A full Git clone includes assets from older commits.

```sh
git clone --depth 1 --single-branch --branch main https://github.com/Companions-coder/Desktop-Companions.git
cd Desktop-Companions
npm ci
npm start
```

If you extracted the source ZIP, run the last two commands in the project folder. Blender is only needed to edit models. To install optional characters in a development checkout, run `npm run model -- muse dot` with the [IDs you want](models/README.md).

### Test and package

Run on the target operating system and CPU architecture. The default build writes to `dist/Companions`. Quit a running copy before rebuilding it.

```sh
npm test
npm run package
npm run smoke
npm run archive
```

The packager includes only Bal Ganesh, even with every model installed locally. Model-specific tests run when the corresponding files are present. The smoke test launches the packaged app with a temporary profile, downloads EVE, switches companions and closes the app. It needs a graphical session, WebGL and an internet connection. Archives land in `dist/release`.

From a Git checkout on `main`, `npm run starter` builds a source ZIP and a single-snapshot Git bundle from the index in `dist/`.

## Rights and attribution

**All rights to the characters, names, designs and trademarks belong to their respective owners.** Desktop Companions is an unofficial fan project. No studio or character owner sponsors or endorses it.

Copyright © 2026 Desktop Companions contributors. All rights reserved in the original project work. This repository grants no general reuse license for the code or artwork. Third-party materials retain their own terms. See [LICENSE](LICENSE) and [character and software credits](NOTICE.md), including the credits for earlier model versions.
