// Every project on the site. To add one, append an object to `featured` (big
// row with media) or `more` (compact card). `**double asterisks**` highlight.

export type Tone = "live" | "active" | "wip" | "done";

export type Fx = "radio" | "tiles" | "orbit" | "moon" | "forge" | "scan" | "checks" | "satellite" | "wine" | "fix";

export type Links = {
  live?: string;
  github?: string;
  appStore?: string;
  playStore?: string;
};

export type Media =
  | { type: "wide"; src: string; alt: string }
  | { type: "phones"; srcs: string[]; alt: string }
  | {
      type: "milestones";
      items: { id: string; label: string; state: "done" | "next" | "todo" }[];
      /** Screenshots laid on the desk above the roadmap. */
      shots?: { src: string; alt: string; width: number; height: number }[];
    };

export type Project = {
  slug: string;
  title: string;
  /** Small line above the title: what kind of thing this is. */
  kicker: string;
  status: { label: string; tone: Tone };
  paragraphs: string[];
  tags: string[];
  links: Links;
  /** Colour the dotted backdrop takes while this project is on screen. */
  tint: string;
  /** The little themed animation that plays as the project scrolls by. */
  fx: Fx;
  /** Short facts shown as a row of figures. */
  figures?: { value: string; label: string }[];
  media: Media;
};

export type SmallProject = {
  slug: string;
  title: string;
  kicker: string;
  text: string;
  tags: string[];
  links: Links;
  image: string;
};

