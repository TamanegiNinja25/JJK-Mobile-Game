# Changelog

All notable changes to Cursed Chronicles. Every release since 1.2.0 installs over the
previous one and keeps your saves.

## 3.2.0 — Left-handed controls, clearer warnings, an error log and steadier touch

### Controls
- **The joystick keeps your finger through scenes and map changes.** If a scene started, a door
  was used or a menu opened while a finger was on the joystick, the joystick forgot it: once
  play came back the player stood still until the finger was lifted and put down again. The
  finger now stays tracked, and the player walks on.
- **Hand:** Left-handed puts the joystick on the right and the attack and skill buttons on the
  left (System tab, or Settings on the title screen).

### Accessibility
- **Attack warnings:** High contrast draws every warning on the ground in bright yellow with a
  dark outline, whatever the attack's own colour. Easier to see with colour blindness, and on
  bright floors where pale warnings faded.

### Phones
- On short phone screens a skill button covered the gold counter. The gold now sits beside the
  minimap there.

### If something goes wrong
- **Error log** (System tab): errors are kept on the phone, together with the game version and
  the phone's screen and browser. Nothing is sent anywhere. **Copy** or **Save as file** passes
  them on with a bug report, and **Clear** empties the log.
- A cutscene that runs into an error now ends, instead of holding the game in the cutscene.

### Japanese
- Every string is translated one way only (seven strings had two translations, and whichever
  file loaded last won). Hollow Purple is 虚式「茈」 everywhere, and the chapter "The Executioner"
  is always 死刑執行人.

### Under the hood
- Screenshot tests compare 31 pictures of sorcerers and curses with reference pictures, so a
  change to how a model looks can't slip through unnoticed.
- The phone and tablet tests check layout with either hand, check that no button covers the
  top corners, and run as two CI jobs. They tap through the opening the way a player would
  (redoing a joystick drag a conversation interrupts), run at Low graphics, and wait out a fresh
  browser's shader compiling. All tests now run in the full Chromium rather than its separate
  headless build. Together, these cut the phone and tablet job on CI from about 40 to 18 minutes. The Japanese tests check that every character is named
  the same way throughout.
- The humanoid model builder is split into four smaller files. All 52 characters build
  exactly as before.
- [docs/DEVICE-CHECKLIST.md](docs/DEVICE-CHECKLIST.md) lists what to try on a real phone
  before a release.

## 3.1.0 — Backups that carry everything, phone fixes, accessibility and a lighter download

### Moving to a new phone
- **Save codes now carry the phone's unlocked sorcerers and records** (achievements, best boss
  times, the bestiary and Boss Rush). Importing one merges them with what the phone has. Codes
  from earlier versions (CC1) still import.
- **Backup file:** one file with all three slots, unlocked sorcerers, records and settings.
  **Transfer Save → Save backup file** (or **System → Save backup file** in a game). Android 10
  and later save it straight to Downloads; older Android phones, iPhone and iPad open the share
  sheet, so it can go to Files, Drive or a message. **Restore from file** brings everything
  back.

### Phones and tablets
- On short phone screens held sideways (about 320 px tall, like a Galaxy S9+), the title logo
  took half the screen and pushed the save slots and the Back button off the bottom. The logo is
  now compact there, and the title screen scrolls when it has to.

### Accessibility
- **Text size:** Normal, Large or Larger, for dialogue, menus, the quest tracker and messages.
- **Reduce flashing:** screen flashes become faint and slow, and the light from effects is
  dimmer. Both are in Settings on the title screen and the System tab.

### Looks
- A boss's Phase 2 and Final Phase entrance no longer hides the boss behind a white flash: the
  pillar of light is thinner and see-through, and takes the boss's colour.
- Crates have planks, a frame and cross braces; the game's own vending machines are no longer
  bare boxes from behind.

### Japanese
- Uraume's Icefall is 直瀑 (it was given Frost Calm's name, 霜凪).
- The new buttons, settings and messages are translated.

### A lighter download
- The game script is about 150 KB smaller (1.93 MB → 1.78 MB).
- The FBX reader is its own small file, loaded only when you pick an FBX model.

### For developers
- New test suites:
  - `devices` plays on real phone and tablet screen sizes with touch: HUD layout, the
    joystick, the attack button, vibration, Back, the "turn your phone" screen and a CPU slowed
    to a low-end phone's.
  - `models` loads an FBX and a GLB model.
- CI runs the tests in four parallel jobs that cover all 16 sorcerers, on action versions that
  run on Node 24.
- Smaller files: `creatures.ts` is split into four, enemy defeat and rewards moved out of
  `World.ts` into `worldRewards.ts`, and the System tab out of `Menus.ts` into `systemTab.ts`.
- The repository history no longer contains the uploaded folders removed in 3.0.0.

## 3.0.0 — Seven new sorcerers, Japanese, Boss Rush and records, difficulty and controllers

### Seven new sorcerers
Gojo, Maki, Todo, Inumaki, Panda, Choso and Hakari join the roster, so there are now
sixteen. Each has eleven techniques of its own, four weapons, voiced lines for the whole
story and an ultimate:

