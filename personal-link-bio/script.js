/*
  ============================================================
  EASY EDIT CONFIG SECTION
  Change this object to customize your profile quickly.
  ============================================================
*/
const CONFIG = {
  username: "Nox",
  bio: "Is this truly the end? Check for the hidden Meaning in things.",
  avatar: "assets/avatar.png",
  background: "assets/background.gif",
  music: "assets/music.mp3",
  discordTag: ".autolykos",
  miniBioText: "Lude inter mortuos",
  // You can use emojis, written stuff like "</!" or files in the assets folder for example.
  roles: [
    { name: "Owner", icon: "👑"},
    { name: "Developer", icon: "</>" },
    { name: "Rich", icon: "💸" },
    { name: "Programmer", icon: "{}" }
  ],
  
  // Optional features
  enableMusic: true,
  autoplayMusic: true,
  musicVolume: 0.4,
  enableCursorGlow: true,
  enableParticles: true,
  enableVisitorCounter: true,
  particleCount: 58,
  secretConsoleKeybind: "Ctrl+Shift+K",

  links: [
    { name: "Discord", url: "https://discord.com/users/1370102571846467705", icon: "discord" },
    { name: "GitHub", url: "https://github.com/Noxlie", icon: "github" },
    { name: "Important Website", url: "https://noskid.today/", icon: "website" }
  ]
};

const ICONS = {
  discord: "assets/icons/discord.svg",
  github: "assets/icons/github.svg",
  twitter: "assets/icons/twitter.svg",
  youtube: "assets/icons/youtube.svg",
  website: "assets/icons/website.svg"
};