export const featured: Project[] = [
  {
    slug: "brucia",
    tint: "#ff6a2b",
    fx: "radio",
    title: "Brucia",
    kicker: "Open source · Security research",
    status: { label: "Active · v0.1.15", tone: "active" },
    paragraphs: [
      "**A €50 board and the phone in your pocket, turned into a full security-research kit.** A LilyGO T-Embed CC1101 handles the radios (Wi-Fi, BLE, Sub-GHz, infrared, NFC) over one USB cable, and the phone you already own brings the compute, the storage, the GPS and the screen. **The phone is the brain, the ESP32 is the antenna.**",
      "**Wi-Fi tests you would not even think of running on a Flipper Zero or on Bruce.** Handshakes and PMKIDs captured by the board get their **WPA/WPA2 dictionary checks** on the phone's CPU. Monitor-mode captures open as **PCAPs** with packet and protocol detail, and a lab **HTTP/HTTPS inspection proxy** runs on the phone with a proper interface.",
      "**GPS wardriving, with the GPS you already carry.** The phone tags every access point with its position, removes duplicates, names the vendor and draws tracks and markers on an offline map, then exports to WiGLE, KML or GPX. On Sub-GHz it plans **De Bruijn** sweeps, the shortest sequence that contains every fixed code, and sends them to the radio in bursts.",
      "A native Kotlin app on top of Bruce-derived firmware, for authorized testing only. Every release ships a web flasher, a wiki and prebuilt firmware for dozens of boards.",
    ],
    figures: [
      { value: "Wi-Fi", label: "tests beyond a Flipper or Bruce" },
      { value: "GPS", label: "wardriving on offline maps" },
      { value: "De Bruijn", label: "sweeps planned on the phone" },
    ],
    tags: ["Kotlin", "Jetpack Compose", "C++ on ESP32", "PlatformIO", "AGPL-3.0"],
    links: { live: "https://1vcian.me/Brucia/", github: "https://github.com/1vcian/Brucia" },
    media: {
      type: "phones",
      srcs: ["/projects/brucia-home.webp", "/projects/brucia-crack.webp", "/projects/brucia-mitm.webp"],
      alt: "Brucia Android app: tool categories, WPA dictionary screen and inspection proxy",
    },
  },
  {
    slug: "parolix",
    tint: "#f4d58d",
    fx: "tiles",
    title: "Parolix",
    kicker: "iOS & Android · Word game",
    status: { label: "On the stores", tone: "live" },
    paragraphs: [
      "A **vintage-newspaper word puzzle in 17 languages**: daily riddles, endless runs, 32 living editions (each with its own animated scene, six of them earned only through streak and score milestones) and one world leaderboard with weekly prizes. Under the hood the backend is built to cost next to nothing: cloud saves are **signed with SHA-256** in a 10-slot ring at one read and one write per session, and the leaderboard is **static JSON that CI rebuilds every hour**, so reading it never touches the database.",
      "It also **markets itself**. A GitHub Actions pipeline scripts an episode, plays it in headless Chromium on virtual time (frame-perfect 60 fps on a runner with no GPU), edits it with ffmpeg and schedules it on **YouTube Shorts** at each language's peak hour, rotating eight formats (commented game, guess-it countdown, real-or-fake, anagram, edition showcase, word meaning, endless run, shareable front page). **100+ Shorts published** so far, hands-off.",
    ],
    figures: [
      { value: "17", label: "languages" },
      { value: "100+", label: "auto-published Shorts" },
    ],
    tags: ["React 19", "TypeScript", "Capacitor", "Firebase", "Playwright", "GitHub Actions"],
    links: {
      live: "https://1vcian.me/parolix/",
      appStore: "https://apps.apple.com/app/id6789910035",
      playStore: "https://play.google.com/store/apps/details?id=app.parolix.lucian",
    },
    media: {
      type: "phones",
      srcs: ["/projects/parolix-home.webp", "/projects/parolix-game.webp", "/projects/parolix-upgrades.webp"],
      alt: "Parolix: home screen, a game in progress and the editions catalogue",
    },
  },
  {
    slug: "imcenter",
    tint: "#6f7dff",
    fx: "orbit",
    title: "im.center",
    kicker: "Live product · Link-in-bio, ranked",
    status: { label: "Live", tone: "live" },
    paragraphs: [
      "**A link-in-bio page that is also a game.** Every profile is a fast page for your links at `im.center/handle`, and every profile sits on a public leaderboard where rank is openly bought, not earned. The highest total is the centre: its photo becomes the sun of the home page, each tag has a centre of its own, and a hall of fame remembers them all.",
      "It is engineered to run on **Cloudflare's free tier**: pages are pre-rendered snapshots in R2 behind the edge cache, rebuilt in cost-budgeted chunks that stay under a Worker's 10 ms of CPU. Around that sit **Stripe payments** with automated dispute evidence, cookieless stats, usage alerts over Telegram, and backups with restore drills.",
    ],
    figures: [
      { value: "€2", label: "once, for a page" },
      { value: "10 ms", label: "CPU budget per request" },
    ],
    tags: ["Cloudflare Workers", "Hono", "D1", "R2", "Stripe", "three.js", "TypeScript"],
    links: { live: "https://im.center/" },
    media: { type: "wide", src: "/projects/imcenter.webp", alt: "im.center home page: the current centre orbiting at the middle of the leaderboard" },
  },
  {
    slug: "wolfmafia",
    tint: "#c77dff",
    fx: "moon",
    title: "Wolf & Mafia",
    kicker: "iOS & Android · Party game",
    status: { label: "On the stores", tone: "live" },
    paragraphs: [
      "**The narrator in your pocket** for the party game of wolves, villagers and secret roles (Mafia, Werewolf, Lupus in Tabula), built from scratch: **39 characters**, a guided night step by step that the phone can **read aloud**, and protections, deaths and wins worked out by the app. **100% offline**, in 12 languages.",
      "**Phones talk to each other through sound, with no network.** I designed a compact binary protocol (a hash of the game's identity, idempotent sequence numbers, bit masks, CRC8) that travels on a **near-ultrasonic audio modem** (ggwave): at dawn the narrator's phone updates every player's phone with no internet, Wi-Fi or Bluetooth. A tablet or TV can show the table, and players without the app see their role [in the browser](https://wolfmafia.app/play/).",
      "Underneath, an **event-sourced rules engine**: the game is a replay of the narrator's choices, so every step can be undone, and the rules are checked by playing whole games automatically. The role setups it proposes are balanced the same way. No server at all.",
    ],
    figures: [
      { value: "By sound", label: "phone-to-phone updates, no network" },
      { value: "39", label: "characters" },
      { value: "0", label: "servers needed" },
    ],
    tags: ["iOS", "Android", "Audio modem (ggwave)", "Binary protocol", "Event sourcing", "Offline multiplayer", "Text-to-speech"],
    links: {
      live: "https://wolfmafia.app/",
      appStore: "https://apps.apple.com/us/app/wolf-mafia/id6756895478",
      playStore: "https://play.google.com/store/apps/details?id=app.wolfmafia.lucian",
    },
    media: {
      type: "phones",
      srcs: ["/projects/wolfmafia-home.webp", "/projects/wolfmafia-night.webp", "/projects/wolfmafia-gameover.webp"],
      alt: "Wolf & Mafia: home screen, the Seer's step read aloud at night, and the game over screen",
    },
  },
  {
    slug: "fm",
    tint: "#ffb347",
    fx: "forge",
    title: "Forge Master Calculator & Wiki",
    kicker: "Open source · Community tool",
    status: { label: "Active · ★ 21", tone: "active" },
    paragraphs: [
      "The companion the Forge Master community plans its builds with: simulate every battle, compare setups, look up anything in the game. Built and maintained for the players, who send bug reports, game data and pull requests back.",
      "Nothing in it is a guess, and nothing is typed in by hand. **Every time the game ships a new version, the app updates itself**: the new config files are parsed and every calculator, simulator and wiki page follows, 29 versions so far. Battles run on a **combat engine rebuilt from the game's compiled code**: timings, collisions, skills, projectiles and damage formulas. Searches run in web workers, and screenshots are read on-device with Tesseract and an ONNX model.",
    ],
    figures: [
      { value: "29", label: "game versions followed automatically" },
      { value: "1 engine", label: "for quests, dungeons and PvP" },
      { value: "16 forks", label: "from the community" },
    ],
    tags: ["React", "TypeScript", "Vite", "Web Workers", "ONNX", "Reverse engineering"],
    links: { live: "https://1vcian.me/fm", github: "https://github.com/1vcian/fm" },
    media: { type: "wide", src: "/projects/fm.webp", alt: "Forge Master Calculator: preset builds ranked in an arena tournament" },
  },
  {
    slug: "cardscanner",
    tint: "#6fb6ff",
    fx: "scan",
    title: "Card Scanner",
    kicker: "Open source · Computer vision",
    status: { label: "Done · ★ 66", tone: "done" },
    paragraphs: [
      "**The idea: the model only finds the cards, it never learns them.** An OBB detection model locates each card's shape in the image, and a **perceptual hash** matches the crop against the card database. A new set only needs its pictures in the database: **no retraining**. It all runs client-side, in **under 10 MB**.",
      "It became the core scanner of the popular open-source [TCG Pocket Collection Tracker](https://github.com/marcelpanse/tcg-pocket-collection-tracker) (★ 160+), and it kept travelling: developers of other apps have written to tell me they built the same solution into theirs.",
    ],
    figures: [
      { value: "< 10 MB", label: "all in the browser" },
      { value: "0", label: "retraining for new sets" },
    ],
    tags: ["Computer vision", "OBB model", "Client-side AI", "TypeScript"],
    links: {
      live: "https://1vcian.github.io/Pokemon-TCGP-Card-Scanner/",
      github: "https://github.com/1vcian/Pokemon-TCGP-Card-Scanner",
    },
    media: { type: "wide", src: "/projects/cardscanner.webp", alt: "Card Scanner detecting Pokémon cards in a screenshot" },
  },
  {
    slug: "vetro",
    tint: "#63dc9c",
    fx: "checks",
    title: "Vetro",
    kicker: "Source-available · Emulation",
    status: { label: "Work in progress", tone: "wip" },
    paragraphs: [
      "The goal: a **complete ARM64 Android system emulated inside a browser tab**, with an analysis layer that sees everything apps do from the outside. No install, no root, no server.",
      "**It runs Android today.** Open the page in Chrome or Edge and the project's own AOSP 15 build with microG reaches its home screen from a prebuilt snapshot; you can install an APK by dragging it onto the page, and an app opens and reacts to touch. Underneath is an AArch64 CPU emulator in **Rust compiled to WebAssembly**, with a block JIT that emits WASM, checked against QEMU instruction by instruction: Linux 6.18 boots with a log identical to QEMU's and the LTP syscall tests match `qemu-aarch64` in CI.",
      "**And at full speed on your own computer.** Vetro Connect, a small companion app for Windows, macOS and Linux, gives the phone real internet and can run the same Android image with the computer's hardware virtualization (HVF on Apple silicon). The same page on the site then drives it: app catalog, drag-and-drop APK install, a **live file manager** for app data and a **network inspector** that shows every HTTP request with headers, timings and HAR/pcapng export.",
      "Still in progress: Binder and TLS inspection from the outside, a timeline that ties each request to the tap that caused it, and record & replay down to a single instruction.",
    ],
    tags: ["Rust", "WebAssembly", "AArch64", "JIT", "AOSP", "Linux kernel", "QEMU", "Python"],
    links: { live: "https://1vcian.me/Vetro/", github: "https://github.com/1vcian/Vetro" },
    media: {
      type: "milestones",
      items: [
        { id: "M0", label: "Scaffolding and QEMU oracle", state: "done" },
        { id: "M1", label: "AArch64 CPU interpreter", state: "done" },
        { id: "M2", label: "Linux user-mode syscalls", state: "done" },
        { id: "M3", label: "System mode, kernel boot", state: "done" },
        { id: "M4", label: "JIT to WebAssembly", state: "done" },
        { id: "M5", label: "Android boots", state: "done" },
        { id: "M6", label: "Snapshots and APK install", state: "done" },
        { id: "M7", label: "Network analysis and timeline", state: "next" },
        { id: "M8", label: "Binder and privacy", state: "next" },
        { id: "M9", label: "Code tracing and scripting", state: "todo" },
        { id: "M10", label: "Record & replay, 1.0", state: "next" },
      ],
      shots: [
        { src: "/projects/vetro-android.webp", width: 1400, height: 1114, alt: "Vetro on 1vcian.me driving Android with the Mac's hardware virtualization: Minesweeper running, the app catalog beside it" },
        { src: "/projects/vetro-inspector.webp", width: 1400, height: 459, alt: "Vetro's network inspector: an HTTP request from the phone with its response headers and timing waterfall" },
      ],
    },
  },
  {
    slug: "egnss",
    tint: "#58c4ff",
    fx: "fix",
    title: "EGNSS Capacitor",
    kicker: "Open source · Capacitor plugin",
    status: { label: "Done", tone: "done" },
    paragraphs: [
      "**For apps where the position is evidence, not just a blue dot.** A phone's location can be several metres off, and it can be spoofed. This plugin gives a Capacitor app one JavaScript API, identical on Android, iOS and Chromium browsers, that says where you are, **where the fix came from** and **how far you can trust it**.",
      "**From 5 metres to 1 centimetre.** On its own a phone is good to about 5 m under open sky. The plugin builds on EGNSS4ALL, the EU's open-source app for geotagged photos in agriculture: it adds Galileo's **OSNMA** (signals authenticated as really coming from the satellites), **EGNOS** corrections, which bring a receiver to about **1 m**, and EGNSS4ALL's convex-hull averaging to steady the fix. And when that is not enough it reads an **external Bluetooth antenna** instead: with an RTK receiver such as a u-blox ZED-F9P the same API returns fixes at about **1 cm**.",
      "Every fix carries its `source`, an `integrityLevel` and the OSNMA status, so the app never branches on the platform. It comes with a demo app: an OpenLayers map on satellite imagery, antenna pairing, and tap to take a geotagged photo.",
    ],
    figures: [
      { value: "5 m → 1 cm", label: "phone alone vs RTK antenna" },
      { value: "1 API", label: "Android, iOS and web" },
      { value: "4", label: "trust levels on every fix" },
    ],
    tags: ["Capacitor", "GNSS", "Galileo OSNMA", "EGNOS", "Bluetooth LE", "OpenLayers"],
    links: { live: "https://1vcian.me/egnss-capacitor/", github: "https://github.com/1vcian/egnss-capacitor" },
    media: { type: "wide", src: "/projects/egnss.webp", alt: "EGNSS Capacitor demo app: a position fix on a satellite map" },
  },
  {
    slug: "sentinel",
    tint: "#d9b27c",
    fx: "satellite",
    title: "AI Sentinel Image Pipeline",
    kicker: "At work · Satellite imagery",
    status: { label: "Done", tone: "done" },
    paragraphs: [
      "**Fresh satellite imagery every month, instead of every three years.** A pipeline on Google Cloud Vertex AI selects the best Sentinel-2 scenes each month and upscales them from 10 m to **1 m** with a super-resolution model. I found the approach and built the pipeline around it.",
      "The alternative was a 30 cm orthophoto: about **€4M**, renewed once every three years. Over the same three years the pipeline delivers **36 updates for about €18k** (about €500 a month). A 1 m image does not replace 30 cm for fine parcel boundaries, but crops change every season, and a monthly picture shows what is in a field today.",
    ],
    figures: [
      { value: "Monthly", label: "updates, not every three years" },
      { value: "10 m → 1 m", label: "ground resolution" },
      { value: "€18k vs €4M", label: "36 monthly updates vs one orthophoto, over three years" },
    ],
    tags: ["AI super-resolution", "Google Vertex AI", "Sentinel-2", "Python"],
    links: {},
    media: { type: "wide", src: "/projects/sentinel.webp", alt: "Satellite image before and after AI super-resolution" },
  },
  {
    slug: "vinitaly",
    tint: "#f0668a",
    fx: "wine",
    title: "Vinitaly 2026",
    kicker: "At work · Geospatial",
    status: { label: "Live", tone: "live" },
    paragraphs: [
      "A web application made for **Vinitaly 2026**, which I developed independently.",
      "It uses **PMTiles** to visualise an enormous geospatial dataset, rendering every agricultural plot of land across Italy with high performance.",
    ],
    tags: ["Geospatial", "PMTiles", "React"],
    links: {},
    media: { type: "wide", src: "/projects/vinitaly.webp", alt: "Vinitaly 2026 map of Italian agricultural parcels" },
  },
];