| | Unlocked by clearing | Ultimate |
|---|---|---|
| **Panda** | "Uninvited Bloom" (Chapter 4) | Triceratops Core: Stampede |
| **Aoi Todo** | "My Best Friend" (Chapter 4) | Brothers' Black Flash |
| **Toge Inumaki** | "October 31st" (Chapter 5) | "Die." |
| **Choso** | "King of Curses" (Chapter 5) | Flowing Red Scale: Stack |
| **Maki Zen'in** | "Projection Sorcery" (Chapter 6) | Zen'in Massacre |
| **Kinji Hakari** | "Granite Blast" (Chapter 7) | Domain Expansion: Idle Death Gamble |
| **Satoru Gojo** | "Night Parade of a Hundred Demons" (Chapter 9) | Domain Expansion: Unlimited Void |

- Maki fights on stamina instead of cursed energy, like Toji.
- Hakari's techniques gamble: Jackpot Strike has a 1 in 4 chance of a jackpot that deals
  triple damage and refunds its cursed energy, and his domain is a slot machine.
- Some fights change for them: as Todo, the Goodwill duel is against Yuji; as Choso, the
  Shibuya fight with his brothers' killer is against Yuji; as Gojo, the last battle is
  against Sukuna.

### Every boss fights differently in its later stages
- Phase 2 and the Final Phase now differ for each of the 29 bosses. A boss opens each
  stage with a signature move, the banner names it ("Maximum: Meteor!", "Twenty-four
  frames, faster"), and it then leans on its two or three strongest moves, which come
  round almost twice as often. Many grow a size bigger, wrapped in an aura of their colour.
- A boss now opens the fight with a signature move straight after its roar.

### Records, achievements and Boss Rush
- A new **Records** tab (録):
  - **Boss Rush**: up to six bosses you have already beaten, one after another in the
    Curtain Arena, at your level and against the clock. You keep 40% of your health
    between fights; falling ends the run.
  - **31 achievements**, from your first exorcism to clearing Boss Rush on Hard.
  - **Best times** for every boss, with the difficulty and sorcerer you won with.
  - A **bestiary** of every curse you have exorcised, and how many.
- Records belong to the phone, like unlocked sorcerers, so they count in every slot.

### Difficulty
- **Easy**, **Normal** or **Hard**, in the System tab or Settings on the title screen, and
  changeable at any time. Easy: curses hit 40% softer and have 25% less health. Hard: they
  hit 45% harder and have 35% more health, and pay 25% more experience and yen.

### Controllers, vibration and tablets
- **Game controllers** work (Bluetooth or USB, on Android and in the web app): left stick
  or d-pad to move, A attack, B dodge, X/Y/LB/RB/LT techniques, RT the ultimate, Start the
  menu, Back the map, and clicking either stick drinks a potion. In menus and dialogue, A
  continues and B closes.
- **Vibration** on hits, critical hits, Black Flashes, domains, boss stages and defeat, on
  the phone and on controllers that rumble. It can be turned off in the System tab.
- **Control size**: Auto (default) makes the buttons, HUD and joystick bigger on tablets.
  Small, Normal, Large and Huge are also offered.

### 日本語 (Japanese)
- The whole game can be played in Japanese: menus, HUD, quests, items, techniques, every
  line of dialogue, cutscenes and tutorials (about 2,900 strings). Pick **日本語** under
  **Language** in Settings or the System tab.
- A phone whose language is Japanese starts in Japanese.
- Spoken voices use a Japanese text-to-speech voice when the phone has one.

### Looks and sound
- **Effects**: the hit, slam and cursed-energy effects are redrawn in the game's own cel
  style (flat colour with an ink outline). The pixel-art set is still under **Effects →
  Pixel**.
- **Street props** now furnish Shibuya, Tokyo Colony No. 1, the Sendai colony, Sugisawa
  and the village in the Tokyo Outskirts as well.
- **Buildings**: concrete blocks gain plinths, pilasters, drainpipes, air-conditioner units,
  water tanks and antennas; apartments get balcony dividers, sliding doors and laundry; shop
  rows get shutters, meters, rooftop units and signs.
- **Music** follows a song structure: verses and choruses, a counter-melody, breaks, drum
  fills, crashes on the downbeat and seventh chords.

### Safety
- Each save keeps the copy it replaces as a backup and is read back after writing. If a save
  is ever damaged, the one before it is restored and the game says so.
- **Back on Android 13 and later**, including the back gesture, now closes menus and opens
  the System menu as the Back button does on older phones; pressing it twice quickly quits.
- The APK no longer carries the web app's files (its icons, manifest, offline worker and
  AAC sounds), which only the iPhone and iPad version uses.
- Uploaded folders of anime and game sound effects and a 3D model, which were never part of
  the game, were removed from the repository.

### For developers
- The game's tests are now in the repository (`web/tests`, `npm run test:e2e`). They play
  the built game in headless Chromium: start-up, saves and backups, every sorcerer's
  techniques, boss fights and stages, all 24 maps, sounds, the web app offline, controllers
  and difficulty, Boss Rush, and the Japanese text. CI runs them before every release.
- `Bosses.ts` and `story.ts` are split into smaller files (boss machinery, stage moves and
  three files of boss scripts; quests in three parts), and the Records tab has its own file.

## 2.8.0 — One-on-one boss phases, iPhone and iPad, and new street props, sounds and effects

### Boss fights: one on one, in three stages
- When a boss fight starts, the area's other curses scatter and stand down. None respawn
  until the fight ends, and none join in. A curse already fighting you backs off.
