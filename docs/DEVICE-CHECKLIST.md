# Real-device checklist

The automated tests (`web/tests/`) play the game in headless Chromium, including emulated
phones and tablets (iPhone SE, iPhone 15 Pro Max, iPad Pro 11, Pixel 7, Galaxy S9+) with touch
input and a slowed CPU. They check layout, the joystick and buttons, vibration requests, Back,
frame cost and how models look. Some things only a real device can show. Go through this list
on one Android phone and one iPhone or iPad before a big release; it takes about 20 minutes.

Write down the phone, its OS version and the game version (Menu › System, or the title
screen) next to anything that fails. If the game shows a red error box, open
**Menu › System › Error log › Save as file** and attach the file to the report.

## Android (the APK)

- [ ] **Install over the previous version**: download the APK from the latest release and
      install it over the old one. It installs as an update, and the saves are still there.
- [ ] **First start**: the loading screen gives way to the title within a few seconds, with
      music once the screen is tapped.
- [ ] **Joystick feel**: walking starts the moment a finger touches the left half of the
      screen. Changing direction is smooth, and the player stops when the finger lifts.
- [ ] **A finger held through a scene**: walk into a story trigger or through a door with the
      finger still down. Once play comes back, the player walks on without lifting the finger.
- [ ] **Buttons under the thumb**: attack, the five skills, dodge and the Ultimate all
      respond to a tap and to a hold. Two fingers at once (moving and attacking) work together.
- [ ] **Vibration**: getting hit, a critical and a Black Flash buzz the phone. With
      **Vibration: Off** in the System tab, nothing buzzes.
- [ ] **Sound**: music, effects and voices play, and stop when the app goes to the background.
      They come back with it. A phone call or alarm pauses them.
- [ ] **Back button / gesture**: opens the System menu in play and closes menus and dialogs.
      Two presses within a second and a half leave the game, and the first one says so.
- [ ] **Backup file**: **Transfer Save › Save backup file** writes a file into Downloads
      (Android 10+), or opens the share sheet on older phones. **Restore from file** reads it
      back.
- [ ] **Left-handed**: **System › Hand › Left-handed** moves the joystick to the right and the
      buttons to the left. Both thumbs reach everything.
- [ ] **Heat and battery**: after 15 minutes of fighting on **Graphics: Medium**, the phone is
      warm but not hot, and the game still runs smoothly.
- [ ] **Offline**: in airplane mode the game starts and plays. Only the update check is
      unavailable.

## iPhone and iPad (the web app)

- [ ] **Add to Home Screen**: open the Pages link in Safari, use **Share › Add to Home
      Screen**, then start the game from its icon. It opens full screen, without Safari's bars.
- [ ] **Offline**: after one start online, the game starts from the icon in airplane mode.
- [ ] **Notch and home bar**: nothing important sits under the notch, the Dynamic Island or
      the home bar. Check both sideways orientations.
- [ ] **Touch**: the joystick, buttons and two-finger play work as on Android. Tapping fast
      never zooms the page or selects text.
- [ ] **Sound**: sound starts after the first tap, and silent mode behaves as expected.
- [ ] **Backup file**: **Save backup file** opens the share sheet (save it to Files).
      **Restore from file** picks it from Files.
- [ ] **iPad**: the controls are larger (Control size: Auto), and the menus fill the screen
      sensibly in both orientations.
- [ ] **Turn the phone upright**: a "turn your phone" screen appears, and the game comes back
      when the phone is sideways again.

## Either

- [ ] **Japanese**: **System › 言語 › 日本語** switches the title, menus, HUD and a
      conversation. Nothing is cut off at **Text size: Larger**.
- [ ] **Reduce flashing** and **Attack warnings: High contrast**: a boss fight is comfortable
      to watch, and the ground warnings are easy to see.
- [ ] **A controller** (if you have one): the left stick moves, A attacks, Start opens the
      menu, and it rumbles with **Vibration: On**.
