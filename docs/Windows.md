# Desktop Companions for Windows

Extract the [Windows x64 ZIP](https://github.com/Companions-coder/Desktop-Companions/releases/download/v0.2.0/Desktop-Companions-Windows-x64.zip) and open `Companions-win32-x64/Companions.exe`. Keep its support files and notices together. Once packaged, the app runs locally without Node.js, Blender, coding plugins or a sign-in.

## Choose a companion

Bal Ganesh is the default and comes with the app. Click the character or tray icon and open **Companion library**. You can browse the portraits and sizes offline.

- **Download** adds one character. Pick more to queue them. The three Spider-Man suits are separate downloads.
- **Download all** gets every remaining character. The size on the button excludes installed and queued models.
- **Installed** shows companions ready to **Use**. Switching is instant and the app remembers your choice next time.
- **Cancel** stops the queue and keeps completed downloads. Use **Retry** if a download fails.

Closing the library lets downloads continue in the background. The character on your desktop stays active while you collect others. For a shortcut, **Choose companion** in the tray lets you download and switch in one step.

The app requests only the chosen models from GitHub. It verifies each file’s size and SHA-256 hash before saving it under `%APPDATA%\Companions\models`. To reclaim space, switch to Bal Ganesh, quit the app and remove only the unwanted GLB from that folder.

## Place your companion

| Control | What happens |
| --- | --- |
| Drag and release | Switches to Stay here and remembers the new spot. |
| Stay here | Keeps the companion where it is. |
| Follow | Moves toward the cursor and settles when you stop. |
| Sit | Rests beside the taskbar. Dot and EVE hover in place. |
| On Guard | Patrols along the taskbar. Bring your pointer close to pause the patrol. |
| Size | Sets 60%, 80% or 100%. |
| Alt+Shift+Space | Hides or shows the companion without quitting. |
| Quit Companions | Closes the desktop app and removes its tray icon. |

If the companion is hidden, use the shortcut or choose **Show companion** from the tray. Your choice, size, movement mode, visibility and saved spot are stored locally in `desktop-preferences.json` in the app’s user data folder.

## Gestures and sleep

**Dance** plays once. Open the character’s actions submenu for other gestures. **Sleep** holds a resting pose until you choose **Wake up**. Baby Groot’s **Chin in hand** is a shorter, smiling version that ends on its own.

Try **Star orbit** with Dot, **Cookie break** with Shinchan or **Catch a snowflake** with Snowman. Muse and Grok each have a voiced **Merry Christmas!** greeting.

The Spider-Man suits swing over long distances and can sit on a window when there is room above its title bar. **Leave window** returns to the desktop. **Hang upside down** and **Drop down** work at the top of the screen. The web hammock appears in the nearer upper corner.

Companions is an unofficial fan project. Character rights remain with their respective owners. See the included LICENSE and NOTICE.md for credits and terms.