- Only bosses that summon (Mahito, Geto, Kenjaku, Dagon, Hanami and a few more) still bring
  in their own help, and only that help fights alongside them.
- Every boss now has three stages, marked on its health bar at 50% and 20%. It starts at
  full strength. At **half health** (PHASE 2) it roars and hits 25% harder, attacks about 18%
  more often and moves faster. Below **20%** (FINAL PHASE) it hits 50% harder, attacks 40%
  more often and moves faster still. Each boss's own phases and summons stay as they were.

### iPhone and iPad
- The game now runs on iPhone and iPad as a home-screen web app. Open
  **tamanegininja25.github.io/JJK-Mobile-Game** in Safari, tap **Share → Add to Home
  Screen**, and start it from there. It runs full screen and offline, and keeps its saves on
  the device.
- The title screen shows the install steps in Safari. In portrait, a screen asks you to
  turn the device sideways.
- The web app updates itself with each release. When the new version has downloaded, the
  update notice offers **Restart**.
- iPhone and iPad play the recorded sounds in AAC (Safari may not play Ogg). Sound comes
  back after a call or Siri, and your own 3D models can be picked from Files.
- Each release publishes the web app to GitHub Pages along with the APK.

### New street props, sounds and effects (free assets from itch.io)
- **Japanese back streets** in Kawasaki and around Yasohachi Bridge use the *PSX Japanese
  Town Kit Free* by heyheythere (CC BY 4.0):
  - striped utility poles, now strung with wires;
  - a drinks vending machine and a red post box;
  - curve mirrors and can bins;
  - concrete block walls with gateposts.

  If the kit can't be read, the game's own props are used instead.
- **Effects** from *PVFX Foundry* by nerijs (CC0):
  - hit sparks and critical-hit flashes;
  - a ground slam under shockwaves and a red burst in Black Flash;
  - a skull of cursed energy as a curse is exorcised, and a collapse into the void when a
    boss falls;
  - a cursed-energy bloom when a boss enters a new stage.
- **Recorded sounds** from CC0 packs by ognomo (Retro Horror, Lo-Fi Lo-Fantasy) and
  SquigglyFish (Hit & Impact). Cursed spirits growl, roar and screech, Geto's spirits land
  with ghostly impacts, and crits, ground slams, blocks, shockwaves and potions sound
  heavier. As before, each one is layered over the synthesised sound.
- Not shipped: fan-made Jujutsu Kaisen character models and sounds taken from the anime.
  Their owners haven't allowed them to be shared. The same goes for packs whose licence
  forbids sharing the files themselves, because this repository is public. Characters are
  still built in the game's own code. You can add your own models, pictures and sounds
  under **Settings → Your own files**.

## 2.7.9 — A new look for every character

### Realistic proportions for every character
- Every sorcerer, villain and NPC is rebuilt in the game's own code with realistic anime
  proportions instead of the old chibi build. They are about seven heads tall, with long
  legs, shoulders, a waist and a neck, and a smaller head with a tapered jaw and chin.
- Women have their own build: narrower shoulders, a waist and wider hips. Heavy fighters
  (Todo, Ishigori, Yaga) are broad, with muscled arms.
- Everyone keeps the height they had, so they fit doors, health bars and fights as before.
- New faces sized for the new heads: anime eyes with lashes, brows, a nose and a mouth.
  Blinking, talking and the five moods in conversations all still work.
- Panda has a bear's build to match: a longer, heavier body and a smaller head.
- Cursed spirits (Jogo, Hanami, Dagon and the rest) keep their monster shapes.

### Long coats with hoods and buttons
- Jujutsu High uniforms are long coats with a stand-up collar, a row of gold buttons and a
  hood. Yuji's hood is red and wraps round his collar, as in the anime. The other students'
  hoods match their coats, and Yuta's coat is white. Gojo and Inumaki keep their tall collars.
- The skirts of long coats, robes and kimonos swing with each leg. A run or a kick opens the
  coat instead of passing through it.
- Suits have lapels, a white shirt and a tie. Shoko's lab coat hangs open. Robes and
  kimonos have a crossed collar, an obi and wide sleeves.
- Nobara, Mai and Sasaki wear short jackets with pleated skirts. Yaga wears a long dark
  coat, and Junpei wears his hoodie.

### Layered hair
- Hair is built from layers of locks instead of one solid cap. Long hair falls, and
  spiky hair stands up.
- Examples: Yuji's spikes over a dark undercut, Megumi's black spikes, Gojo's white hair
  standing up, Nobara's bob, Mei Mei's braid, Geto's half-up bun and single bang, and
  Ishigori's pompadour.

### Cutscenes and conversations
- Conversation art and HUD portraits are framed on each character's face (head and
  shoulders), and conversation art is drawn at a higher resolution.
- Faces get a finer ink line than bodies, so eyes stay clear in close-ups. The Domain
  Expansion cut-in comes in closer.
- Fixed: outlines of rotated parts (on characters, buildings and props) pushed out
  unevenly. The ink line is now even all round.

### Unchanged
- Sounds are untouched.
- Your own pictures, sounds and 3D models in Settings work as before. A model you add
  still moves with the game's animations.

## 1.7.9 — Settings on the title screen, quest rings and curses that need to see you