const DEFAULT_AVATAR =
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='400' height='400' viewBox='0 0 400 400'>
      <defs>
        <linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
          <stop stop-color='#63c8ff' offset='0'/>
          <stop stop-color='#67f5d6' offset='1'/>
        </linearGradient>
      </defs>
      <rect width='400' height='400' fill='url(#g)'/>
      <circle cx='200' cy='158' r='74' fill='rgba(255,255,255,0.78)'/>
      <rect x='92' y='254' width='216' height='122' rx='58' fill='rgba(255,255,255,0.78)'/>
    </svg>`
  );

const state = {
  audioReady: false,
  audioPlaying: false,
  entered: false,
  visualizerTimer: null
};

const dom = {};
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function cacheDom() {
  dom.displayName = document.getElementById("displayName");
  dom.bioText = document.getElementById("bioText");
  dom.avatarImage = document.getElementById("avatarImage");
  dom.roleBadges = document.getElementById("roleBadges");
  dom.linksList = document.getElementById("linksList");
  dom.musicRow = document.getElementById("musicRow");
  dom.musicViz = document.getElementById("musicViz");
  dom.musicToggle = document.getElementById("musicToggle");
  dom.musicState = document.getElementById("musicState");
  dom.volumeSlider = document.getElementById("volumeSlider");
  dom.volumeValue = document.getElementById("volumeValue");
  dom.bgMusic = document.getElementById("bgMusic");
  dom.cursorGlow = document.getElementById("cursorGlow");
  dom.particles = document.getElementById("particles");
  dom.copyDiscordBtn = document.getElementById("copyDiscordBtn");
  dom.visitCounter = document.getElementById("visitCounter");
  dom.backgroundMedia = document.getElementById("backgroundMedia");
  dom.enterButton = document.getElementById("enterButton");
  dom.miniBioBox = document.getElementById("miniBioBox");
  if (dom.musicState) dom.musicState.setAttribute("aria-live", "polite");
}

function typeText(target, text, speed = 60) {
  return new Promise((resolve) => {
    if (!target) {
      resolve();
      return;
    }

    clearInterval(target._typingInterval);
    target.classList.add("type-target");
    target.classList.remove("done");

    if (prefersReducedMotion) {
      target.textContent = text;
      target.classList.add("done");
      resolve();
      return;
    }

    target.textContent = "";
    let index = 0;
    target._typingInterval = setInterval(() => {
      index += 1;
      target.textContent = text.slice(0, index);
      if (index >= text.length) {
        clearInterval(target._typingInterval);
        target.classList.add("done");
        resolve();
      }
    }, speed);
  });
}

function setStaticText(target, text) {
  if (!target) return;
  clearInterval(target._typingInterval);
  target.classList.remove("type-target", "done");
  target.textContent = text;
}

function setupProfile() {
  const fullName = CONFIG.username || "Your Name";
  dom.displayName.dataset.fullName = fullName;
  dom.displayName.textContent = "";
  dom.bioText.textContent = CONFIG.bio || "Your short bio";

  dom.avatarImage.src = CONFIG.avatar || DEFAULT_AVATAR;
  dom.avatarImage.onerror = () => {
    dom.avatarImage.src = DEFAULT_AVATAR;
  };
}

function setupRoleBadges() {
  dom.roleBadges.innerHTML = "";
  if (!Array.isArray(CONFIG.roles) || CONFIG.roles.length === 0) return;

  CONFIG.roles.forEach((role) => {
    const badge = document.createElement("span");
    badge.className = "role-badge";
    badge.title = role.name || "Role";

    if (
      role.icon &&
      (role.icon.endsWith(".png") ||
       role.icon.endsWith(".jpg") ||
       role.icon.endsWith(".jpeg") ||
       role.icon.endsWith(".gif") ||
       role.icon.endsWith(".webp"))
    ) {
      const img = document.createElement("img");
      img.src = role.icon;
      img.alt = role.name;
      img.style.width = "18px";
      img.style.height = "18px";
      img.style.objectFit = "contain";

      badge.appendChild(img);
    } else {
      badge.textContent = role.icon || "#";
    }

    dom.roleBadges.appendChild(badge);
  });
}

function setupBackground() {
  if (CONFIG.background) {
    dom.backgroundMedia.style.setProperty("--bg-image", `url('${CONFIG.background}')`);
    document.documentElement.style.setProperty("--bg-image", `url('${CONFIG.background}')`);
  }
}

function createLinkElement(link) {
  const li = document.createElement("li");
  const a = document.createElement("a");
  a.className = "social-link";
  a.href = link.url;
  a.target = "_blank";
  a.rel = "noopener noreferrer";

  const icon = document.createElement("img");
  icon.className = "link-icon";
  icon.src = link.icon && ICONS[link.icon] ? ICONS[link.icon] : ICONS.website;
  icon.alt = `${link.name} icon`;

  const title = document.createElement("span");
  title.className = "link-title";
  title.textContent = link.name;

  const arrow = document.createElement("span");
  arrow.className = "link-arrow";
  arrow.textContent = "->";

  a.append(icon, title, arrow);
  li.appendChild(a);
  return li;
}

function setupLinks() {
  dom.linksList.innerHTML = "";

  if (!Array.isArray(CONFIG.links) || CONFIG.links.length === 0) {
    const fallback = document.createElement("li");
    fallback.textContent = "Add links in script.js CONFIG.links";
    dom.linksList.appendChild(fallback);
    return;
  }

  CONFIG.links.forEach((link) => {
    if (!link?.name || !link?.url) return;
    dom.linksList.appendChild(createLinkElement(link));
  });
}

function setupMusic() {
  if (!CONFIG.enableMusic || !CONFIG.music) {
    if (dom.musicRow) dom.musicRow.hidden = true;
    dom.musicToggle.hidden = true;
    setMusicVisualizer(false);
    return;
  }

  if (dom.musicRow) dom.musicRow.hidden = false;
  const configVolume = Number(CONFIG.musicVolume);
  const initialVolume = Number.isFinite(configVolume) ? Math.min(1, Math.max(0, configVolume)) : 0.4;
  dom.bgMusic.src = CONFIG.music;
  dom.bgMusic.volume = initialVolume;
  dom.bgMusic.preload = "auto";
  dom.musicToggle.hidden = false;
  setStaticText(dom.musicState, "Music Ready");
  setMusicVisualizer(false);

  if (dom.volumeSlider) {
    const initialPercent = Math.round(initialVolume * 100);
    dom.volumeSlider.value = String(initialPercent);
    if (dom.volumeValue) dom.volumeValue.textContent = `${initialPercent}%`;
    dom.volumeSlider.addEventListener("input", () => {
      const nextPercent = Math.min(100, Math.max(0, Number(dom.volumeSlider.value) || 0));
      const nextVolume = nextPercent / 100;
      dom.bgMusic.volume = nextVolume;
      if (dom.volumeValue) dom.volumeValue.textContent = `${nextPercent}%`;
    });
  }

  dom.musicToggle.addEventListener("click", async () => {
    if (!state.audioPlaying) {
      await startMusic({ typed: true });
      return;
    }
    dom.bgMusic.muted = true;
    dom.bgMusic.pause();
    state.audioPlaying = false;
    setMusicVisualizer(false);
    await typeText(dom.musicState, "Muted", 40);
  });
}

function randomizeVisualizerBars() {
  if (!dom.musicViz) return;
  const bars = dom.musicViz.querySelectorAll("span");
  if (!bars.length) return;

  const now = Date.now();
  bars.forEach((bar, index) => {
    // Mix deterministic wave + randomness so it feels alive, not purely chaotic.
    const wave = Math.abs(Math.sin(now / 220 + index * 0.75));
    const randomBoost = Math.random() * 0.7;
    const intensity = Math.min(1, wave * 0.55 + randomBoost * 0.65);
    const px = 4 + Math.round(intensity * 12);
    bar.style.height = `${px}px`;
    bar.style.opacity = `${0.4 + intensity * 0.6}`;
  });
}

function resetVisualizerBars() {
  if (!dom.musicViz) return;
  const bars = dom.musicViz.querySelectorAll("span");
  bars.forEach((bar) => {
    bar.style.height = "5px";
    bar.style.opacity = "0.55";
  });
}

function setMusicVisualizer(active) {
  if (!dom.musicRow) return;
  dom.musicRow.classList.toggle("playing", Boolean(active));

  if (!active) {
    if (state.visualizerTimer) {
      clearInterval(state.visualizerTimer);
      state.visualizerTimer = null;
    }
    resetVisualizerBars();
    return;
  }

  if (prefersReducedMotion) {
    resetVisualizerBars();
    return;
  }

  if (state.visualizerTimer) return;
  randomizeVisualizerBars();
  state.visualizerTimer = setInterval(randomizeVisualizerBars, 130);
}

async function startMusic({ typed = false } = {}) {
  if (!CONFIG.enableMusic || !CONFIG.music) return;

  try {
    dom.bgMusic.muted = false;
    await dom.bgMusic.play();
    state.audioReady = true;
    state.audioPlaying = true;
    setMusicVisualizer(true);
    if (typed) {
      await typeText(dom.musicState, "Now Playing", 42);
      return;
    }
    setStaticText(dom.musicState, "Now Playing");
  } catch {
    state.audioReady = false;
    state.audioPlaying = false;
    setMusicVisualizer(false);
    if (typed) {
      await typeText(dom.musicState, "Audio Blocked", 42);
      return;
    }
    setStaticText(dom.musicState, "Audio Blocked");
  }
}

function setupCursorGlow() {
  if (!CONFIG.enableCursorGlow || prefersReducedMotion) {
    dom.cursorGlow.style.display = "none";
    return;
  }

  window.addEventListener("pointermove", (event) => {
    dom.cursorGlow.style.opacity = "1";
    dom.cursorGlow.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
  });

  window.addEventListener("pointerleave", () => {
    dom.cursorGlow.style.opacity = "0";
  });
}

function setupParticles() {
  if (!CONFIG.enableParticles || prefersReducedMotion) {
    dom.particles.style.display = "none";
    return;
  }

  dom.particles.innerHTML = "";
  const amount = Math.max(20, Number(CONFIG.particleCount) || 58);
  for (let i = 0; i < amount; i += 1) {
    const p = document.createElement("span");
    const size = Math.random() * 4.8 + 1.8;
    p.className = "particle";
    p.style.width = `${size}px`;
    p.style.height = `${size}px`;
    p.style.left = `${Math.random() * 100}%`;
    p.style.bottom = `${-10 - Math.random() * 40}px`;
    p.style.animationDuration = `${6 + Math.random() * 12}s`;
    p.style.animationDelay = `${Math.random() * 10}s`;
    p.style.opacity = `${0.35 + Math.random() * 0.6}`;
    dom.particles.appendChild(p);
  }
}

function setupDiscordCopy() {
  if (!CONFIG.discordTag) {
    dom.copyDiscordBtn.hidden = true;
    return;
  }

  dom.copyDiscordBtn.hidden = false;
  dom.copyDiscordBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(CONFIG.discordTag);
      dom.copyDiscordBtn.textContent = "Discord copied";
    } catch {
      dom.copyDiscordBtn.textContent = "Copy failed";
    }

    setTimeout(() => {
      dom.copyDiscordBtn.textContent = "Copy Discord";
    }, 1400);
  });
}

function setupVisitorCounter() {
  if (!CONFIG.enableVisitorCounter) {
    dom.visitCounter.hidden = true;
    return;
  }

  const key = `bio_visits_${location.hostname || "local"}`;
  const nextCount = (Number(localStorage.getItem(key)) || 0) + 1;
  localStorage.setItem(key, String(nextCount));

  dom.visitCounter.textContent = `Visits on this browser: ${nextCount}`;
  dom.visitCounter.hidden = false;
}

function setupMiniBioBox() {
  if (!dom.miniBioBox) return;
  dom.miniBioBox.textContent = CONFIG.miniBioText || "Add miniBioText in script.js CONFIG.";
}

function setupEnterGate() {
  if (!dom.enterButton) return;

  const enterSite = async () => {
    if (state.entered) return;
    state.entered = true;
    document.body.classList.add("entered");
    requestAnimationFrame(() => document.body.classList.add("loaded"));

    const username = dom.displayName.dataset.fullName || "Your Name";
    void typeText(dom.displayName, username, 95);

    if (CONFIG.enableMusic && CONFIG.autoplayMusic) {
      void startMusic({ typed: true });
    }
  };

  dom.enterButton.addEventListener("click", enterSite, { once: true });
}

function normalizeToken(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "");
}

function matchesKeybind(event, combo) {
  const fallback = "ctrl+shift+k";
  const parts = String(combo || fallback)
    .toLowerCase()
    .split("+")
    .map((part) => part.trim())
    .filter(Boolean);

  const key =
    parts.find((part) => !["ctrl", "control", "shift", "alt", "meta", "cmd", "command"].includes(part)) ||
    "k";

  const needCtrl = parts.includes("ctrl") || parts.includes("control");
  const needShift = parts.includes("shift");
  const needAlt = parts.includes("alt");
  const needMeta = parts.includes("meta") || parts.includes("cmd") || parts.includes("command");

  return (
    event.key.toLowerCase() === key &&
    event.ctrlKey === needCtrl &&
    event.shiftKey === needShift &&
    event.altKey === needAlt &&
    event.metaKey === needMeta
  );
}

function setupSecretConsole() {
  // Hidden command console. Open with Ctrl+Shift+K.
  const wrapper = document.createElement("section");
  wrapper.className = "secret-console";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.innerHTML = `
    <div class="secret-console-header">
      <span>Hidden Console (${CONFIG.secretConsoleKeybind})</span>
      <button type="button" class="secret-console-close" aria-label="Close console">Close</button>
    </div>
    <div class="secret-console-output" id="secretConsoleOutput"></div>
    <label class="secret-console-input-wrap">
      <span class="secret-console-prompt">$</span>
      <input class="secret-console-input" id="secretConsoleInput" type="text" autocomplete="off" spellcheck="false" aria-label="Console command input" />
    </label>
  `;
  document.body.appendChild(wrapper);

  const output = wrapper.querySelector("#secretConsoleOutput");
  const input = wrapper.querySelector("#secretConsoleInput");
  const closeBtn = wrapper.querySelector(".secret-console-close");

  const print = (text, type = "") => {
    const line = document.createElement("p");
    line.className = `secret-console-line${type ? ` ${type}` : ""}`;
    line.textContent = text;
    output.appendChild(line);
    output.scrollTop = output.scrollHeight;
  };

  const setOpen = (next) => {
    wrapper.classList.toggle("open", next);
    wrapper.setAttribute("aria-hidden", String(!next));
    if (next) {
      input.focus();
      input.select();
    }
  };

  const openLinkByTarget = (targetRaw) => {
    const target = normalizeToken(targetRaw);
    if (!target) return false;

    const found = CONFIG.links.find((link) => normalizeToken(link.name) === target);
    if (!found) return false;
    window.open(found.url, "_blank", "noopener,noreferrer");
    print(`Opening ${found.name} -> ${found.url}`, "ok");
    return true;
  };

  const THEMES = {
    default: {
      "--bg-base-1": "#09111f",
      "--bg-base-2": "#0d1d2f",
      "--accent": "#67f5d6",
      "--accent-2": "#63c8ff"
    },
    ocean: {
      "--bg-base-1": "#071a2f",
      "--bg-base-2": "#0a2e47",
      "--accent": "#4fffe1",
      "--accent-2": "#54a4ff"
    },
    ember: {
      "--bg-base-1": "#1b0d0a",
      "--bg-base-2": "#37120d",
      "--accent": "#ffb269",
      "--accent-2": "#ff6b4a"
    },
    matrix: {
      "--bg-base-1": "#05110a",
      "--bg-base-2": "#082119",
      "--accent": "#72ff99",
      "--accent-2": "#48e680"
    }
  };

  let activeTheme = "default";

  const applyTheme = (themeName) => {
    const key = normalizeToken(themeName);
    if (!THEMES[key]) return false;
    Object.entries(THEMES[key]).forEach(([cssVar, value]) => {
      document.documentElement.style.setProperty(cssVar, value);
    });
    activeTheme = key;
    return true;
  };

  const printBanner = () => {
    print(" _   _              ", "ok");
    print("| \\ | | ___  _ __   ", "ok");
    print("|  \\| |/ _ \\| '_ \\  ", "ok");
    print("| |\\  | (_) | |_) | ", "ok");
    print("|_| \\_|\\___/| .__/  ", "ok");
    print("            |_|     ", "ok");
  };

  const printHelp = () => {
    print("Commands:", "ok");
    print("help  - show this command list");
    print("links - list all link shortcuts");
    print("open <name> / go <name> - open a link by name");
    print("open all / random - open all links or one random link");
    print("music [on|off|toggle] - music controls");
    print("theme [name|list] - switch color theme");
    print("particles <number> - set particle count (0-220)");
    print("time - show local time");
    print("echo <text> - print custom text");
    print("copy discord - copy discord tag");
    print("banner - print secret banner");
    print("whoami - show profile name");
    print("bio - show current bio + mini bio");
    print("clear - clear console");
    print("exit - close console");
    print("Tip: type link names directly (discord, github, youtube...).", "warn");
  };

  const runCommand = async (raw) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    print(`$ ${trimmed}`);

    const [cmdRaw, ...args] = trimmed.split(/\s+/);
    const cmd = normalizeToken(cmdRaw);
    const argText = args.join(" ");
    const argToken = normalizeToken(argText);

    if (openLinkByTarget(cmdRaw)) return;

    if (cmd === "help") {
      printHelp();
      return;
    }

    if (cmd === "links") {
      CONFIG.links.forEach((link) => {
        print(`${link.name} (${normalizeToken(link.name)}) -> ${link.url}`);
      });
      return;
    }

    if (cmd === "random") {
      if (!CONFIG.links.length) {
        print("No links configured.", "warn");
        return;
      }
      const pick = CONFIG.links[Math.floor(Math.random() * CONFIG.links.length)];
      openLinkByTarget(pick.name);
      return;
    }

    if (cmd === "open" || cmd === "go") {
      const target = argText;
      if (!target) {
        print("Usage: open <name>", "warn");
        return;
      }
      if (argToken === "all") {
        if (!CONFIG.links.length) {
          print("No links configured.", "warn");
          return;
        }
        CONFIG.links.forEach((link) => {
          window.open(link.url, "_blank", "noopener,noreferrer");
        });
        print(`Opening ${CONFIG.links.length} links...`, "ok");
        return;
      }
      if (argToken === "random") {
        if (!CONFIG.links.length) {
          print("No links configured.", "warn");
          return;
        }
        const pick = CONFIG.links[Math.floor(Math.random() * CONFIG.links.length)];
        openLinkByTarget(pick.name);
        return;
      }
      if (!openLinkByTarget(target)) {
        print(`No link found for "${target}". Try: links`, "error");
      }
      return;
    }

    if (cmd === "theme") {
      if (!argToken) {
        print(`Active theme: ${activeTheme}`);
        return;
      }
      if (argToken === "list") {
        print(`Themes: ${Object.keys(THEMES).join(", ")}`);
        return;
      }
      if (!applyTheme(argToken)) {
        print(`Unknown theme "${argText}". Try: theme list`, "error");
        return;
      }
      print(`Theme switched to ${argToken}`, "ok");
      return;
    }

    if (cmd === "music") {
      if (!CONFIG.enableMusic || !CONFIG.music) {
        print("Music is disabled in config.", "warn");
        return;
      }

      const mode = normalizeToken(args[0] || "");
      if (!mode) {
        print(`Music status: ${state.audioPlaying ? "playing" : "stopped"}`);
        return;
      }

      if (mode === "on" || mode === "play") {
        await startMusic({ typed: false });
        print(state.audioPlaying ? "Music playing." : "Music blocked by browser.", state.audioPlaying ? "ok" : "warn");
        return;
      }
      if (mode === "off" || mode === "stop") {
        dom.bgMusic.pause();
        dom.bgMusic.muted = true;
        state.audioPlaying = false;
        setMusicVisualizer(false);
        setStaticText(dom.musicState, "Muted");
        print("Music muted/stopped.", "ok");
        return;
      }
      if (mode === "toggle") {
        if (state.audioPlaying) {
          dom.bgMusic.pause();
          dom.bgMusic.muted = true;
          state.audioPlaying = false;
          setMusicVisualizer(false);
          setStaticText(dom.musicState, "Muted");
          print("Music muted/stopped.", "ok");
          return;
        }
        await startMusic({ typed: false });
        print(state.audioPlaying ? "Music playing." : "Music blocked by browser.", state.audioPlaying ? "ok" : "warn");
        return;
      }

      print('Usage: music [on|off|toggle]', "warn");
      return;
    }

    if (cmd === "particles" || cmd === "particle") {
      if (!args.length) {
        print(`Particle count: ${CONFIG.enableParticles ? CONFIG.particleCount : 0}`);
        return;
      }
      const next = Number.parseInt(args[0], 10);
      if (Number.isNaN(next) || next < 0 || next > 220) {
        print("Usage: particles <0-220>", "warn");
        return;
      }
      CONFIG.enableParticles = next > 0;
      CONFIG.particleCount = next;
      setupParticles();
      print(`Particle count updated: ${next}`, "ok");
      return;
    }

    if (cmd === "time" || cmd === "date") {
      print(`Local time: ${new Date().toLocaleString()}`);
      return;
    }

    if (cmd === "echo") {
      print(argText || "");
      return;
    }

    if (cmd === "copy" && normalizeToken(args[0] || "") === "discord") {
      if (!CONFIG.discordTag) {
        print("No Discord tag configured.", "warn");
        return;
      }
      try {
        await navigator.clipboard.writeText(CONFIG.discordTag);
        print(`Copied Discord tag: ${CONFIG.discordTag}`, "ok");
      } catch {
        print("Clipboard copy failed.", "error");
      }
      return;
    }

    if (cmd === "banner") {
      printBanner();
      return;
    }

    if (cmd === "whoami") {
      print(`Username: ${CONFIG.username || "Unknown"}`);
      return;
    }

    if (cmd === "bio") {
      print(`Bio: ${CONFIG.bio || "-"}`);
      print(`Mini bio: ${CONFIG.miniBioText || "-"}`);
      return;
    }

    if (cmd === "clear") {
      output.innerHTML = "";
      return;
    }

    if (cmd === "exit" || cmd === "close") {
      setOpen(false);
      return;
    }

    print(`Unknown command: ${cmdRaw}. Type "help".`, "error");
  };

  print("Console ready. Type help.");

  input.addEventListener("keydown", (event) => {
    if (event.key !== "Enter") return;
    const value = input.value;
    input.value = "";
    void runCommand(value);
  });

  closeBtn.addEventListener("click", () => setOpen(false));

  document.addEventListener("keydown", (event) => {
    if (matchesKeybind(event, CONFIG.secretConsoleKeybind)) {
      event.preventDefault();
      const opening = !wrapper.classList.contains("open");
      setOpen(opening);
      return;
    }
    if (event.key === "Escape" && wrapper.classList.contains("open")) {
      setOpen(false);
    }
  });
}

function boot() {
  cacheDom();
  setupProfile();
  setupRoleBadges();
  setupBackground();
  setupLinks();
  setupMusic();
  setupCursorGlow();
  setupParticles();
  setupDiscordCopy();
  setupVisitorCounter();
  setupMiniBioBox();
  setupEnterGate();
  setupSecretConsole();
}

document.addEventListener("DOMContentLoaded", boot);