export const more: SmallProject[] = [
  {
    slug: "notex",
    title: "Notex",
    kicker: "Progressive web app",
    text: "A zero-dependency PWA Markdown editor. Notes live locally and are shared with no login: the compressed note is encoded straight into the link.",
    tags: ["PWA", "Markdown-it", "Deflate"],
    links: { live: "https://1vcian.me/notex/", github: "https://github.com/1vcian/notex" },
    image: "/projects/notex.webp",
  },
  {
    slug: "eatventure",
    title: "Eatventure Loot Predictor",
    kicker: "Reverse engineering",
    text: "The game's Unity random number generator rebuilt in JavaScript, then searched with optimised DFS: for a game with 10M+ installs, the shortest path to any high-tier item, in fewer than 5 chests instead of about 200.",
    tags: ["RNG", "DFS", "Game tool"],
    links: { live: "https://1vcian.me/ev/", github: "https://github.com/1vcian/eatventure-vercel" },
    image: "/projects/eatventure.webp",
  },
  {
    slug: "amazon-bot",
    title: "Amazon Prismatic Bot",
    kicker: "Telegram automation",
    text: "A Node.js bot that watches Amazon listings for Pokémon TCG Prismatic Evolutions and alerts subscribers the moment something is listed, repriced or back in stock.",
    tags: ["Node.js", "Telegram API", "Jina AI Reader"],
    links: { github: "https://github.com/1vcian/Amazon-Prismatic-Bot" },
    image: "/projects/amazon_bot.webp",
  },
  {
    slug: "common-cast",
    title: "Common Cast",
    kicker: "Web app",
    text: "Finds the actors two movies or shows have in common, for every time a face looks familiar and you can't place it.",
    tags: ["React", "API"],
    links: { live: "https://1vcian.github.io/Common-Cast/", github: "https://github.com/1vcian/Common-Cast" },
    image: "/projects/cast.webp",
  },
  {
    slug: "openlayers",
    title: "OpenLayers Webapps",
    kicker: "At work · GIS",
    text: "Full-stack applications that manage feature layers and attributes, with massive batch processing of geographic data.",
    tags: ["GeoServer", "Angular", "SQL", "GeoPandas", "LLM", "SAM"],
    links: {},
    image: "/projects/geo.webp",
  },
  {
    slug: "univercity",
    title: "UniverCity",
    kicker: "Google Workshop winner",
    text: "A note-sharing platform for university students with intelligent ranking and automatic mashups of the best notes. Presented at Google's offices in Tel Aviv.",
    tags: ["Flutter", "Node.js", "AWS"],
    links: { github: "https://github.com/davidedc97/UniverCity" },
    image: "/projects/univercity.webp",
  },
  {
    slug: "smarthouse",
    title: "Smart House",
    kicker: "Embedded",
    text: "Home automation on an Arduino MEGA2560: 8 PWM outputs, 8 ADC inputs, a custom shell and SSH access from a phone.",
    tags: ["Arduino", "C", "PWM", "SSH"],
    links: { github: "https://github.com/LNPacio/ProgettoOS" },
    image: "/projects/smarthouse.webp",
  },
  {
    slug: "hackappatoi",
    title: "Hackappatoi",
    kicker: "CTF team",
    text: "Sapienza's ethical hacking team, which I co-founded. Reverse engineering, web exploitation and forensics in international CTFs, with write-ups of the best solves.",
    tags: ["CTF", "Reverse engineering", "Web", "Forensics"],
    links: { live: "https://hackappatoi.github.io/" },
    image: "/projects/hackappatoi.webp",
  },
];