### Settings on the title screen
- **Your own files** (pictures, sounds and 3D models) and the **update check** moved out of
  the in-game System tab into **Settings on the title screen**. In a game,
  **System → Save & Return to Title** gets you there.
- Settings shows your version, whether a newer one is out (with **Get the update**) and a
  **Check for updates** button.
- **Sound effects** (Recorded or Synthesised) can now be picked there too.
- The Settings panel scrolls on short screens.

### Dialogue
- The **name plate** and the **AUTO / SKIP** buttons stay in one place whoever is talking.
  They used to jump to the other side of the box. The plate's colour shows who is talking.

### Quests
- **Glowing rings under quest givers**: gold when they have a new quest for you (!),
  green when you have something to report (?).
- **Where to go, in words.** Under the compass in the objective tracker, a 📍 line says
  roughly where the objective is: the area, which part of it and what it is near, such
  as "Tokyo Outskirts · north-west, near ★ Mountain Shrine". When the objective is in
  another area, it says "In <area> · …". It names travel gates, roads, doors and
  landmarks you have already found.

### Curses
- **Curses have to see you.** A curse that hasn't noticed you keeps to itself until you
  step into its view or come close enough to be heard (about 2.5 m). Its view is a cone
  in front of it, as far as its sight range, and walls and buildings block it. Walk up
  behind a curse and you get the first hit.
- A red **!** over a curse's head means it has just spotted you.
- Hitting a curse wakes it at once. Curses that join a boss fight come straight for you.
  Bosses always know where you are.

### Loot
- **Drops are for the sorcerer you are playing**: their own weapons and gear anyone can
  wear. Before, a quarter of weapon drops could be another sorcerer's. Shops, boss
  signature pieces and daily rewards already worked this way.

### Models and sounds from the web
- No new outside files in this version.
- The free Jujutsu Kaisen fan models on Sketchfab need a signed-in account to download.
  They are also fan art of characters the game doesn't own, so they can't be shipped
  inside a public APK.
- The "JJK sound effects" offered for download are clips cut from the anime, and
  Freesound and Pixabay don't allow automated downloads.
- You can still use any of them in your own copy: **Settings → Your own files** takes a
  model or sound file from your phone.

## 1.7.0 — Your own 3D models, recorded sounds and a new map

### Your own 3D character models
- **System → Your Pictures, Sounds & Models → 3D character models**: pick a model file on
  your phone for any of 34 characters. It replaces how that character looks everywhere:
  as your sorcerer, as an NPC, as a boss, in the HUD portrait and in dialogue art.
- **Formats**: GLB and glTF (a glTF with its separate `.bin` and textures can be picked
  together, or as the `.zip` most model sites give you), **VRM** (VRoid and other VTuber
  models) and **FBX**.
- **The game's own animation moves it.** The built-in body still plays every move, unseen,
  and each frame its pose is copied onto the model's skeleton, so every attack, skill,
  dodge, hit and fall works with your model. The copy happens in character space with a
  per-limb rest alignment: a T-posed Mixamo or VRoid model stands arms-down like the
  game's characters, whatever its proportions or bone axes. Rigs are recognised by their
  bone names (Mixamo, VRM, Unity, Blender Rigify and metarig, MMD in Japanese or English,
  Daz, Character Creator and 3ds Max Biped), and a rig with meaningless names is matched
  by the shape of its skeleton.
- **Mixamo animations**: a model's own idle, walk and run clips play while the character
  stands or moves, blending into the game's moves for everything else. Pick a Mixamo
  character together with its Idle, Walking and Running files (FBX or GLB) and they are
  used by their file names.
- Weapons sit in the model's own hands, and it gets the game's cel shading and ink
  outline. A model that turns out to face backwards, lie on its side or use centimetres
  is turned upright, faced forward and sized to the character automatically. A showcase
  scene's lights, camera and pedestal are left out.
- **Faces**: a model's mouth-open and blink shapes (VRoid, MMD and most anime models have
  them) follow the game's face, so it blinks, talks in conversations and squints when happy
  in its dialogue art.
- A model without a skeleton, or one that isn't a person (a fox, a helmet), is shown as
  a statue that sways and falls with the body.
- The menu says what it found ("GLB · Mixamo rig · 17/17 joints moved by the game · its
  own idle, walk, run · 49k triangles") and warns when a model is heavy for a phone.
  Up to 48 MB; textures are shrunk to 1024 px to spare the phone's memory. VRM spring
  bones (swinging hair) aren't simulated; twist and sleeve helper bones turn with the arm
  or leg they belong to.
- Models stay on your phone and are never shared. Only use files you have the right to use.

### Recorded sound effects
- About a hundred recorded clips from **Kenney's free CC0 packs** (Impact Sounds, RPG
  Audio, Interface Sounds): punches, kicks and blows, blade slashes, swings, blocks,
  landings, footsteps that change with the ground (grass, dirt, stone, wood), coins,
  doors, equipment and menu taps. Blows layer the recording over a quieter copy of the
  synthesised sound, so they keep their weight and gain a real smack. Each sound has
  several takes, never the same one twice running, re-pitched a touch every time.
- Cursed techniques, domains, music and voices stay synthesised.
- **System → Audio → Sound effects** switches between **Recorded** and **Synthesised**.
- Fixed: most synthesised sounds ignored the volume they were played at, so a fight
  across the street was as loud as your own punches. Sounds now fade with distance.
