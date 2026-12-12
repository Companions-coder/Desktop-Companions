# Desktop Companions

Choose a build for your system and extract the archive. A graphical desktop and WebGL 2 are required. Keep the support files and notices together. You can run the packaged app without Node.js, Blender, coding plugins or a sign-in.

| System | Start the app |
| --- | --- |
| Windows | Open `Companions-win32-x64/Companions.exe`. |
| macOS | Choose arm64 for Apple silicon or x64 for Intel. Inside the platform folder, move `Companions.app` to Applications and open it. Look in the menu bar for the astronaut. |
| Linux | Use `tar -xzf Desktop-Companions-Linux-x64.tar.gz` (replace `x64` with `arm64` on ARM). Open the platform folder and run `./Companions` from a graphical X11 session or a Wayland session with XWayland. |

Windows builds are unsigned. macOS builds have an ad hoc signature and are not notarized. Your operating system may block the download. Follow your device’s software policies. A source build is also available.

Open the library directly with `--library`. On systems without a tray icon, start the app again to show a hidden companion or open the library.

## Choose a companion

Bal Ganesh is the default and comes with the app. Click the character or tray icon and open **Companion library**. You can browse the portraits and sizes offline.

- **Download** adds one character. Pick more to queue them. The three Spider-Man suits are separate downloads.
- **Download all** gets every remaining character. The size on the button excludes installed and queued models.
- **Installed** shows companions ready to **Use**. Switching is instant and the app remembers your choice next time.
- **Cancel** stops the queue and keeps completed downloads. Use **Retry** if a download fails.

Closing the library lets downloads continue in the background. The character on your desktop stays active while you collect others. For a shortcut, **Choose companion** in the tray lets you download and switch in one step.

The app requests only the chosen models from GitHub. The catalog uses versioned links, so a model can come from an earlier release. It verifies each file’s size and SHA-256 hash before saving it in your local profile.

| System | Default model directory |
| --- | --- |
| Windows | `%APPDATA%\Companions\models` |
| macOS | `~/Library/Application Support/Companions/models` |
| Linux | `$XDG_CONFIG_HOME/Companions/models` or `~/.config/Companions/models` |

To reclaim space, switch to Bal Ganesh, quit the app and remove only the unwanted GLB from that folder.

## Place your companion

| Control | What happens |
| --- | --- |
| Drag and release | Switches to Stay here and remembers the new spot. |
| Stay here | Keeps the companion where it is. |
| Follow | Moves toward the cursor and settles when you stop. |
| Sit | Rests beside the desktop edge above the taskbar, panel or Dock. Dot and EVE hover in place. |
| On Guard | Patrols the bottom of the available work area. Bring your pointer close to pause the patrol. |
| Size | Sets 60%, 80% or 100%. |
| Alt+Shift+Space (Option+Shift+Space on Mac) | Hides or shows the companion without quitting. |
| Quit Companions | Closes the desktop app and removes its tray icon. |

If the companion is hidden, use the shortcut or choose **Show companion** from the tray. Your choice, size, movement mode, visibility and saved spot are stored locally in `desktop-preferences.json` in the app’s user data folder.

## Gestures and sleep

**Dance** plays once. Open the character’s actions submenu for other gestures. **Sleep** holds a resting pose until you choose **Wake up**. Baby Groot’s **Chin in hand** is a shorter, smiling version that ends on its own.

Try **Star orbit** with Dot, **Cookie break** with Shinchan or **Catch a snowflake** with Snowman. Muse and Grok each have a voiced **Merry Christmas!** greeting.

The Spider-Man suits swing over long distances and can sit on a window when there is room above its title bar. **Leave window** returns to the desktop. **Hang upside down** and **Drop down** work at the top of the screen. The web hammock appears in the nearer upper corner.

Window seating uses local window geometry. It depends on a visible, unminimized window with space above it. On Wayland, XWayland may only report other X11 windows or a partial cursor position. If the window is unavailable, choose **Sit** to rest at the desktop edge. Native Wayland without XWayland is unsupported.

Desktop Companions is an unofficial fan project. Character rights remain with their respective owners. See the included LICENSE and NOTICE.md for credits and terms.
