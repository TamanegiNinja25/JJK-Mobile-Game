<div align="center">

<img src="docs/icon.png" width="128" alt="Cursed Chronicles icon">

# Cursed Chronicles

**呪術年代記 — a Zenonia-style action RPG for Android, set in the world of Jujutsu Kaisen**

[![Latest release](https://img.shields.io/github/v/release/TamanegiNinja25/JJK-Mobile-Game?label=release&color=8A2BE2)](https://github.com/TamanegiNinja25/JJK-Mobile-Game/releases/latest)
[![Build APK](https://github.com/TamanegiNinja25/JJK-Mobile-Game/actions/workflows/build-apk.yml/badge.svg)](https://github.com/TamanegiNinja25/JJK-Mobile-Game/actions/workflows/build-apk.yml)
![Android 7.0+](https://img.shields.io/badge/Android-7.0%2B-3DDC84?logo=android&logoColor=white)
[![iPhone & iPad](https://img.shields.io/badge/iPhone%20%26%20iPad-web%20app-000000?logo=apple&logoColor=white)](https://tamanegininja25.github.io/JJK-Mobile-Game/)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)
![three.js](https://img.shields.io/badge/three.js-r185-000000?logo=threedotjs&logoColor=white)
![Offline](https://img.shields.io/badge/runs-100%25%20offline-8A2BE2)

<img src="docs/screenshots/title.jpg" width="820" alt="Title screen">

### [⬇ Download CursedChronicles.apk](https://github.com/TamanegiNinja25/JJK-Mobile-Game/releases/latest/download/CursedChronicles.apk)

### [▶ Play on iPhone & iPad](https://tamanegininja25.github.io/JJK-Mobile-Game/)

<sub>Latest release · Android 7.0+ · about 3.3 MB · iPhone and iPad as a home-screen web app · <a href="https://github.com/TamanegiNinja25/JJK-Mobile-Game/releases">all releases</a> · <a href="CHANGELOG.md">changelog</a></sub>

</div>

Play as Yuji, Megumi or Nobara and fight through the story from the Sugisawa High
rooftop, through the Shibuya Incident and the Culling Game, to the Shinjuku Showdown and
the memories in Tengen's barrier. Finish the right chapters and thirteen more sorcerers
join: Gojo, Maki, Todo, Inumaki, Panda, Choso, Hakari, Yuta Okkotsu, Toji Fushiguro,
Yuji decades later, and Sukuna in Yuji's body, in Megumi's body and in his Heian form.
The game can be played in English or **日本語**, with a touch screen, a keyboard or a
game controller, on Easy, Normal or Hard. Combat is real-time with combos, skills, dodges and Black Flashes, wrapped in a
classic Zenonia-style RPG loop: quests, loot, stat points, skill trees, gear upgrades and
boss fights. Past the east gate of Jujutsu High, an open region of forest, villages,
lakes and ruins connects on foot to the city. Schools, cinemas and stations can be
entered, and their halls are laid out fresh every time you walk in. Conversations play
like a visual novel, with both speakers in large character art and a voice of their own.
Domain expansions, boss entrances, chapter clears and the big story moments are staged
as cutscenes. Every day, three bosses return for farming, each with drops of its own, and
every chapter you finish can be replayed for growing rewards. Stuck on a quest? After a
few minutes, whoever gave it offers a hint. Boss fights are one on one: the area's other
curses stand back, and the boss grows stronger at half health and again at 20%.

Every character, building, texture, icon, portrait, music track and voice is generated in
code. The only files the game ships are small free assets that may be shared:
- recorded sound effects from [Kenney](https://kenney.nl)'s CC0 packs and from CC0 packs
  on itch.io (creature growls, ghostly impacts and heavy hits);
- a Japanese street kit from itch.io (utility poles and wires, vending machines, curve
  mirrors and block walls, CC BY 4.0);
- pixel-art hit, slam and cursed-energy effects (CC0).

So the APK is about 3.3 MB and runs without an internet connection. The only thing it ever
asks the internet is whether a newer version is out. If you want, you can add pictures, sounds and **3D character models** from your
own phone (GLB, glTF, VRM or FBX, Mixamo animations included). They are moved by the
game's own animations and stay on the phone.

> [!NOTE]
> This is an unofficial, non-commercial fan game. It is not affiliated with or
> endorsed by Gege Akutami, Shueisha or MAPPA. Jujutsu Kaisen and its characters
> belong to their respective owners.

## Contents

- [Screenshots](#screenshots)
- [Download](#download)
- [Features](#features)
- [Controls](#controls)
- [Building from source](#building-from-source)
- [How it works](#how-it-works)
- [Project layout](#project-layout)
- [License](#license)

## Screenshots

<p align="center"><img src="docs/screenshots/class-select.jpg" width="860" alt="Choosing from sixteen sorcerers"><br><sub><b>3.0: sixteen sorcerers.</b> Gojo, Maki, Todo, Inumaki, Panda, Choso and Hakari join the roster, each with eleven techniques and an ultimate</sub></p>

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/gojo-play.jpg" alt="Playing as Satoru Gojo"><br><sub><b>Satoru Gojo</b>: Hollow Technique: Purple erases a line of the field</sub></td>
    <td width="50%"><img src="docs/screenshots/boss-phase.jpg" alt="A boss entering Phase 2"><br><sub><b>Every boss changes in its later stages</b>: a pillar of light, a bigger form and a signature move to open Phase 2 and the Final Phase</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/records.jpg" alt="The Records tab"><br><sub><b>Records</b>: Boss Rush, 31 achievements, best boss times and a bestiary</sub></td>
    <td width="50%"><img src="docs/screenshots/japanese.jpg" alt="The game in Japanese"><br><sub><b>日本語</b>: menus, techniques, quests and every line of dialogue in Japanese</sub></td>
  </tr>
  <tr>
    <td colspan="2" align="center"><img src="docs/screenshots/iphone.jpg" alt="The game on an iPhone" width="70%"><br><sub><b>On iPhone</b>: the home-screen web app at iPhone size, full screen and offline</sub></td>
  </tr>
</table>

<p align="center"><img src="docs/screenshots/cast.jpg" width="860" alt="The cast in the courtyard of Jujutsu High"><br><sub><b>2.7.9: a new look for every character.</b> Nobara, Megumi, Yuji, Gojo, Maki, Yuta, Inumaki and Panda with realistic proportions, long coats with buttons and hoods, and layered hair</sub></p>

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/quest-ring.jpg" alt="A quest giver's ring and the tracker's location line"><br><sub><b>Where to go</b>: quest givers stand in a glowing ring, and under the compass the tracker says where the objective is</sub></td>
    <td width="50%"><img src="docs/screenshots/settings.jpg" alt="Settings on the title screen"><br><sub><b>Settings on the title screen</b>: sound, graphics, your own pictures, sounds and models, and the update check</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/custom-model.jpg" alt="Your own 3D model in play"><br><sub><b>Your own 3D models</b>: a CC0 robot (RobotExpressive by Tomás Laulhé) worn by Yuji, throwing the game's own uppercut</sub></td>
    <td width="50%"><img src="docs/screenshots/models-panel.jpg" alt="The 3D model menu"><br><sub><b>Pick a model on your phone</b> in Settings on the title screen: GLB, glTF, VRM or FBX, and the menu says what it recognised</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/yuta-domain.jpg" alt="Yuta's Authentic Mutual Love"><br><sub><b>Yuta Okkotsu</b> opens Authentic Mutual Love, a field of katanas, with Rika at his side</sub></td>
    <td width="50%"><img src="docs/screenshots/toji-play.jpg" alt="Playing as Toji Fushiguro"><br><sub><b>Toji Fushiguro</b>: no cursed energy, a stamina bar and a storehouse of cursed tools</sub></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/reruns.jpg" alt="Reruns"><br><sub><b>Reruns</b>: replay any finished chapter or request; the fifth run masters it</sub></td>
    <td><img src="docs/screenshots/hint.jpg" alt="Quest hint"><br><sub><b>Hints when you're stuck</b>: what is needed, where, and a way there</sub></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/erase.jpg" alt="Erasing a save"><br><sub><b>Erasing a save</b>: the whole record is shown, and you hold until the seal burns</sub></td>
    <td><img src="docs/screenshots/update.jpg" alt="Update notice"><br><sub><b>Update notice</b>: when a newer version is out, the title screen says so</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/vn-dialogue.jpg" alt="Visual-novel dialogue"><br><sub><b>Conversations like a visual novel</b>: both speakers in large art drawn from their 3D models, each with their own voice</sub></td>
    <td width="50%"><img src="docs/screenshots/domain-cutin.jpg" alt="Domain Expansion cut-in"><br><sub><b>Domain Expansion cut-in</b>: a close-up, 領域展開, then the domain's name</sub></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/shrine-meter.jpg" alt="Inside Malevolent Shrine"><br><sub><b>Inside Malevolent Shrine</b>: slashes never stop, and the meter counts down in 5% steps</sub></td>
    <td><img src="docs/screenshots/story-scene.jpg" alt="The Shibuya Incident title"><br><sub><b>Story cutscenes</b>: title shots and a moving camera for the big moments</sub></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/chapter-clear.jpg" alt="Chapter clear"><br><sub><b>Chapter clears</b>: 第三章 完, with the camera turning around you</sub></td>
    <td><img src="docs/screenshots/daily.jpg" alt="Daily exorcisms"><br><sub><b>Daily exorcisms</b>: three bosses a day from Akari Nitta, each with drops of its own</sub></td>
  </tr>
  <tr>
    <td colspan="2" align="center"><img src="docs/screenshots/jujutsu-high.jpg" alt="Jujutsu High" width="50%"><br><sub><b>Tokyo Jujutsu High</b>: the hub, with shops, quests and fast travel</sub></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/interior.jpg" alt="Sugisawa High corridors"><br><sub><b>Enterable buildings</b>: Sugisawa High's corridors, rebuilt on every visit</sub></td>
    <td><img src="docs/screenshots/cinema.jpg" alt="Kawasaki cinema"><br><sub><b>The Kawasaki cinema</b>, where Mahito's victims were found</sub></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/combat-megumi.jpg" alt="Megumi in combat"><br><sub><b>Megumi</b> fights alongside his shikigami</sub></td>
    <td><img src="docs/screenshots/combat-yuji.jpg" alt="Yuji in combat"><br><sub><b>Yuji</b> spin-kicks into a pack of curses in the Tokyo Outskirts</sub></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/kyoto.jpg" alt="Kyoto forest"><br><sub><b>Kyoto Goodwill Event</b>: the forest where Hanami hides</sub></td>
    <td><img src="docs/screenshots/boss-cutin.jpg" alt="Boss entrance"><br><sub><b>Boss entrances</b>: each boss rises on camera with its grade and name</sub></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/boss.jpg" alt="Sukuna boss fight"><br><sub><b>Boss fights</b> with telegraphed attacks and phases</sub></td>
    <td><img src="docs/screenshots/domain.jpg" alt="Malevolent Shrine"><br><sub><b>Domain Expansion</b>: sure-hit damage until you break it</sub></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/domain-clash.jpg" alt="Domain clash"><br><sub><b>Domain clash</b>: cast your ultimate inside an enemy domain to shatter it</sub></td>
    <td><img src="docs/screenshots/choso.jpg" alt="Choso boss fight"><br><sub><b>Choso</b> guards the Prison Realm on Shibuya Station's B5F platform</sub></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/skills.jpg" alt="Skills menu"><br><sub><b>Skills</b>: actives, buffs, passives, reactions and an ultimate, with a quick bar</sub></td>
    <td><img src="docs/screenshots/bag.jpg" alt="Bag"><br><sub><b>Bag</b>: six equipment slots, items grouped by category</sub></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/tracking.jpg" alt="Quest tracking"><br><sub><b>Quest tracking</b>: a ground arrow, the tracker and a minimap ◆ lead to the objective</sub></td>
    <td><img src="docs/screenshots/map.jpg" alt="Map tab"><br><sub><b>Map</b>: scroll the names, see any area's streets, doors, quest givers and bosses, and travel from there</sub></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/eso.jpg" alt="Eso at Yasohachi Bridge"><br><sub><b>Death Painting</b>: Eso's Rot Technique on the banks of Yasohachi Bridge</sub></td>
    <td><img src="docs/screenshots/naoya.jpg" alt="Naoya Zen'in"><br><sub><b>Naoya Zen'in</b> plans his 24-frame path, then runs it. Step off the lines</sub></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/higuruma.jpg" alt="Deadly Sentencing"><br><sub><b>Deadly Sentencing</b>: lose Higuruma's trial and your techniques are confiscated</sub></td>
    <td><img src="docs/screenshots/sukuna-true.jpg" alt="Sukuna's true form"><br><sub><b>Shinjuku Showdown</b>: Sukuna's true form, World-Cutting Slash inside the Shrine</sub></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/heian-shrine.jpg" alt="Heian Sukuna's Malevolent Shrine"><br><sub><b>Heian Sukuna</b>, unlocked by finishing the story, opens the Shrine in the open world</sub></td>
    <td><img src="docs/screenshots/outskirts-map.jpg" alt="Tokyo Outskirts map"><br><sub><b>Tokyo Outskirts</b>: roads to the city, landmarks to find and sealed caches to open</sub></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/toji.jpg" alt="Toji Fushiguro"><br><sub><b>Hidden Inventory</b>: Toji Fushiguro in the Tombs of the Star, under Jujutsu High</sub></td>
    <td><img src="docs/screenshots/gojo.jpg" alt="Gojo's last lesson"><br><sub><b>The Strongest's Last Lesson</b>: Gojo's Infinity and Unlimited Void</sub></td>
  </tr>
  <tr>
    <td colspan="2" align="center"><img src="docs/screenshots/reforge.jpg" alt="Mechamaru's reforge" width="50%"><br><sub><b>Mechamaru's Reforge</b>: +10 gear on to +30, every stat change explained</sub></td>
  </tr>
</table>

## Download

1. Download [**CursedChronicles.apk**](https://github.com/TamanegiNinja25/JJK-Mobile-Game/releases/latest/download/CursedChronicles.apk) from the
   [latest release](https://github.com/TamanegiNinja25/JJK-Mobile-Game/releases/latest).
   Every successful
   [build](https://github.com/TamanegiNinja25/JJK-Mobile-Game/actions/workflows/build-apk.yml)
   also has the APKs under its **CursedChronicles-apk** artifact.
2. On your phone, allow **Install unknown apps** for your browser or file manager, then
   open the APK.

**Updating:** from v1.2.0 on, every release is signed with the same key, so a new APK
(such as 1.6.0 over 1.5.0) installs straight over the old one and keeps your saves. From
1.6.0 on, the title screen tells you when a newer version is out, and **Get the update**
opens the latest release page. What
changed in each version is in [CHANGELOG.md](CHANGELOG.md). Versions 1.0.0 and 1.1.0 were
each signed with a one-off key, so moving from those needs one uninstall first. Before
uninstalling anything, you can keep your progress with **System → Copy Save Code** (from
1.2.0 on) and paste it back under **Transfer Save** on the title screen.

### iPhone and iPad

The same game runs on iPhone and iPad as a web app that you add to your home screen:

1. In **Safari**, open **[tamanegininja25.github.io/JJK-Mobile-Game](https://tamanegininja25.github.io/JJK-Mobile-Game/)**.
2. Tap **Share**, then **Add to Home Screen**.
3. Start it from the home screen. It then runs full screen, in landscape and offline (the
   first start downloads the whole game, about 5 MB).

Saves stay on the device, in the web app's own storage. Each release updates the web app
by itself: when a new version has downloaded, the title screen offers **Restart**. Your
own pictures, sounds and 3D models work there too (pick them from Files). It needs iOS
or iPadOS 15 or newer. Turn the device sideways to play; in portrait the game asks you to.
Like any web app, it plays no sound while the ring/silent switch is on.

The APK and the web app are built from the same files, and saves can move between them
with **System → Copy Save Code** and **Transfer Save** on the title screen.

### Requirements

Android: Android 7.0 (API 24) or newer with OpenGL ES 3.0. The game plays in
landscape. If the frame rate stays low, it lowers the graphics quality automatically;
you can also set it under **System**, along with camera distance, screen shake
(Off / Light / Full), dialogue voices (character voices, spoken with your phone's
text-to-speech, or blips), combat voices, text speed, cutscenes (Full / Short / Off) and
quest hints. **Settings** on the title screen shows your version and checks for a newer
one (in a game, **System → Save & Return to Title** gets you there).

## Features

### Sixteen sorcerers

Three first-years from the start, and thirteen more you unlock:

| | Style | Signature skills | Ultimate |
|---|---|---|---|
| **Yuji Itadori** | Close-range brawler with the best Black Flash odds | Divergent Fist · Manji Kick · Black Flash · Piercing Blood · Supernova · Dismantle | King of Curses: Malevolent Shrine |
| **Megumi Fushiguro** | Shikigami summoner and swordsman | Divine Dogs · Nue · Max Elephant · Great Serpent · Piercing Ox · Divine Dog: Totality | Domain Expansion: Chimera Shadow Garden |
| **Nobara Kugisaki** | Mid-range nails, hammer and Resonance | Hairpin · Resonance · Straw Doll Curse · Nail Lance · Chain Resonance · Blood Resonance | Resonance: Thousand Nails |
| **Sukuna (Yuji's body)** 🔒 | Cuts at any range, heals himself | Dismantle · Cleave · Open: Flame Arrow · Spiderweb · Black Flash · Reverse Cursed Technique | Malevolent Shrine, closed with Fuga |
| **Sukuna (Megumi's body)** 🔒 | The Ten Shadows and Kamutoke's lightning | Dismantle · Totality · Nue · Kamutoke · Cleave · Agito · Open: Fuga | Mahoraga, then the World-Cutting Slash |
| **Heian Sukuna** 🔒 | The strongest stats in the game, four arms | Four-Armed Barrage · Dismantle · Cleave · Divine Flame · Calamity Stomp · World-Cutting Slash | Malevolent Shrine: True Form |
| **Modulo Yuji** 🔒 | Yuji decades on, with everything he learned | Divergent Fist · Piercing Blood · Supernova · Dismantle · Soul Strike · Black Flash: The Zone | His own Domain Expansion |
| **Yuta Okkotsu** 🔒 | Special grade swordsman with Rika and copied techniques | Cursed Edge · Rika · Cursed Speech · Pure Love · Mimicry · Full Manifestation · Reverse Cursed Technique | Domain Expansion: Authentic Mutual Love |
| **Toji Fushiguro** 🔒 | No cursed energy: stamina, speed and cursed tools | Inverted Spear of Heaven · Playful Cloud · Chain of a Thousand Miles · Split Soul Katana · Heavenly Speed · Sorcerer Killer | Sorcerer Killer: Unbound |
| **Satoru Gojo** 🔒 | The Limitless at range, Infinity up close | Lapse: Blue · Reversal: Red · Instant Transmission · Hollow Technique: Purple · Maximum Output: Blue · Infinity | Domain Expansion: Unlimited Void |
| **Maki Zen'in** 🔒 | Heavenly Restriction: stamina and a rack of cursed tools | Polearm Sweep · Piercing Thrust · Dragon-Bone · Playful Cloud · Split Soul Katana · Heavenly Restriction | Zen'in Massacre |
| **Aoi Todo** 🔒 | Boogie Woogie swaps and huge Black Flash odds | Boogie Woogie · Brotherly Haymaker · Boulder Toss · Takada-chan Rush · Black Flash · My Best Friend | Brothers' Black Flash |
| **Toge Inumaki** 🔒 | Cursed Speech: commands that stun, crush and blast | "Don't Move." · "Crush." · "Blast Away." · "Sleep." · "Twist." · Throat Medicine | "Die." |
| **Panda** 🔒 | Three cores: a brawler, a gorilla and a triceratops | Panda Punch · Drumming Beat · Panda Roll · Triceratops Charge · Gorilla Mode: Earthshaker · Gorilla Core | Triceratops Core: Stampede |
| **Choso** 🔒 | Blood Manipulation at every range | Piercing Blood · Slicing Exorcism · Flowing Red Scale · Convergence · Wing King · Supernova | Flowing Red Scale: Stack |
| **Kinji Hakari** 🔒 | Rough energy and gambling: jackpots refund the cost | Rough Energy Rush · Pachinko Doors · Rough Energy Ball · Fever Combo · Jackpot Strike · Fever Mode | Domain Expansion: Idle Death Gamble |

The locked six show on the select screen with what unlocks them: clearing the Shibuya
Incident (Sukuna in Yuji's body), clearing "Shinjuku Showdown" (Sukuna in Megumi's body),
finishing the story (Heian Sukuna), finishing the story as Yuji or clearing the Memories
chapter (Modulo Yuji), clearing "The Executioner" (Yuta) and clearing "Hidden Inventory"
(Toji). The seven added in 3.0 unlock along the story: Panda ("Uninvited Bloom") and Todo
("My Best Friend") in Chapter 4, Inumaki ("October 31st") and Choso ("King of Curses") in
Chapter 5, Maki ("Projection Sorcery") in Chapter 6, Hakari ("Granite Blast") in Chapter 7
and Gojo ("Night Parade of a Hundred Demons") at the end of the story. Unlocks belong to
the phone, so they work in every slot.

Yuta and Toji replay the story as themselves. Everyone talks about the first-years in the
third person, their own lines are written in their voice, and when the story reaches the
person you are playing, that person's lines and errands become yours. As Yuta, the one
waiting for the executioner in Shibuya is Yuji; as Toji, the memory in the corridor puts
the 2006 Satoru Gojo in front of you.
Start a new game with one, or switch inside a save from **Status → Sorcerers** while in
Jujutsu High. Each sorcerer keeps their own level, techniques and weapon, while armour,
items, yen and quests are shared.

Each class has about twenty techniques of five kinds:

- **Active:** attacks, summons and movement skills on the quick bar.
- **Buff:** timed boosts such as Cursed Energy Surge, Round Deer or Steady Aim.
- **Passive:** always-on bonuses.
- **Reaction:** triggers by itself when you are hit, land a kill or drop to low HP
  (Counter Stance, Loyal Hounds, Final Nail and more).
- **Ultimate:** spends a full domain gauge.

Every level gives 10 stat points (STR, DEX, VIT, CE) and 1 skill point, up to level 100.
After the main story, curses everywhere grow with you, and Awakened (Lv 55) and
Sovereign (Lv 80) gear starts dropping.

### The RPG loop

- **Combat:** combo chains, dodge with invulnerability frames, five skill slots, an
  ultimate and two potion slots.
- **Black Flash:** a ×2.5 critical with hit-stop. It fills your domain gauge and grants
  a short "zone" buff.
- **Loot:** four rarities (Common, Graded, Special Grade, Cursed Tool) with random
  bonus stats. Gear fills six slots: weapon, headgear, uniform, charm, accessory and
  shoes. Curses only drop gear the sorcerer you are playing can use: their own weapons
  and gear anyone can wear. The bag and the shops group items by category.
- **Infusion:** Yaga's workshop upgrades gear from +1 to +10. Higher levels can fail
  and drop a level.
- **Reforge:** Mechamaru, by the storehouse at Jujutsu High, takes +10 gear on to +30.
  Each step adds one tuned bonus for that slot (a weapon cycles Attack %, Crit Rate,
  Crit Damage, Skill Power and Black Flash), with bigger milestones at +20 and +30. The
  screen shows every stat before and after, with what each stat does.
- **Quest tracking:** pick any active quest in the log (or tap the tracker to cycle) and
  it follows you on the HUD. A gold arrow on the ground, a ◆ on the minimap and a
  distance readout point at the objective, or at the door, exit or travel gate that
  leads to it. Under the compass, a 📍 line says roughly where that is: the area, which
  part of it and what it is near ("Tokyo Outskirts · north-west, near ★ Mountain
  Shrine"), or "In Shibuya · …" when it is in another area.
- **Quest givers** stand in a glowing ring: gold when they have a new quest for you (!),
  green when you have something to report (?).
- **Curses have to see you.** One that hasn't noticed you keeps to itself until you step
  into its view (in front of it, within its sight and not behind a wall) or come close
  enough to be heard. A red **!** over its head means it has spotted you. Hitting it, or
  starting a boss fight, wakes it at once.
- **Hints when you're stuck:** if the quest you follow hasn't moved for two minutes of
  play, whoever gave it says what is needed and where; after four minutes they offer the
  map, after seven to take you there. Every active quest in the log has a **Hint** button.
- **Reruns:** **Quests → Reruns** replays any chapter or side request you have finished,
  as often as you like. The quests start and report by themselves, the curses rise to
  your level, and rewards grow up to the fifth run, which masters the line for bonus EXP
  and Special Grade Seals. Abandon a run and the line is put back as it was.
- **Towns and travel:** Shoko sells potions, Maki runs the armory and Mei Mei trades
  materials. Travel from the **Map** tab by tapping an area, or walk into the cyan
  travel gate in each area. The map marks every area's travel point, its enterable
  buildings and where your tracked quest leads; **This Area** shows the current map
  with doors, gates, NPCs and the objective.
- **Saves:** three slots with autosave. Older saves are upgraded automatically, and
  **Copy Save Code** / **Transfer Save** move a save between installs or phones.
- **Cheats tab:** god mode, infinite cursed energy, one-hit kills, no cooldowns, extra
  speed, double EXP, all areas unlocked, plus one-tap level-ups, gear, items and quest
  completion. Toggles are saved per slot.

### Conversations and cutscenes

- **Visual-novel conversations.** The player stands on the left in large character art
  and whoever they are talking to on the right, both drawn from their 3D models. The
  speaker is lit and moves their mouth, and faces show five moods. Name plates carry
  the Japanese names. **AUTO** and **SKIP** work like any dating sim. The name plate and
  the AUTO / SKIP buttons stay in the same spot whoever is talking; the plate's colour
  shows who it is.
- **A voice for everyone.** Each character speaks in a generated voice with their own
  pitch, pace and tone, and curses growl and echo. Pick **Spoken** in System to have
  lines read aloud by your phone's text-to-speech instead. Characters in the world blink
  and move their mouths while they talk.
- **Sukuna speaks as Sukuna**, and Yuta and Toji speak as themselves. When you replay
  the story as one of them, the lines are their own, not a first-year's.
- **Combat voices:** a shout on a technique, a grunt on a combo's last hit, a cry when a
  heavy blow lands, all in each character's own voice. Human bosses shout on their big
  moves.
- **Domain Expansion cut-ins** for you and for bosses: a close-up on the hand sign,
  領域展開, then the domain's name in Japanese and English.
- **Boss entrances**, **chapter clears** (第三章 完) and **chapter titles**.
- **Staged story moments** with title shots and a moving camera: Sukuna's awakening,
  the Shibuya Incident, the Prison Realm, the Culling Game, Gojo's return, the Shinjuku
  Showdown and more. A boss's last words play where it falls, and credits roll at the
  end of the main story.

### Daily exorcisms

From Chapter 2, **Akari Nitta** stands by the front gate of Jujutsu High with the day's
list: three bosses out of ten you have already met in the story. The list refreshes at
midnight on your phone, and each can be beaten once a day. You fight in the Curtain
Arena at your own level. Each boss drops its own materials (Grade 1 Cores, fragments,
potions, Hei crests, Cursed Ash) and Special Grade Seals. There is also a 30% chance of its
**signature piece**, one of eight unique accessories found nowhere else. Twelve seals buy
any signature piece outright.

### Your own pictures, sounds and 3D models

**Settings → Your own files** on the title screen lets you choose files on your phone for your
own copy (in a game, **System → Save & Return to Title** first):

- a picture for any of 35 characters (portrait and dialogue art)
- **a 3D model for any of 34 characters**: GLB, glTF (with its textures, or the `.zip` a
  model site gives you), VRM or FBX. It replaces the character everywhere: as your
  sorcerer, as an NPC, as a boss, and in portraits and dialogue art.
- 32 sound effects, from Domain Expansion and Black Flash to punches, footsteps and menu taps
- songs for five kinds of place: the title screen, Jujutsu High, missions, boss fights and
  domains

A model doesn't need animations of its own: the game's built-in body plays every move
unseen and its pose is copied onto the model's skeleton each frame, so every attack,
skill and fall works. Mixamo, VRM/VRoid, Unity, Blender, MMD, Daz, Character Creator and
3ds Max rigs are recognised by name, and other rigs by the shape of their skeleton. If the
model brings idle, walk and run clips (pick a Mixamo character together with its Idle,
Walking and Running files), those play while it stands or moves. Models without a
skeleton are shown as statues. The menu tells you what it found, such as "GLB · Mixamo rig
· 17/17 joints moved by the game · its own idle, walk, run".

**Where to get them** (download on your phone, or copy from a computer):

- **Sketchfab**: search for a rigged or animated character with *Downloadable* on, then
  download **glTF** (a `.zip`) or **GLB** and pick that file. Check each model's licence.
- **Mixamo** (a free Adobe account): pick or upload a character and download it as
  **FBX** with skin. Download **Idle**, **Walking** and **Running** as FBX *without skin*
  and with *In Place* ticked, then pick all four files together.
- **VRoid Hub / VRoid Studio**: **VRM** anime characters, where the author allows downloads.
- **CGTrader** and similar stores: rigged characters in FBX or GLB.
- **Freesound**, **Pixabay** and **Kenney**: sound effects and music for the sound and song
  slots (MP3, OGG or WAV).

A phone handles models up to about 100k triangles well; big textures are shrunk for you.
Everything is kept on the phone, never shared, and can be reset to the built-in look at
any time. Only use files you have the right to use.

### The open world

The **Tokyo Outskirts** start at the east gate of Jujutsu High: about seven story areas'
worth of cedar forest, a farming village with rice paddies, a river, a mountain lake and
shrine, the abandoned Tamagawa Hospital and a special grade tree in the middle. Roads
lead out on foot to Jujutsu High, Kawasaki and Shibuya. The curses get stronger the
further you wander (Lv 6 by the school, up to Lv 90 by the tree).

- **Landmarks:** walk into a named place for the first time to record it and earn EXP.
- **Sealed caches:** twenty are hidden off the roads, each opened once per save, with
  gear, fragments and sometimes a Grade 1 Core.
- **Wandering special grades:** the Smallpox Deity, the Rainbow Dragon and
  Kuchisake-onna match your level, come back a few minutes after they fall and drop boss
  loot each time.
- **Sakurajima Colony**, from the Culling Game, is a second open region: a volcanic
  island with a harbour town, ash fields, a lava gorge and a crater.

Only what is near you runs: curses far away sleep, distant groups empty out and refill
as you approach, and scenery off screen is not drawn.

### Enterable buildings

Sugisawa High, the Jujutsu High dorm, Eishu's admin block, the Kawasaki cinema,
Shibuya Station and the Zen'in clan's cursed spirit storehouse each have a lit doorway. Inside, the floor plan is generated on every
visit: a random network of halls and rooms with a few loops, themed furniture
(classrooms, cells, screening rooms, platforms, tatami bedrooms, storehouse crates) and cutaway walls on
the camera side. The story beat for each building sits in the room farthest from the
door. Some rooms hide sealed caches with yen and gear, and the minimap starts dark and
fills in as you explore.

### The story

Nine chapters, with 35 main quests and 28 side quests across seventeen areas and six
interiors. The main line follows the manga from the first finger to the Shinjuku
Showdown, then revisits its past inside Tengen's barrier:

1. **Sugisawa Third High.** Yuji's grandfather's last words, the Occult Research Club
   seniors who broke the seal, and the finger Yuji swallows.
2. **Eishu Juvenile Detention Center.** A rescue in the rain, the Finger Bearer,
   Sukuna's binding vow, and Tadashi Okazaki's name tag for his mother.
3. **Kawasaki.** Nanami, Screen 3 of the cinema, Junpei and Mahito, and movie training
   with Yaga's cursed dolls while Yuji is "dead".
4. **Kyoto Goodwill Event and Death Painting.** Todo asks what your type is, then Hanami
   invades. After that, students start dying after crossing **Yasohachi Bridge**, and the
   Death Painting brothers Kechizu and Eso are on the riverbank.
5. **Shibuya Incident.** Veil anchors, the Prison Realm on B5F guarded by Choso (who
   wants revenge for his brothers), then Dagon, Jogo and the King of Curses.
6. **Perfect Preparation.** The higher-ups send Yuta Okkotsu to carry out an execution
   in the ruins of Shibuya. Then Maki goes home to the **Zen'in Clan Estate**: Mai's
   last gift in the cursed spirit storehouse, the Hei corps and Naoya. Side stories:
   Mahoraga, and a Soul Resonance rematch with Mahito that ends with Kenjaku.
7. **The Culling Game.** Inside **Tokyo Colony No. 1** you meet Hakari, stand trial
   before Higuruma and fight Kashimo. In the **Sendai Colony** you join Yuta against
   Kurourushi's swarm, Ryu Ishigori's Granite Blast and Takako Uro. On **Sakurajima**,
   Maki and Noritoshi Kamo face what is left of Naoya: a cursed spirit.
8. **Shinjuku Showdown.** Gojo returns from the Prison Realm and goes to face Sukuna
   alone. What follows is Uraume, Kenjaku and, finally, Sukuna in his four-armed
   Heian form.
9. **Memories in the Barrier** (after the ending). Tengen calls you down to the Tombs
   of the Star to lay old memories to rest: Toji Fushiguro in 2006 (*Hidden Inventory*),
   Suguru Geto's Night Parade of a Hundred Demons in 2017, and a last lesson Gojo left
   behind for his students.

Gojo is absent while he is sealed, and Megumi while Sukuna holds his body. Old saves
pick up where they left off: a save already in Shibuya counts the new Death Painting
chapter as done.

### Bosses and domains

28 bosses, each with its own move set, telegraphs, HP phases and summons. A boss fight
is **one on one**: when it starts, the area's other curses scatter and stand back, and
none respawn until it ends. Only a boss that summons can bring in help. Every boss has
**three stages**, marked on its health bar. It starts at full strength, and at **half
health** (Phase 2) and **20%** (Final Phase) it roars, hits harder, attacks more often and
moves faster. Mahito,
Dagon, Jogo, Sukuna, Kenjaku, Naoya's cursed spirit and Gojo expand their **domains**: everyone inside takes sure-hit
damage. Survive it, or cast your ultimate inside it to start a **domain clash** and break
it. A boss expanding its domain also charges your gauge. While any domain is up, a meter
shows its name and counts down from 100% in 5% steps. Every domain keeps moving: inside
Malevolent Shrine the slashes never stop, Unlimited Void streams information, and Coffin of
the Iron Mountain erupts.

Some of the later bosses play by their own rules:

- **Naoya** draws his whole 24-frame path before he moves. Step off the lines.
- **Higuruma**'s Deadly Sentencing puts you on trial. Clash before the verdict, or your
  techniques are confiscated and his gavel becomes the Executioner's Sword.
- **Uro** folds the sky around herself, and projectiles slide off it.
- **Uraume**'s Frost Calm slows everything it touches.
- **Sukuna's true form** turns Mahoraga's wheel, adapting to whatever you use most, and
  telegraphs a World-Cutting Slash across the whole arena.
- **Toji Fushiguro** has no cursed energy: domains barely touch him, he vanishes and
  reappears behind you, and the Inverted Spear of Heaven strips your buffs.
- **Naoya's cursed spirit** runs its paths at the speed of sound, and inside Time Cell
  Moon Palace anyone who stands still freezes.
- **Gojo** turns on Infinity: only a Black Flash or a domain gets through. Then Hollow
  Purple and Unlimited Void.

### Records, achievements and Boss Rush

The **Records** tab (録) keeps what belongs to the phone rather than to one save:

- **Boss Rush:** up to six bosses you have already beaten, back to back in the Curtain
  Arena at your level, against the clock. You keep 40% of your health between fights, and
  falling ends the run.
- **31 achievements**, from your first exorcism to clearing Boss Rush on Hard.
- **Best times** for every boss, with the difficulty and sorcerer you won with.
- A **bestiary** of every curse you have exorcised, and how many times.

### Difficulty, controllers and tablets

- **Difficulty:** Easy (curses hit 40% softer, 25% less health), Normal, or Hard (45%
  harder, 35% more health, 25% more experience and yen). Change it any time in the System
  tab or Settings on the title screen.
- **Game controllers** (Bluetooth or USB) work on Android and in the web app. See
  [Controls](#controls).
- **Vibration** on hits, criticals, Black Flashes, domains, boss stages and defeat, on the
  phone and on controllers that rumble.
- **Control size:** Auto makes the buttons, HUD and joystick bigger on tablets. Small,
  Normal, Large and Huge are there too.
- **Text size** (Normal, Large, Larger) for dialogue, menus, the tracker and messages, and
  **Reduce flashing**, which softens screen flashes and the light from effects.
- **Hand:** Left-handed puts the joystick on the right and the attack and skill buttons on
  the left.
- **Attack warnings:** High contrast draws every warning on the ground in bright yellow with a
  dark outline, easier to see with colour blindness or on bright floors.
- **Error log** (System tab): if something goes wrong, the game keeps the error on the phone.
  It is never sent anywhere; **Copy** or **Save as file** passes it on with a bug report.

### Moving to a new phone

**Transfer Save** on the title screen copies a slot as a save code, which also carries the
phone's unlocked sorcerers and records. **Save backup file** writes everything (all three
slots, unlocks, records and settings) to one file: into Downloads on Android 10 and later, or
through the share sheet on older Android, iPhone and iPad. **Restore from file** brings it all
back on the new phone.

### 日本語

Everything can be read in Japanese: menus, HUD, quests, items, techniques, every line of
dialogue and the cutscenes, about 2,900 strings. Pick **日本語** under **Language** in
Settings or the System tab. A phone set to Japanese starts in Japanese, and spoken voices
use a Japanese text-to-speech voice where the phone has one.

### Look and sound

- Characters with realistic anime proportions (since 2.7.9), about seven heads tall.
  Jujutsu High uniforms are long coats with a stand-up collar, gold buttons and a hood (Yuji's
  red hood wraps his collar). The skirts of coats, robes and kimonos swing with each leg.
- Low-poly, faceted models: every surface is lit as flat planes on a 4-band cel ramp,
  while faces stay smooth. Ink outlines (finer on faces), rim light, glowing cursed energy
  and bloom.
- Characters carry their trademarks: Gojo's blindfold, Nanami's goggles and
  leopard-print tie, Maki's glasses and polearm, Inumaki's zipped collar, Todo's scar,
  Choso's blood stripe, Yuta's white uniform and katana, Higuruma's gavel, Kashimo's staff,
  and Sukuna's four arms and second face in his true form.
- Each character has their own build (height, leg length, shoulder width; women have a
  waist and wider hips) and eye shape (round, sharp, narrow or tired, with matching brows).
  Hair is built from layered locks, long hair falls and spiky hair stands, and every style
  catches a band of light across the crown.
- Japanese back streets dressed with a low-poly street kit
  ([PSX Japanese Town Kit Free](https://heyheythere.itch.io/psx-japanese-town-kit-free) by
  heyheythere, CC BY 4.0): striped utility poles strung with wires, drinks vending
  machines, red post boxes, curve mirrors, can bins and concrete block walls with gateposts.
- Pixel-art hit sparks, critical hits, ground slams, a skull of cursed energy as a curse
  is exorcised and a collapse into the void when a boss falls
  ([PVFX Foundry](https://nerijs.itch.io/pvfx-foundry) by nerijs, CC0), over the game's own
  particles, slashes and lightning.
- Day and night lighting, dynamic lights and weather: rain, sakura, falling leaves, ash,
  embers, fireflies and snow.
- Trees, roofs and walls fade out when they would hide your character.
- Sound for every action, timed to the animation: footsteps land on each foot plant and
  change with the ground, swings sound on the wind-up and hits on the contact frame, for
  players, curses, shikigami and bosses alike. Blows, blades, footsteps, coins, doors and
  menu taps use recorded takes from Kenney's CC0 packs layered with the game's
  synthesised sounds. Cursed spirits growl, roar and screech with recorded creature
  sounds, and critical hits, slams, blocks and shockwaves have heavier recorded impacts
  (CC0 packs by [ognomo](https://ognomo.itch.io) and
  [SquigglyFish](https://squigglyfish.itch.io)). Cursed techniques are synthesised. **Sound effects** in Settings
  on the title screen, or under **System → Audio** in a game, picks **Recorded** or
  **Synthesised**. Sounds fade with distance.
- A music theme for each area and for bosses, layered over ambience such as rain,
  crickets, city noise and wind.

## Controls

**Touch:** a floating joystick on the left, and action buttons on the right for
attack, five skills, ultimate, dodge, two potions and talk. Menus are at the top right;
the Cheats tab is in the main menu. Walk into a lit doorway to enter or leave a building.

**Keyboard** (in a browser, or on a phone with a keyboard):

| Key | Action |
|---|---|
| <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> / arrows | Move |
| <kbd>J</kbd> / <kbd>Space</kbd> | Attack (combo) |
| <kbd>1</kbd>–<kbd>5</kbd> | Skills |
| <kbd>R</kbd> | Ultimate |
| <kbd>Shift</kbd> | Dodge |
| <kbd>Q</kbd> / <kbd>E</kbd> | HP / CE potion |
| <kbd>F</kbd> / <kbd>Enter</kbd> | Talk, advance dialogue |
| <kbd>1</kbd>–<kbd>9</kbd> in dialogue | Pick a choice |
| <kbd>A</kbd> / <kbd>Esc</kbd> in dialogue | Auto / skip |
| <kbd>I</kbd> <kbd>K</kbd> <kbd>L</kbd> <kbd>M</kbd> <kbd>C</kbd> | Bag, skills, quests, map, status |
| <kbd>Esc</kbd> | Close menu / open the system menu |

**Game controller** (standard layout, Bluetooth or USB):

| Button | Action |
|---|---|
| Left stick / d-pad | Move |
| A | Attack · continue in dialogue and menus |
| B | Dodge · close |
| X, Y, LB, RB, LT | Skills 1–5 |
| RT | Ultimate |
| Start / Back | System menu / map |
| Click a stick | HP / CE potion |

On Android, **Back** (or the back gesture) closes menus and opens the System menu. Press
it twice quickly to quit.

## Building from source

You need Node.js 22 to build the game, and JDK 17 plus the Android SDK
(compileSdk 35) for the APK.

```bash
git clone https://github.com/TamanegiNinja25/JJK-Mobile-Game.git
cd JJK-Mobile-Game/web
npm ci
npm run typecheck
npm run build             # bundles the game into android/app/src/main/assets/www/

cd ../android
./gradlew assembleDebug   # APK lands in app/build/outputs/apk/debug/
```

The built bundle is committed, so Android Studio can open `android/` and run the app
without Node.

To work on the game in a desktop browser, run `npm run serve` in `web/` and open
<http://localhost:8080>. It rebuilds on save, with source maps.

The build writes two copies: `android/app/src/main/assets/www/` for the APK, and
`web/dist/` for the web app, which adds the AAC sounds, icons, manifest and offline
service worker.

**Tests:** `npm run test:e2e` in `web/` plays the built game in headless Chromium (the
`playwright` dev dependency; run `npx playwright install chromium` once): start-up, saves
and their backups, every sorcerer's techniques, boss fights and stages, all 24 maps,
sounds, the web app offline, controllers, difficulty, tablet sizing, text size and reduced
flashing, left-handed controls, high-contrast warnings, the error log, Boss Rush, the Japanese
text (and that every character is named the same way throughout), FBX and GLB models, real
phone and tablet screens with touch (layout with either hand, joystick, buttons, vibration,
Back, a slowed CPU), and screenshot comparisons: 31 pictures of sorcerers and curses checked
against the reference pictures in `web/tests/baselines/visual/`. After a deliberate change to
how models look, `UPDATE_BASELINES=1 node tests/run.mjs visual` redraws them.
`node tests/run.mjs smoke bosses` runs only those suites, `--list` names them,
`CLASSES=yuji,gojo` limits the sorcerers and `DEVICES="Pixel 7 landscape"` the phones. A
failing suite saves a screenshot in `web/tests/`. What only a real phone can show is listed in
[docs/DEVICE-CHECKLIST.md](docs/DEVICE-CHECKLIST.md).

**CI:** [`.github/workflows/build-apk.yml`](.github/workflows/build-apk.yml)
type-checks, bundles and builds debug and release APKs on every push and pull request,
and runs the tests in five parallel jobs that cover all 16 sorcerers and five phones and tablets; a release is only
published if they pass.
To ship a version, publish a release on GitHub (or run **Build APK** by hand from the
Actions tab with a tag such as `v1.3.0`); the workflow builds the APK and attaches it
to that release. Pushing a `v*` tag does the same. Each release also pushes `web/dist/` to the
`gh-pages` branch, which GitHub Pages serves as the iPhone and iPad web app (Settings →
Pages → Deploy from a branch → `gh-pages`, once).

**Signing:** Android only installs an APK as an update when it carries the same
signature as the installed one, so every build is signed with one permanent key kept
in two repository secrets: `CC_KEYSTORE_B64` (the keystore, base64-encoded) and
`CC_KEYSTORE_PASSWORD`. Release builds refuse to publish without them. Ordinary builds
without the secrets still work but fall back to a throwaway debug key. Locally, point
`CC_KEYSTORE` and `CC_KEYSTORE_PASSWORD` at the keystore to sign the same way.

## How it works

The game is a TypeScript and [three.js](https://threejs.org) app, bundled by esbuild
into one script. A small Java app shows it in a full-screen `WebView`. On iPhone and iPad the same files run as a home-screen web
app: a manifest and Apple's web-app tags make it full screen, and a service worker
(written by the build with every file of the version) keeps it all on the device so it
starts offline. Sound clips come as Ogg for Android and AAC for Safari. It serves the
files from the APK's assets over a virtual `https://appassets.androidplatform.net`
origin, so WebGL, Web Audio and `localStorage` saves behave as in a normal browser,
offline. There are no third-party Android dependencies. A small bridge lets the game use
the phone's text-to-speech engine for spoken dialogue, and the host opens the phone's file
picker when you choose your own pictures or sounds.

**Procedural art**
- Characters and curses are built from primitives by `RigBuilder`. Each becomes one
  rigid-skinned mesh with a shared skeleton, animated by a procedural animator with
  attack, cast and reaction poses for each move.
- People share one parametric body (`src/render/models/humanoid.ts`). A coat's skirt is a
  panel on each thigh plus one behind the hips, so it opens with a stride or a kick. Hair
  (`hair.ts`) is a scalp cap cut along a hairline, with tapered, curved locks rooted in
  overlapping rows; falling hair hangs under its own weight.
- Materials use a 4-band toon ramp and per-vertex glow, with inverted-hull outlines
  and a shared rim light. Parts are built with few segments and lit with per-face
  normals for the low-poly look; a copy of the smooth normal drives the outline hull so
  ink lines stay unbroken. A dither shader hides scenery standing between the camera
  and your character.
- Interiors come from `src/world/interiors.ts`: a seeded spanning tree over a grid of
  rooms, extra links for loops, breadth-first distance to pick the story room, then
  walls, doors, furniture, lights and spawners per cell.
- Buildings and props are merged or instanced meshes. Terrain blends four canvas
  textures with a painted splat map. Skill icons, item icons and portraits are drawn
  at runtime.
- Dialogue art is rendered from the same models: a three-quarter bust with an inked
  silhouette, in five moods, each with the mouth shut and open. Faces have eye, brow and
  mouth bones for expressions, blinking and talking.
- Cutscenes (`src/world/Director.ts`) take the camera, freeze play and script shots,
  title cards and letterboxing; story conversations can be staged with a moving camera.

**Your own models** (`src/render/models/imported.ts`): a picked file is parsed with
three.js's GLTF and FBX loaders (zips are opened with fflate, and a glTF's separate files
are found by name). Its materials become toon materials, its textures are shrunk to
1024 px, and it is turned upright, faced forward and sized to the character. Bones are
matched to the game's 17 joints by VRM's own humanoid table, by name, or by the shape of
the skeleton. Each frame the hidden procedural body animates and every matched bone takes
`(joint now × joint at rest⁻¹) × alignment × bone at rest` in character space, where the
alignment turns the file's rest pose (usually a T-pose) into the game's arms-down one.
Hand and head sockets carry weapons and effects. A file's own idle, walk and run clips
play through an `AnimationMixer` and blend into the copied pose for everything else.

**Audio:** sound effects are synthesized with Web Audio (noise bursts, FM
and a Karplus-Strong koto), and physical and menu sounds can play recorded takes instead
(`src/audio/Samples.ts`: Kenney's CC0 clips as small Ogg Opus files, loudness-matched to
the synthesised versions through a high-passed loudness measure). Each area's music is a step sequencer that composes
phrases on the fly, layered over ambience loops and a convolution reverb. Voices are
syllables of a buzzing source through two vowel formants, per character, timed to the
text as it types.

**Performance:** there are three quality tiers that set resolution, shadows and bloom,
and the game drops a tier automatically when the frame rate stays low. A fixed pool
of four point lights avoids shader recompiles, and particles are pooled on the GPU.
Compiled shaders are kept for the whole session, and every effect shader is
pre-compiled while an area loads, so no slash, bolt or domain compiles mid-fight.
Enemy and shikigami models reuse their built geometry on respawn, and icons are
painted once in idle time before menus need them.

## Project layout

```
web/                    the game (TypeScript + three.js)
  src/core/             input (touch, keyboard, controllers), difficulty, vibration, the Japanese text, your own pictures and sounds (IndexedDB), the update check
  src/render/           renderer, toon shaders, rigs, models (and your own imported ones), effects, weather, textures
  src/audio/            synthesized and recorded SFX, music sequencer, ambience, character voices
  src/rpg/              stats, classes, skills (and the unlockable sorcerers'), items, enemies, unlocks, daily exorcisms, reruns, quest hints, records and Boss Rush, player state
  src/world/            maps (story areas, open regions, interiors, the daily arena), map builder, collision, world simulation, cutscenes
  src/entities/         player, enemies, bosses (machinery, stage moves and three files of boss scripts), summons, projectiles, NPCs
  src/ui/               HUD, menus (and the Records tab), visual-novel dialogue, dialogue art, themed confirmations, icons, portraits
  src/data/             quests (in three parts), dialogue, and the lines the unlockable sorcerers speak in their own voice
  static/               index.html, the UI stylesheet, the web app's manifest and icons, and the shipped assets:
                        sfx/ (CC0 sound clips, Ogg and AAC), models/town/ (street kit, CC BY 4.0),
                        fx/ (CC0 sprite-sheet effects), each with its CREDITS.txt, and lang/ja/ (the Japanese text)
  tests/                end-to-end tests (run.mjs, helpers.mjs, suites/)
  tools/                dev tools that list the strings to translate
android/                WebView host app (Java), text-to-speech bridge, opening the release page
docs/                   icon and screenshots for this README
.github/workflows/      APK build and release, and the web app's deploy to GitHub Pages
```

## License

The game's source code is released into the public domain under the
[Unlicense](LICENSE). The bundled assets keep their own licences:
- `web/static/sfx`: recorded sound effects by [Kenney](https://kenney.nl) (Impact Sounds,
  RPG Audio, Interface Sounds), by ognomo (Retro Horror and Lo-Fi Lo-Fantasy SFX packs)
  and by SquigglyFish (Hit & Impact sampler), all CC0. See `web/static/sfx/CREDITS.txt`.
- `web/static/models/town`: *PSX Japanese Town Kit Free* by heyheythere -
  https://heyheythere.itch.io/psx-japanese-town-kit-free - CC BY 4.0. See its
  `CREDITS.txt` and `LICENSE.txt`.
- `web/static/fx`: effects from *PVFX Foundry* by nerijs
  (https://nerijs.itch.io/pvfx-foundry), CC0. Jujutsu Kaisen, its characters and its story belong to Gege
Akutami, Shueisha and MAPPA. That license covers only the original code in this
repository, not the franchise.