- **32 sounds can be swapped for your own** (was 7), grouped as big moments, combat, and
  world and menus: punches, kicks, slashes, swings, dodges, blocks, getting hurt,
  footsteps, doors, coins, menu taps and more. Short clips of your own (a punch, a step)
  can play over each other; longer ones (a shout, a jingle) aren't cut off by the next.

### Map
- **Only the list of names scrolls.** The map and the card under it stay where they are.
- **Tap a name to see that area**: its streets, buildings, water and walls, the ⛩ travel
  gate, ▣ doors you can enter, ➜ roads to other areas, people with a quest for you (! and
  ?), the bosses you can still fight, the landmarks you have found and ◆ where your
  tracked quest leads. The area you are in is drawn live, with you on it.
- **Travel here** under the map takes you to the area shown. Tapping an area on the Japan
  map shows it too and brings its name into view in the list.
- The map is drawn at your screen's own resolution with text sized to stay readable, so
  it is sharp on a phone instead of a shrunken picture. On short screens the list and the
  card are slimmer to give the map more room.

### Android
- The file picker accepts 3D model files, and several files at once.

## 1.6.0 — Yuta, Toji, reruns and hints

### Two new sorcerers
- **Yuta Okkotsu** unlocks when you clear "The Executioner" (Chapter 6). A special grade
  with a bottomless well of cursed energy: a katana, **Rika** fighting at his side, Inumaki's
  Cursed Speech ("Don't move", "Blast away"), Mimicry, Pure Love, reverse cursed technique
  and Rika's Full Manifestation. Ultimate: **Domain Expansion — Authentic Mutual Love**, a
  new domain with a field of planted katanas, each holding a copied technique.
- **Toji Fushiguro** unlocks when you clear "Hidden Inventory" (Chapter 9). Heavenly
  Restriction left him with no cursed energy at all: his bar holds **stamina**, he can
  never land a Black Flash, and he is the fastest and toughest fighter in the game. The
  Inverted Spear of Heaven, Playful Cloud, the Split Soul Katana, the Chain of a Thousand
  Miles, Heavenly Speed and Sorcerer Killer. The Inverted Spear goes straight through
  Infinity, and enemy domains barely find a body with no cursed energy (their sure-hit
  deals him 70% less). Ultimate: **Sorcerer Killer — Unbound**.
- Each has about fifteen techniques and six weapons, including a unique one.
- **They replay the story as themselves.** Neither is one of the first-years, so everyone
  talks about Yuji, Megumi and Nobara in the third person, and their own lines are written
  in their voice. When the story reaches the person you are playing, that person steps
  aside and their lines and errands become yours: Yuta's quests start and finish on their
  own. As Yuta, the one waiting for the executioner in Shibuya is Yuji. As Toji, the
  memory in the corridor puts Satoru Gojo in front of you, the night he became the
  strongest.

### Reruns: replay any quest line
- **Quests → Reruns** lists every chapter and side request you have finished. Each can be
  played again as often as you like.
- Rewards grow with every run up to the fifth, which **masters** the line and pays a bonus:
  extra EXP and Special Grade Seals (6 for a chapter, 3 for a side request). Reruns go on
  after that at the fifth run's rewards.
- A rerun skips the conversations: its quests start and report by themselves, and the
  curses and bosses on the way rise to your level. Sukuna's fingers and each sorcerer's own
  rewards stay with the story.
- Abandon a rerun at any time and the line goes back to finished, exactly as it was.

### Hints when you're stuck
- If the quest you are following hasn't moved for **two minutes** of play, whoever gave it
  tells you what is needed and where. After four minutes they offer to open the map, and
  after seven to **take you there**. Time in menus, conversations, cutscenes and boss fights
  doesn't count.
- Every active quest in the log has a **Hint** button.
- **System → Dialogue → Quest hints** turns them off.

### Update notice
- The game asks GitHub whether a newer version is out, at most every six hours. When one
  is, the title screen shows what's new once, then keeps a small banner. **Get the update**
  opens the latest release page in your browser. Nothing is sent but the request itself,
  and offline it just tries again later.
- **System → Updates** shows your version and has **Check for updates**.
- The title screen shows the version you are running.

### Themed confirmations
- **Deleting a save** opens a sealed talisman instead of the phone's plain pop-up. It shows
  the slot's sorcerer, level, location, story chapter, quests done, play time and when you
  last played. **Hold to erase** until the seal burns; a tap alone does nothing. Unlocked
  sorcerers stay unlocked.
- Overwriting a save, pasting a save code over one, switching sorcerers and discarding an
  item use the same dialog. Back cancels it.

### Models and sound
- **Characters have their own silhouettes.** Leg length and shoulder width are set per
  character (Gojo's long legs, Toji's and Todo's shoulders), not one body in different
  colours.
- **Eye shapes**: round, sharp, narrow or tired, with matching brows. Sukuna, Naoya and
  Toji glare, Yuta looks tired, Yuji's eyes stay wide.
- **Hair sheen**: a light band across the crown of every hairstyle, as in the anime.
- **Combat voices** in each character's own generated voice: a shout on a technique, a
  grunt on the last hit of a combo, a cry when a heavy blow lands and a last breath.
  Human bosses shout on their big moves. **System → Dialogue → Combat voices** turns them
  off.

### Zen'in Estate fixes
- The cursed spirit storehouse always holds enough curses for "The Cursed Spirit
  Storehouse". Its rooms could run dry at 7 of 10 and only refill slowly.
- Mai's scene in the deepest room only played if you got there before the tenth curse
  fell. Now it plays whenever you reach the room before reporting, and if you never do,
  Maki tells it when you report.
- Playing as Megumi, Maki and Naoya now talk to you rather than about you.
- The same fix for the Occult Research Club room at Sugisawa: its scene now plays even
  after the corridors are cleared.

### Other fixes
- "Training Day" had no gold arrow or minimap marker: the training corpses at Jujutsu High
  were never located. Now they are.

### Stability
- Changing area while a cutscene was still playing left the cutscene "running" behind the
  game. Every conversation, boss intro and report after that waited for it forever, so the
  story could stall. Travel now finishes the cutscene first, and the hint's **Take me there**
  only works during play.
- A domain's set pieces (the shrine, nails, court and swords) are freed when it ends. Each
  cast used to leave them in memory.
- A dialog that is closing no longer catches taps meant for the next one.
- The web build stops with an error if the game and the APK carry different version numbers,
  so the update check can never compare against the wrong one.
- Save data for reruns is checked when a save loads, and anything damaged is put back.

### Install
Download **CursedChronicles.apk** from the release. It installs over 1.5.0 (and any version
from 1.2.0 on) and keeps your saves.

## 1.5.0 — Cutscenes, voices and daily bosses

### Conversations like a visual novel
- Both people in a conversation stand in large character art, drawn from their models: the
  player on the left, whoever they are talking to on the right. The one speaking is lit,
  hops when their line starts and moves their mouth; the other waits in shadow.
- Faces change with what is said: neutral, happy, angry, surprised or sad. Name plates show
  each name in Japanese too.
- **Every character has their own voice.** Pitch, pace and tone differ per character, and
  curses growl and echo. In **System → Dialogue** you can switch to **Spoken**, which reads
  each line aloud with your phone's text-to-speech in that character's pitch, or to simple
  blips.
- **AUTO** advances lines by itself, **SKIP** fast-forwards, and text speed is adjustable.
- Characters in the world blink, and whoever is talking moves their mouth.
- The Sukuna sorcerers now speak as Sukuna. Seventy lines they used to borrow from Yuji and
  Megumi were rewritten in his voice.
- The Status page and the sorcerer select use the new art.

### Cutscenes
- **Domain Expansion cut-in** for you and for bosses: the world stops, the camera closes in
  on the hand sign, 領域展開 slams across the screen, then the domain's name in Japanese
  and English.
- **Bosses rise on camera** with their grade and name written across the screen.
- **Chapter clears**: finishing the last quest of a chapter turns the camera around you
  under "第三章 完", with the chapter's name. A new chapter's title appears when it begins.
- **Staged story moments**: the opening night at Sugisawa, Sukuna's awakening, Eishu, the
  Shibuya Incident, the Prison Realm, the Culling Game, Gojo's return, the Shinjuku
  Showdown, the King's fall and Gojo's last lesson. Each has a title shot, letterbox and a
  moving camera.
- **Boss defeats play where the boss falls.** Eso's last words, Jogo crumbling, Sukuna's
  laughter and the others used to wait until you reported back.
- **Ending credits** after the final battle.
- Cutscenes can be set to Full, Short or Off in **System → Dialogue**.

### Domains
- **Domain meter**: while a domain is up, its name and a 20-segment bar count down from 100%
  in 5% steps, for your domains and the enemies'.
- **Every domain keeps moving.** Inside **Malevolent Shrine**, Dismantle and Cleave never
  stop: slashes cut across the floor and through the air everywhere in range, with crossing
  Cleaves and the sound of blades. Unlimited Void streams information, Chimera Shadow Garden
  boils with shadow, Coffin of the Iron Mountain erupts, Self-Embodiment of Perfection grows
  hands, and the others have effects of their own.
- Modulo Yuji's domain was announced as "Unlimited Void". It now has its own name.

### Daily exorcisms
- **Akari Nitta**, by the front gate of Jujutsu High from Chapter 2, posts three bosses a
  day out of ten. The list refreshes at midnight on your phone, and each boss can be beaten
  once a day. Only bosses you have already met in the story appear.
- You fight in the new **Curtain Arena**, at your own level.
- **Every boss has its own drops**: Grade 1 Cores, Cursed Fragments, potions, Hei crests or
  Cursed Ash. Each also has a 30% chance of its **signature piece**, one of eight new unique
  accessories that only daily bosses drop. Every win also pays **Special Grade Seals**.
- **12 seals buy any signature piece outright** at Nitta's board, so farming always adds
  up.

### Quest fixes
- **"The Cursed Spirit Storehouse" could not be finished.** The storehouse door stayed
  sealed until the quest was done. It now opens once you accept it, and saves stuck there
  can carry on.
- **"Overtime in Kawasaki"** sent you back to Gojo to hear Nanami's lines. You now report
  to Nanami in Kawasaki, and the next lead follows on the spot.
- **"October 31st"** is reported to Ijichi at the veil and leads straight into "Prison
  Realm".
- **"King of Curses"** is reported to Yaga at Jujutsu High. Ijichi used to speak Yaga's
  lines.
- Gojo no longer stands in Jujutsu High while he is sealed (from the start of Shibuya until
  the Prison Realm opens). His two side requests pass to Yaga meanwhile, so they can still
  be taken and finished.
- Mid-quest hints from the village monk, Noritoshi Kamo and Yuta were spoken by the wrong
  person.
- **A full bag no longer eats quest rewards.** Anything that doesn't fit drops at your
  feet. Quest items never take a bag slot, a stack that overflows starts a new one instead
  of losing the rest, and a quest pickup in a full bag stays on the ground.
- All 63 quests were replayed for all seven sorcerers to confirm every giver, target, boss,
  item and report can be reached.

### HUD
- **The quest tracker sits under the HP and CE bars**, so the skill buttons never cover it
  on phone screens. The boss bar and messages are centred in the space between.

### Your own pictures and sounds
- **System → Your Pictures & Sounds** lets you use files from your phone in your own copy:
  - a picture for any of 35 characters, used for their portrait and dialogue art
  - a sound for seven big moments: Domain Expansion, Black Flash, Dismantle/Cleave, a boss
    appearing, a boss exorcised, level up and quest complete
  - a song for each of five kinds of place: the title screen, Jujutsu High, missions, boss
    fights and Domain Expansion

  The files stay on the phone and are never shared.

### Android
- Spoken dialogue uses the phone's text-to-speech engine through the app.
- The app can open the phone's file picker for the pictures and sounds above.

## 1.4.0 — Open world and the King's return

### New sorcerers you unlock
Four new playable sorcerers, each with their own model, about fifteen techniques, an
ultimate, a weapon line and much higher stats and growth than the first-years. Locked ones
show on the select screen with what unlocks them. Unlocks belong to the phone, not one
save, and saves that already cleared these quests unlock them on the spot.

| Sorcerer | Unlocked by | Ultimate |
|---|---|---|
| **Ryomen Sukuna (Yuji's body)** | Clearing the Shibuya Incident ("King of Curses") | Malevolent Shrine, closed with Open: Fuga |
| **Ryomen Sukuna (Megumi's body)** | Clearing "Shinjuku Showdown" | Mahoraga adapts, then the World-Cutting Slash |
| **Heian Sukuna** | Defeating Sukuna's true form and finishing the story | The full Malevolent Shrine, ending in Divine Flame |
| **Modulo Yuji** | Finishing the story as Yuji, or clearing the new Memories chapter | His own Domain Expansion |

- Start a new game with any unlocked sorcerer, or switch inside a save from
  **Status → Sorcerers** while in Jujutsu High. Each sorcerer keeps their own level,
  attribute points, techniques and weapon. Armour, the bag, yen and quests are shared.
- A sorcerer joining a save for the first time arrives at your current level with their
  points spent and the best weapon of their line.
- The Sukunas and Modulo Yuji speak the story lines of the first-year whose body (or
  past) they share.

### The open world
- **Tokyo Outskirts**: a new region about seven times the size of a story area. Walk out
  of the east gate of Jujutsu High and into forest, a farming village with rice paddies,
  a river with two bridges, a mountain lake and shrine, the abandoned Tamagawa Hospital
  and a special grade "womb tree" in the middle. The curses get stronger the further you
  go from the village (Lv 6 near the school, up to Lv 90 around the tree).
- **Roads between areas**: the outskirts connect on foot to Jujutsu High, Kawasaki and
  Shibuya. Road exits glow gold on the ground and on the maps.
- **Landmarks** (8 in the outskirts, 5 on Sakurajima): the first visit is recorded and
  pays EXP.
- **Sealed caches** (20 hand-placed): each opens once per save, with gear, Cursed
  Fragments and sometimes a Grade 1 Core. The area map counts what you have found.
- **Wandering special grades**: the Smallpox Deity, the Rainbow Dragon and
  Kuchisake-onna. They always match your level, come back a few minutes after they fall,
  and drop boss loot every time.
- **Sakurajima Colony**: a second open region from the Culling Game, a volcanic island
  with a harbour town, ash fields, a lava gorge and a crater.

### New story and bosses
- **Sakurajima (Culling Game):** Maki asks for help when Naoya comes back as a cursed
  spirit. Noritoshi Kamo waits at the harbour. **Naoya's cursed spirit** runs projected
  paths at the speed of sound and expands **Time Cell Moon Palace**, which freezes
  anyone who stands still.
- **Chapter 9 — Memories in the Barrier** (after the ending): Tengen asks you down to the
  Tombs of the Star, beneath Jujutsu High, to lay old memories to rest.
  - **Hidden Inventory:** Toji Fushiguro with the Playful Cloud, the Inverted Spear of
    Heaven (it strips your buffs) and the Chain of a Thousand Miles. He has no cursed
    energy, so domains barely find him, and he vanishes and reappears behind you.
  - **Night Parade of a Hundred Demons:** Jujutsu High on December 24th, 2017. Suguru
    Geto, his curses, the Rainbow Dragon and Maximum: Uzumaki.
  - **The Strongest's Last Lesson:** Gojo left a copy of himself in the barrier. Lapse
    Blue, Reversal Red, Hollow Purple, **Infinity** (only Black Flash or a domain gets
    through) and Unlimited Void.
- 12 new quests, 7 new bosses, 5 new areas, 4 new music themes, and new unique gear from
  every new boss.

### Stability and performance
- Big areas split their scenery into chunks, so trees and rocks off screen are not
  drawn. Draw calls in the outskirts stay level with existing story areas.
- In the open regions, curses far from you sleep, and groups far away empty out and
  refill as you approach. Big areas also paint their ground at a lower resolution, so
  they load faster.
- Toji's vanish hides him properly; world bosses introduce themselves once.

## 1.3.1 — Smoother play

### Fixed
- **The camera no longer shakes for no reason.** Several separate causes:
  - Beside buildings, the camera tilted up to see past a wall and then back down, over and
    over. The check now looks at the full camera offset, reacts only to real buildings (not
    lamps, trees or fences) and waits a moment before tilting back.
  - Every critical hit briefly re-aimed the camera, then snapped it back.
  - The view swung each time your character turned to face a different enemy. It now leads
    in the direction you walk, not the direction you face.
  - The camera jumped when dialogue started or ended.
  - Screen shake is now a smooth, fading wobble instead of random jolts. It has a cap so
    shakes don't stack, and an Off / Light / Full setting under **System → Screen shake**.
- **Dash attacks no longer pass through walls.** At low frame rates a fast dash could skip
  past the middle of a thin wall in a single frame, and the collision check then pushed the
  character out on the far side. Fast movement (dashes, lunges, knockback, enemy charges)
  is now checked in small steps. Crowds and bosses pushing you are checked the same way, so a
  shove can't press you through a wall either.
- **Yaga's infusion quest opens the workshop.** Talking to a shopkeeper with one of their
  quests in progress used to play chatter instead of opening the shop. Now the shop always
  opens and shows the quest step as a hint. This also means Ijichi's travel menu works while
  one of his errands is open.
- **Music stays in step with the game.** Fight, domain and area themes now follow what is
  happening right now, so a boss dying inside your domain no longer brings its fight music
  back afterwards. After a stall (an area loading, the app coming back from the background),
  the music skips ahead instead of playing every missed note at once.
- **Sound effects keep up in big fights.** When dozens of sounds fire within a few frames,
  quiet distant ones are dropped so the audio never falls behind the picture.

### Improved
- **Smoother movement.**
  - Walking eases in and out instead of starting and stopping dead.
  - Enemies steer smoothly instead of snapping between directions.
  - The walk cycle and the standing pose blend into each other.
  - Attacks and skills ease into and out of their poses.
  - Small frame-to-frame timing wobbles are smoothed out.
- **Much less lag when a lot is on screen.**
  - Item and skill icons used to be compressed to PNG on the game's main thread. That ran
    during fights (every loot pickup re-queued the whole bag) and was by far the biggest cost
    in crowded scenes. Icons are now compressed in the background, painted only for gear you
    actually have (shop stock is painted while you're in town), paused during fights, and
    drawn at at most twice screen resolution.
  - Enemies and NPCs that are off-screen are no longer animated or drawn.
  - Floating damage numbers and name labels are drawn once and reused, instead of
    re-drawing outlined text every frame.
  - Loot drops share their meshes and materials.
  - Domain set pieces and a few more effects are prepared while an area loads. Shader
    compile checks no longer force a stall, so the first Malevolent Shrine, Thousand Nails or
    Deadly Sentencing of a session doesn't hitch.

## 1.3.0 — To the Shinjuku Showdown
- The story continues past Shibuya and follows the manga to the end. New chapters:
  - The Death Painting arc at Yasohachi Bridge.
  - Perfect Preparation: Yuta's execution order, then the Zen'in Clan Estate and its cursed
    spirit storehouse.
  - The Culling Game: Tokyo Colony No. 1 and the Sendai Colony.
  - The Shinjuku Showdown.
- Eleven new bosses: Kechizu, Eso, Yuta Okkotsu, Naoya, Higuruma, Kashimo, Ishigori, Uro,
  Uraume, Kenjaku and Sukuna's true form. They bring new mechanics: Higuruma's trial
  confiscates your techniques, Naoya runs 24-frame paths, and Sukuna adapts to you and fires
  the World-Cutting Slash.
- New characters and curses, music for every new area, snow, and unique gear from every boss.
- Characters offer main-story quests before side quests.

## 1.2.0 — Tracking and travel
- Quest tracking with a ground arrow, a minimap marker and a distance readout.
- Travel to any unlocked area from the map, plus a travel gate in every area.
- Mechamaru's Reforge takes gear from +10 to +30.
- The level cap is 100.
- Save codes let you move progress between installs.
- Smoother combat and faster menus.
- Releases are signed with a permanent key, so updates install over the old version.

## 1.1.0 — Interiors and the low-poly look
- Enterable buildings, laid out fresh on every visit.
- A low-poly, faceted art style.
- More skills and new equipment slots.
- A redrawn icon set.
- Sounds timed to footsteps, swings and impacts.
- A Cheats tab.

## 1.0.0 — First release
- Play as Yuji, Megumi or Nobara from Sugisawa High to the Shibuya Incident.
- Real-time combat, quests, loot, skill trees, boss fights and Domain Expansions.
- Everything is generated in code.
