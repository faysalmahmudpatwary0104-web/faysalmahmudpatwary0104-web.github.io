// Phones and tablets get a lighter version of the page: same look, far less work for the device.
const lite = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
document.documentElement.classList.toggle("lite", lite);

// Clients shown in the "My Clients" section. Put each logo in assets/images/clients/ and add one line here.
// fit "cover": the artwork fills the tile (logos with their own background). fit "contain": logo sits on a white tile.
// "bg" sets the tile colour behind a "contain" logo. "link" is optional. The section stays hidden while this list is empty.
const CLIENTS = [
  { name: "AeroPark", image: "assets/images/clients/aeropark.webp", fit: "contain" },
  { name: "Everzane Kitchen and Home", image: "assets/images/clients/everzane.webp", fit: "contain" },
  { name: "Digitafy", image: "assets/images/clients/digitafy.webp", fit: "cover" },
  { name: "AI Master Bangladesh", image: "assets/images/clients/ai-master-bangladesh.webp", fit: "cover" },
  { name: "", image: "assets/images/clients/client-portrait.webp", fit: "cover" },
  { name: "The Shine Club", image: "assets/images/clients/the-shine-club.webp", fit: "cover" },
  { name: "RihlaEdu", image: "assets/images/clients/rihla-edu.webp", fit: "cover" },
  { name: "TZ-USA", image: "assets/images/clients/tz-usa.webp", fit: "contain" },
  { name: "Viveren", image: "assets/images/clients/viveren.webp", fit: "cover" },
  { name: "InCredible AI", image: "assets/images/clients/incredible-ai.webp", fit: "cover" },
  { name: "1971 Co.", image: "assets/images/clients/1971-co.webp", fit: "contain" },
  { name: "Hikmah Studio", image: "assets/images/clients/hikmah-studio.webp", fit: "cover" },
  { name: "Ekdom Natural", image: "assets/images/clients/ekdom-natural.webp", fit: "cover" },
  { name: "", image: "assets/images/clients/importer-wholesaler.webp", fit: "contain" },
  { name: "Rifa International", image: "assets/images/clients/rifa-international.webp", fit: "contain", bg: "#2d9cff" },
  { name: "", image: "assets/images/clients/rl.webp", fit: "contain" },
  { name: "", image: "assets/images/clients/u-logo.webp", fit: "cover" },
  { name: "Smile Dental Care", image: "assets/images/clients/smile-dental-care.webp", fit: "cover" },
  { name: "English Healer", image: "assets/images/clients/english-healer.webp", fit: "cover" },
  { name: "Rahimanagar Device Sunnate Khatna Center", image: "assets/images/clients/rahimanagar-khatna-center.webp", fit: "contain" },
  { name: "Yolo Swimming", image: "assets/images/clients/yoloswimming.webp", fit: "contain", bg: "#000000" },
  { name: "Rahimanagar Dental Care", image: "assets/images/clients/rahimanagar-dental-care.webp", fit: "contain" },
];

const clientsSection = document.querySelector(".clients-section");
const clientsGrid = document.querySelector(".clients-grid");

if (clientsSection && clientsGrid && CLIENTS.length) {
  const makeLogo = (client, copy) => {
    const card = document.createElement(client.link ? "a" : "div");
    card.className = "client-logo" + (client.fit === "cover" ? " is-cover" : "");
    if (client.link) {
      card.href = client.link;
      card.target = "_blank";
      card.rel = "noopener noreferrer";
    }
    const logo = document.createElement("img");
    logo.loading = "lazy";
    logo.decoding = "async";
    logo.src = client.image;
    logo.alt = copy ? "" : client.name ? client.name + " logo" : "Client";
    if (client.name) card.title = client.name;
    if (client.bg) card.style.background = client.bg;
    if (copy) { card.setAttribute("aria-hidden", "true"); card.tabIndex = -1; }
    card.appendChild(logo);
    return card;
  };

  // Two rows that glide in opposite directions. Each row holds its logos four times over,
  // so sliding by half its width loops without a visible jump.
  const half = Math.ceil(CLIENTS.length / 2);
  [CLIENTS.slice(0, half), CLIENTS.slice(half)].forEach((rowClients, rowIndex) => {
    if (!rowClients.length) return;
    const row = document.createElement("div");
    row.className = "clients-row" + (rowIndex ? " is-reverse" : "");
    const track = document.createElement("div");
    track.className = "clients-track";
    for (let n = 0; n < 4; n += 1) rowClients.forEach((client) => track.appendChild(makeLogo(client, n > 0)));
    track.style.setProperty("--clients-time", rowClients.length * 7 + "s");
    row.appendChild(track);
    clientsGrid.appendChild(row);
  });

  clientsSection.hidden = false;

  // When the section scrolls into view: its parts rise in one after another and the numbers count up.
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!calm && "IntersectionObserver" in window) {
    clientsSection.classList.add("will-reveal");
    const counters = clientsSection.querySelectorAll("[data-count]");
    counters.forEach((el) => { el.textContent = "0"; });
    const seen = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      seen.disconnect();
      clientsSection.classList.add("is-revealed");
      counters.forEach((el) => {
        const target = Number(el.dataset.count);
        const began = performance.now();
        const tick = (now) => {
          const p = Math.min(1, (now - began) / 1600);
          el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.25 });
    seen.observe(clientsSection);
  }
}

const marquee = document.querySelector(".proof-marquee");
const track = document.querySelector(".proof-track");
const firstGroup = document.querySelector(".proof-group");

let marqueeOffset = 0;
let marqueeDistance = 0;
let marqueeDuration = 0;

function fillMarqueeTrack() {
  if (!marquee || !track || !firstGroup) return;

  const baseHTML = firstGroup.innerHTML;
  track.innerHTML = "";

  const targetWidth = marquee.getBoundingClientRect().width * 3;
  do {
    const group = document.createElement("div");
    group.className = "proof-group";
    if (track.children.length > 0) {
      group.setAttribute("aria-hidden", "true");
    }
    group.innerHTML = baseHTML;
    track.appendChild(group);
  } while (track.getBoundingClientRect().width < targetWidth + firstGroup.getBoundingClientRect().width);

  marqueeDistance = track.querySelector(".proof-group").getBoundingClientRect().width;
  marqueeDuration = marqueeDistance / 48;
  track.style.setProperty("--marquee-distance", `${marqueeDistance}px`);
  track.style.setProperty("--marquee-duration", `${marqueeDuration}s`);
  track.style.animation = "none";
  track.offsetHeight;
  track.style.animation = "marquee-left var(--marquee-duration) linear infinite";
}

function resetMarquee() {
  marqueeOffset = 0;
  fillMarqueeTrack();
}

resetMarquee();

if (document.fonts) {
  document.fonts.ready.then(resetMarquee);
}

// Phones fire "resize" every time the address bar slides in or out while scrolling.
// Only a change of width needs the rows rebuilt.
function onWidthChange(callback) {
  let width = window.innerWidth;
  window.addEventListener("resize", () => {
    if (window.innerWidth === width) return;
    width = window.innerWidth;
    callback();
  });
}

onWidthChange(resetMarquee);

const portfolioTabs = document.querySelectorAll(".portfolio-tab");
const portfolioMarquee = document.querySelector(".portfolio-marquee");
const portfolioGrid = document.querySelector(".portfolio-grid");
const projectCards = document.querySelectorAll(".portfolio-grid > .project-card");
const baseProjectCards = Array.from(projectCards).map((card) => card.cloneNode(true));

// Most portfolio videos are vertical (9:16). List the horizontal (16:9) ones here by YouTube id.
const WIDE_VIDEOS = ["hc0Rug2RKVk"];
const portfolioGridTwo = portfolioGrid ? portfolioGrid.cloneNode(false) : null;
if (portfolioGridTwo) {
  portfolioGridTwo.classList.add("is-second");
  portfolioGrid.after(portfolioGridTwo);
}

// A card starts as a picture. Phones: the YouTube player loads in the card that is tapped.
// Computers: the players of the open tab load behind the pictures (see loadPlayers).
function makeLiteCard(card, frame) {
  const id = frame.dataset.src.match(/embed\/([^?]+)/)[1];
  const poster = document.createElement("button");
  poster.type = "button";
  poster.className = "card-poster";
  poster.setAttribute("aria-label", "Play video: " + frame.title);
  const img = document.createElement("img");
  img.alt = "";
  img.loading = "lazy";
  img.decoding = "async";
  // YouTube answers with a tiny grey picture when one does not exist; a fresh upload only has frame0
  const pictures = [`vi_webp/${id}/maxresdefault.webp`, `vi/${id}/hqdefault.jpg`, `vi/${id}/frame0.jpg`];
  const nextPicture = () => {
    if (pictures.length) img.src = "https://i.ytimg.com/" + pictures.shift();
  };
  img.onerror = nextPicture;
  img.onload = () => { if (img.naturalWidth <= 120) nextPicture(); };
  nextPicture();
  const badge = document.createElement("span");
  badge.className = "about-play";
  poster.append(img, badge);
  frame.remove();
  card.appendChild(poster);
  if (!lite) {
    poster.tabIndex = -1;
    card.loadPlayer = () => {
      if (frame.isConnected) return;
      card.started = performance.now();
      frame.loading = "eager";
      frame.addEventListener("load", () => {
        card.classList.add("is-ready");
        if (card.classList.contains("is-active")) askToPlay(card, frame);
      });
      frame.src = frame.dataset.src;
      card.appendChild(frame);
    };
    return;
  }
  poster.addEventListener("click", () => {
    stopLiteCards();
    frame.src = frame.dataset.src + "&autoplay=1";
    card.appendChild(frame);
    portfolioMarquee.classList.add("is-paused");
  });
}

// Gets the videos of the open tab ready behind their pictures, once the page itself has loaded.
// YouTube builds its players one after another, so asking for all at once makes every one of them late:
// a few at a time, the cards in view first, the ones at the side before they slide in. A loaded player
// still has to fetch its video, so each one plays for a moment, silent and hidden, and stops again.
let pageLoaded = false;
let playersTimer = 0;
function loadPlayers() {
  clearInterval(playersTimer);
  if (lite || !pageLoaded) return;
  const cards = [...portfolioMarquee.querySelectorAll(".project-card")].filter((card) => card.loadPlayer);
  if (!canHover) return cards.forEach((card) => card.loadPlayer());
  const step = () => {
    const open = cards.filter((card) => card.isConnected && !card.prepared);
    if (!open.length) return clearInterval(playersTimer);
    const now = performance.now();
    let busy = 0;
    open.forEach((card) => {
      if (!card.started) return;
      if (now - card.started > 9000) card.prepared = true; // no answer: leave it
      else {
        busy += 1;
        if (card.classList.contains("is-ready")) prepareOnce(card.querySelector("iframe"));
      }
    });
    // the card under the mouse goes before all others
    if (open.some((card) => card.classList.contains("is-active"))) return;
    const width = window.innerWidth;
    const waiting = [];
    open.forEach((card) => {
      if (card.started) return;
      const box = card.getBoundingClientRect();
      const outside = Math.max(0, -box.right, box.left - width);
      if (outside < 700) waiting.push([outside ? width + outside : Math.abs(box.left + box.width / 2 - width / 2), outside, card]);
    });
    waiting.sort((a, b) => a[0] - b[0]);
    for (const [, outside, card] of waiting) {
      if (busy >= (outside ? 1 : 4)) break;
      busy += 1;
      card.loadPlayer();
    }
  };
  playersTimer = setInterval(step, 150);
  step();
}

function prepareOnce(frame) {
  if (frame.parentElement.classList.contains("is-active")) return;
  listenToPlayer(frame);
  sendToPlayer(frame, "mute");
  sendToPlayer(frame, "playVideo");
}

function listenToPlayer(frame) {
  frame.contentWindow.postMessage(JSON.stringify({ event: "listening" }), "*");
  sendToPlayer(frame, "addEventListener", ["onStateChange"]);
}

// Repeats until the player says that it plays: a player that is still starting ignores the first call.
function askToPlay(card, frame) {
  clearInterval(card.asking);
  card.running = false;
  let tries = 0;
  const ask = () => {
    if (!card.classList.contains("is-active") || card.running || tries > 60) return clearInterval(card.asking);
    if (!frame || !card.classList.contains("is-ready")) return;
    tries += 1;
    listenToPlayer(frame);
    playOnHover(frame);
    if (tries === 15) card.classList.add("is-playing"); // no answer: show the player itself
  };
  card.asking = setInterval(ask, 200);
  ask();
  // a prepared video runs at once, YouTube only reports it some 0.3 s later
  if (card.warm) setTimeout(() => card.classList.contains("is-active") && card.classList.add("is-playing"), 60);
}

// The picture makes way when YouTube says that the video really plays.
if (!lite) window.addEventListener("message", (event) => {
  if (!/youtube\.com$/.test(event.origin)) return;
  let data = null;
  try { data = JSON.parse(event.data); } catch { return; }
  const state = data.event === "onStateChange" ? data.info : data.info && data.info.playerState;
  if (state !== 1) return;
  const frame = [...portfolioMarquee.querySelectorAll("iframe")].find((item) => item.contentWindow === event.source);
  if (!frame || !canHover) return;
  const card = frame.parentElement;
  card.prepared = card.warm = true;
  if (card.classList.contains("is-active")) {
    card.running = true;
    card.classList.add("is-playing");
  } else sendToPlayer(frame, "pauseVideo");
});

function stopLiteCards() {
  portfolioMarquee.querySelectorAll(".card-poster + iframe").forEach((frame) => frame.remove());
}

// Fills one sliding row with enough copies of its cards to loop without a gap.
function fillPortfolioRow(grid, cards) {
  grid.innerHTML = "";
  grid.hidden = !cards.length;
  if (!cards.length) return;

  const buildGroup = () => {
    const group = document.createElement("div");
    group.className = "portfolio-group";
    cards.forEach((card) => {
      const clone = card.cloneNode(true);
      clone.classList.remove("is-hidden");
      const frame = clone.querySelector("iframe");
      const wide = frame && WIDE_VIDEOS.some((id) => frame.dataset.src.includes("/embed/" + id));
      clone.classList.add(wide ? "is-wide" : "is-tall");
      if (frame) {
        frame.removeAttribute("loading");
        makeLiteCard(clone, frame);
      }
      group.appendChild(clone);
    });
    return group;
  };

  const first = buildGroup();
  grid.appendChild(first);
  const gap = parseFloat(window.getComputedStyle(grid).columnGap) || 0;
  const loopDistance = first.getBoundingClientRect().width + gap;
  const copies = Math.min(8, Math.max(2, Math.ceil(window.innerWidth / loopDistance) + 1));
  for (let n = 1; n < copies; n += 1) grid.appendChild(buildGroup());

  grid.style.setProperty("--portfolio-loop-distance", loopDistance + "px");
  grid.style.setProperty("--portfolio-duration", Math.max(loopDistance / 40, 18) + "s");
  grid.style.animation = "none";
  grid.offsetHeight;
  grid.style.animation = "";
}

function renderPortfolio(filter) {
  if (!portfolioGrid || !portfolioMarquee) return;

  const filteredCards = baseProjectCards.filter((card) => card.dataset.category === filter);
  portfolioMarquee.classList.remove("is-paused");

  const emptyNote = document.querySelector(".portfolio-empty");
  if (emptyNote) emptyNote.hidden = filteredCards.length > 0;
  portfolioMarquee.hidden = !filteredCards.length;

  // Two rows once there are enough videos to fill them; the second row slides the other way.
  const split = filteredCards.length >= 4 ? Math.ceil(filteredCards.length / 2) : filteredCards.length;
  fillPortfolioRow(portfolioGrid, filteredCards.slice(0, split));
  fillPortfolioRow(portfolioGridTwo, filteredCards.slice(split));
  loadPlayers();
}

renderPortfolio("talking-head");

portfolioTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const filter = tab.dataset.filter;

    portfolioTabs.forEach((item) => item.classList.toggle("active", item === tab));
    renderPortfolio(filter);
    const strip = tab.parentElement;
    if (strip && strip.scrollWidth > strip.clientWidth) {
      strip.scrollTo({ left: strip.scrollLeft + tab.getBoundingClientRect().left - strip.getBoundingClientRect().left - (strip.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" });
    }
  });
});

if (portfolioMarquee) {
  portfolioMarquee.addEventListener("pointerdown", (event) => {
    if (!lite && event.target.closest(".project-card")) {
      portfolioMarquee.classList.add("is-paused");
    }
  });

  portfolioMarquee.addEventListener("focusin", () => {
    if (!lite) portfolioMarquee.classList.add("is-paused");
  });

  window.addEventListener("load", () => {
    pageLoaded = true;
    loadPlayers();
  });

  // Phones: leaving the section closes the open player and lets the rows slide again.
  if (lite && "IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting || document.fullscreenElement) return;
      stopLiteCards();
      portfolioMarquee.classList.remove("is-paused");
    }).observe(portfolioMarquee);
  }
}

onWidthChange(() => {
  const activeTab = document.querySelector(".portfolio-tab.active");
  if (activeTab) {
    renderPortfolio(activeTab.dataset.filter);
  }
});

/* ===== Polish layer: nav, scroll progress, reveal ===== */
const navbar = document.querySelector(".navbar");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelectorAll(".nav-links > li > a");
const navSections = Array.from(document.querySelectorAll("section[id]"));

const scrollProgress = document.createElement("div");
scrollProgress.className = "scroll-progress";
scrollProgress.setAttribute("aria-hidden", "true");
document.body.prepend(scrollProgress);

function closeMenu() {
  if (!navbar || !navToggle) return;
  navbar.classList.remove("is-open");
  navToggle.setAttribute("aria-expanded", "false");
}

if (navbar && navToggle) {
  navToggle.addEventListener("click", () => {
    const isOpen = navbar.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navbar.querySelectorAll(".nav-links a, .nav-cta").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("click", (event) => {
    if (!navbar.contains(event.target)) closeMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

let scrollTicking = false;

function updateOnScroll() {
  scrollTicking = false;
  const scrollTop = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

  scrollProgress.style.transform = `scaleX(${maxScroll > 0 ? Math.min(scrollTop / maxScroll, 1) : 0})`;
  if (navbar) navbar.classList.toggle("is-scrolled", scrollTop > 24);

  let currentId = "";
  navSections.forEach((section) => {
    if (section.getBoundingClientRect().top <= 160) currentId = section.id;
  });

  navLinks.forEach((link) => {
    const target = link.getAttribute("href");
    link.classList.toggle("active", currentId ? target === `#${currentId}` : target === "#");
  });
}

window.addEventListener(
  "scroll",
  () => {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(updateOnScroll);
  },
  { passive: true }
);
updateOnScroll();

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduceMotion && "IntersectionObserver" in window) {
  const revealTargets = document.querySelectorAll(
    [
      ".video-browser",
      ".section-pill",
      ".portfolio-panel h2",
      ".portfolio-copy",
      ".portfolio-tabs",
      ".services-scale-panel h2",
      ".services-scale-copy",
      ".service-card",
      ".about-image-card",
      ".about-content h2",
      ".about-content p",
      ".process-panel h2",
      ".process-copy",
      ".process-card",
      ".contact-panel h2",
      ".contact-panel p",
      ".contact-actions",
      ".contact-socials",
      ".clients-section h2",
      ".client-card",
    ].join(",")
  );

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const element = entry.target;
        const delay = parseFloat(element.style.getPropertyValue("--reveal-delay")) || 0;

        revealObserver.unobserve(element);
        element.classList.add("is-visible");
        // Drop the helper classes afterwards so each card's own hover transition takes over again.
        setTimeout(() => {
          element.classList.remove("reveal", "is-visible");
          element.style.removeProperty("--reveal-delay");
        }, delay + 800);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  revealTargets.forEach((element) => {
    const siblings = Array.from(element.parentElement.children).filter((child) =>
      child.matches(".service-card, .process-card")
    );
    const index = siblings.indexOf(element);

    if (index > 0) element.style.setProperty("--reveal-delay", `${(index % 3) * 90}ms`);
    element.classList.add("reveal");
    revealObserver.observe(element);
  });
}

// Videos play while the mouse is over them and pause when it leaves.
// Browsers allow sound only after the visitor has clicked or pressed a key on the page,
// so hover playback is muted until then and has sound afterwards.
const soundAllowed = () => Boolean(navigator.userActivation && navigator.userActivation.hasBeenActive);
const canHover = window.matchMedia("(hover: hover)").matches;

const sendToPlayer = (frame, func, args = []) => {
  if (!frame || !frame.contentWindow) return;
  frame.contentWindow.postMessage(JSON.stringify({ event: "command", func, args }), "*");
};

// YouTube turns its own subtitles on for muted playback; switch them off.
const hideSubtitles = (frame) => {
  sendToPlayer(frame, "unloadModule", ["captions"]);
  sendToPlayer(frame, "unloadModule", ["cc"]);
};

// Featured video: the thumbnail stays in place; the player loads over it on hover (desktop)
// or click (touch), and the thumbnail comes back when the mouse leaves.
document.querySelectorAll(".showcase-poster").forEach((poster) => {
  const box = poster.parentElement;
  let frame = null;
  const start = (muted) => {
    if (!frame) {
      frame = document.createElement("iframe");
      frame.className = "showcase-frame";
      frame.src =
        "https://www.youtube.com/embed/" + poster.dataset.videoId +
        "?autoplay=1&enablejsapi=1&rel=0&modestbranding=1&playsinline=1" + (muted ? "&mute=1" : "");
      frame.title = "Faysal Mahmud video editing services";
      frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      frame.referrerPolicy = "strict-origin-when-cross-origin";
      frame.allowFullscreen = true;
      frame.addEventListener("load", () => [600, 1500, 3000].forEach((ms) => setTimeout(() => hideSubtitles(frame), ms)));
      box.appendChild(frame);
    } else {
      sendToPlayer(frame, muted ? "mute" : "unMute");
      sendToPlayer(frame, "playVideo");
    }
    box.classList.add("is-playing");
  };
  poster.addEventListener("click", () => start(false));
  if (canHover) {
    box.addEventListener("mouseenter", () => start(!soundAllowed()));
    box.addEventListener("mouseleave", () => {
      sendToPlayer(frame, "pauseVideo");
      box.classList.remove("is-playing");
    });
  }
});

function playOnHover(frame) {
  if (soundAllowed()) {
    sendToPlayer(frame, "unMute");
    sendToPlayer(frame, "setVolume", [100]);
  } else {
    sendToPlayer(frame, "mute");
  }
  sendToPlayer(frame, "playVideo");
  [300, 1200].forEach((ms) => setTimeout(() => hideSubtitles(frame), ms));
}

// The mouse is not reported while it is inside a player, so a waiting card keeps its invisible picture
// on top (see .is-active in style.css). Entering a card always stops the one before it.
if (canHover) {
  let active = null;
  const setActive = (card) => {
    if (card === active) return;
    if (active) {
      active.classList.remove("is-active", "is-playing");
      sendToPlayer(active.querySelector("iframe"), "pauseVideo");
    }
    active = card;
    if (!card) return;
    card.classList.add("is-active");
    if (card.loadPlayer) card.loadPlayer();
    askToPlay(card, card.querySelector("iframe"));
  };
  document.addEventListener("mouseover", (event) => {
    if (document.fullscreenElement) return;
    setActive(event.target.closest ? event.target.closest(".youtube-card") : null);
  });
  document.documentElement.addEventListener("mouseleave", () => setActive(null));
}

// About: the YouTube intro video loads over the poster image on hover (desktop) or tap (touch).
const aboutCard = document.querySelector(".about-image-card[data-video-id]");
if (aboutCard) {
  let aboutFrame = null;
  const startAbout = (muted) => {
    if (!aboutFrame) {
      aboutFrame = document.createElement("iframe");
      aboutFrame.className = "about-video";
      aboutFrame.src =
        "https://www.youtube.com/embed/" + aboutCard.dataset.videoId +
        "?autoplay=1&enablejsapi=1&rel=0&modestbranding=1&playsinline=1" + (muted ? "&mute=1" : "");
      aboutFrame.title = "Who am I? A short intro video of Faysal Mahmud";
      aboutFrame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      aboutFrame.referrerPolicy = "strict-origin-when-cross-origin";
      aboutFrame.allowFullscreen = true;
      aboutFrame.addEventListener("load", () => [600, 1500, 3000].forEach((ms) => setTimeout(() => hideSubtitles(aboutFrame), ms)));
      aboutCard.appendChild(aboutFrame);
    } else {
      sendToPlayer(aboutFrame, muted ? "mute" : "unMute");
      sendToPlayer(aboutFrame, "playVideo");
    }
    aboutCard.classList.add("is-playing");
  };
  const stopAbout = () => {
    sendToPlayer(aboutFrame, "pauseVideo");
    sendToPlayer(aboutFrame, "seekTo", [0, true]);
    aboutCard.classList.remove("is-playing");
  };
  aboutCard.addEventListener("click", () => startAbout(false));
  if (canHover) {
    aboutCard.addEventListener("mouseenter", () => startAbout(!soundAllowed()));
    aboutCard.addEventListener("mouseleave", stopAbout);
  }
}

// Services: each poster plays its YouTube video in place on hover (desktop) or tap (touch).
document.querySelectorAll(".service-card-media[data-video-id]").forEach((box) => {
  let frame = null;
  const start = (muted) => {
    if (!frame) {
      frame = document.createElement("iframe");
      frame.className = "service-video";
      frame.src =
        "https://www.youtube.com/embed/" + box.dataset.videoId +
        "?autoplay=1&enablejsapi=1&rel=0&modestbranding=1&playsinline=1" + (muted ? "&mute=1" : "");
      const img = box.querySelector("img");
      frame.title = img ? img.alt.replace(/ preview$/, "") + " video" : "Service video";
      frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      frame.referrerPolicy = "strict-origin-when-cross-origin";
      frame.allowFullscreen = true;
      frame.addEventListener("load", () => [600, 1500, 3000].forEach((ms) => setTimeout(() => hideSubtitles(frame), ms)));
      box.appendChild(frame);
    } else {
      sendToPlayer(frame, muted ? "mute" : "unMute");
      sendToPlayer(frame, "playVideo");
    }
    box.classList.add("is-playing");
  };
  box.addEventListener("click", () => start(false));
  if (canHover) {
    box.addEventListener("mouseenter", () => start(!soundAllowed()));
    box.addEventListener("mouseleave", () => {
      sendToPlayer(frame, "pauseVideo");
      sendToPlayer(frame, "seekTo", [0, true]);
      box.classList.remove("is-playing");
    });
  }
});

// Hero video: the frame tilts in 3D toward the mouse.
const tiltBox = document.querySelector(".tilt-3d");
if (tiltBox && canHover && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const zone = tiltBox.closest(".video-showcase");
  let targetX = 0, targetY = 0, curX = 0, curY = 0, ticking = false;
  const step = () => {
    curX += (targetX - curX) * 0.12;
    curY += (targetY - curY) * 0.12;
    tiltBox.style.setProperty("--tilt-x", curX.toFixed(2) + "deg");
    tiltBox.style.setProperty("--tilt-y", curY.toFixed(2) + "deg");
    if (Math.abs(targetX - curX) > 0.02 || Math.abs(targetY - curY) > 0.02) requestAnimationFrame(step);
    else ticking = false;
  };
  const aim = (x, y) => {
    targetX = x; targetY = y;
    if (!ticking) { ticking = true; requestAnimationFrame(step); }
  };
  zone.addEventListener("mousemove", (event) => {
    const r = tiltBox.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (event.clientX - r.left) / r.width)) - 0.5;
    const py = Math.min(1, Math.max(0, (event.clientY - r.top) / r.height)) - 0.5;
    aim(-py * 7, px * 9);
  });
  zone.addEventListener("mouseleave", () => aim(0, 0));
}

// Mouse effects (desktop only): the main buttons lean toward the mouse.
if (canHover && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.querySelectorAll(".nav-cta, .mix-btn, .primary-btn, .secondary-btn").forEach((btn) => {
    btn.classList.add("magnetic");
    btn.addEventListener("mousemove", (event) => {
      const r = btn.getBoundingClientRect();
      const dx = event.clientX - (r.left + r.width / 2);
      const dy = event.clientY - (r.top + r.height / 2);
      btn.classList.add("is-pulled");
      btn.style.transform = "translate(" + (dx * 0.28).toFixed(1) + "px," + (dy * 0.36).toFixed(1) + "px)";
    });
    btn.addEventListener("mouseleave", () => {
      btn.classList.remove("is-pulled");
      btn.style.transform = "";
    });
  });
}

/* ===== Hero: wall of videos, service cursors that light it up, typed intro ===== */
(() => {
  const hero = document.getElementById("mix");
  if (!hero) return;
  const VIDEOS = [
    "U_V0atfRx0c", "1L2FHcH_LHc", "DVQ-1WSbkeU", "KxZzb-7wD0o", "EgPPzcu0wzc", "N-O1jLPbMfk", "Y-JMhch4830",
    "xGZxFgjE52s", "tW2SKXyYe9M", "rOK8QrTnU_0", "OqAD6ss2xcU", "cv_I5rke4mo", "KWyScZdLW-w", "QS2aH_tI_Zc",
    "ofJh11ncKw0", "vPgrJVbglh0", "GfDmt81WV_s", "jeiX-kyA9_M", "bvsx7e0n4Lc", "ePu_o6_JWys"
  ];
  // name, colour, x and y as a share of the hero, then x and y on phones
  const TAGS = [
    ["Talking Head", "#ff5c8a", 0.13, 0.4, 0.06, 0.42],
    ["AI Fashion", "#7cf0c0", 0.8, 0.3, 0.59, 0.35],
    ["2D Cartoon", "#ffd23f", 0.27, 0.56, 0.17, 0.53],
    ["Podcast", "#6fc3ff", 0.69, 0.5, 0.5, 0.49],
    ["Shorts & Reels", "#ff9a5c", 0.4, 0.2, 0.04, 0.3],
    ["Video Ads", "#c9a4ff", 0.88, 0.47, 0.62, 0.43]
  ];
  const INTRO = "Hi, I'm Faysal. I turn raw footage into videos people watch to the end.";
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lit = hero.querySelector(".mix-lit");
  const box = hero.querySelector(".mix-box");

  hero.querySelectorAll(".mix-wall").forEach((wall) => {
    for (let c = 0; c < 8; c += 1) {
      const col = document.createElement("div");
      col.className = "mix-col";
      col.style.animationDuration = `${46 + ((c * 7) % 22)}s`;
      const set = [0, 1, 2, 3, 4].map((i) => VIDEOS[(c * 5 + i + (c >> 2)) % VIDEOS.length]);
      [...set, ...set].forEach((id) => {
        const tile = document.createElement("i");
        tile.dataset.video = id;
        tile.style.backgroundImage = `url(assets/images/work/${wall.classList.contains("mix-dim") ? "dim/" : ""}v${id}.webp)`;
        col.append(tile);
      });
      wall.append(col);
    }
  });

  const player = document.createElement("dialog");
  player.className = "mix-player";
  document.body.append(player);
  player.addEventListener("click", () => player.close());
  player.addEventListener("close", () => { player.innerHTML = ""; });
  // A round lens follows the pointer over the portrait and shows the armored version inside it.
  // Touch screens have no hover, so there the lens drifts by itself and jumps to a touch.
  const man = hero.querySelector(".mix-man");
  const alt = hero.querySelector(".mix-alt");
  const ring = document.createElement("div");
  ring.className = "mix-ring";
  hero.append(ring);
  // Phones: a round window that only slides, with the armored picture sliding the other way inside it,
  // so the browser moves two finished layers instead of redrawing both pictures on every frame.
  const pane = document.createElement("div");
  if (lite) {
    pane.className = "mix-lens";
    pane.append(alt);
    hero.append(pane);
    ring.remove();
  }
  let size = null;
  const measure = () => {
    size = {
      w: hero.clientWidth, h: hero.clientHeight,
      mw: man.offsetWidth, mh: man.offsetHeight, ml: man.offsetLeft, mt: man.offsetTop
    };
    if (!lite || !size.mh) return;
    const side = Math.round(size.mh * 0.46);
    pane.style.width = pane.style.height = side + "px";
    alt.style.height = size.mh + "px";
  };
  new ResizeObserver(() => { size = null; }).observe(hero);
  man.addEventListener("load", () => { size = null; });
  const drifts = window.matchMedia("(hover: none)").matches && !calm;
  const lens = { x: 0, y: 0, r: 0, tx: 0, ty: 0, on: false, until: 0 };
  function onMan(event, slack = 0) {
    if (event.target.closest("a")) return false;
    const r = man.getBoundingClientRect();
    const u = Math.abs((event.clientX - r.left) / r.width - 0.5);
    const v = (event.clientY - r.top) / r.height;
    return v > -slack && v < 1 && u < (v < 0.42 ? 0.2 : 0.48) + slack;
  }
  function aimLens(event) {
    const r = hero.getBoundingClientRect();
    lens.tx = event.clientX - r.left;
    lens.ty = event.clientY - r.top;
    if (lens.r < 2) { lens.x = lens.tx; lens.y = lens.ty; }
  }
  hero.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse" && !onMan(event)) return;
    lens.on = onMan(event, 0.12);
    aimLens(event);
    if (event.pointerType !== "mouse") lens.until = performance.now() + 2500;
  });
  hero.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse" || !onMan(event)) return;
    lens.on = true;
    aimLens(event);
    lens.until = performance.now() + 2500;
  });
  hero.addEventListener("pointerleave", (event) => {
    if (event.pointerType === "mouse") lens.on = false;
  });
  function drawLens(t) {
    const { mw, mh } = size;
    const left = size.ml - mw / 2;
    const top = size.mt;
    if (lens.until && t > lens.until) { lens.until = 0; lens.on = false; }
    if (drifts && !lens.until && t > 3000) {
      lens.on = true;
      lens.tx = left + mw * (0.5 + 0.2 * Math.sin(t / 1500));
      lens.ty = top + mh * (0.64 + 0.1 * Math.sin(t / 2300));
      if (lens.r < 2) { lens.x = lens.tx; lens.y = lens.ty; }
    }
    lens.x += (lens.tx - lens.x) * 0.22;
    lens.y += (lens.ty - lens.y) * 0.22;
    lens.r += ((lens.on ? mh * 0.23 : 0) - lens.r) * 0.16;
    if (lens.r < 0.5) lens.r = 0;
    const { x, y, r } = lens;
    if (lite) {
      const full = Math.round(mh * 0.46) / 2;
      const altWidth = (mh * 750) / 830;
      pane.style.transform = `translate3d(${(x - full).toFixed(1)}px, ${(y - full).toFixed(1)}px, 0) scale(${(r / full).toFixed(3)})`;
      alt.style.transform = `translate3d(${(size.ml - altWidth / 2 - x + full).toFixed(1)}px, ${(top - y + full).toFixed(1)}px, 0)`;
      return;
    }
    alt.style.clipPath = `circle(${r.toFixed(1)}px at ${(x - alt.offsetLeft + alt.offsetWidth / 2).toFixed(1)}px ${(y - alt.offsetTop).toFixed(1)}px)`;
    // cut the same circle out of the portrait, so the two pictures never show through each other
    const mask = r
      ? `radial-gradient(circle at ${(x - left).toFixed(1)}px ${(y - top).toFixed(1)}px, transparent ${Math.max(0, r - 1).toFixed(1)}px, #000 ${r.toFixed(1)}px), linear-gradient(#000 80%, transparent 99%)`
      : "";
    man.style.webkitMaskImage = mask;
    man.style.maskImage = mask;
    man.style.webkitMaskComposite = mask ? "source-in" : "";
    man.style.maskComposite = mask ? "intersect" : "";
    ring.style.width = ring.style.height = `${(r * 2).toFixed(1)}px`;
    ring.style.transform = `translate(${(x - r).toFixed(1)}px, ${(y - r).toFixed(1)}px)`;
    ring.style.opacity = r > 4 ? 1 : 0;
  }

  hero.addEventListener("click", (event) => {
    if (onMan(event)) return;
    const tile = event.target.closest("[data-video]");
    if (!tile) return;
    player.innerHTML = `<iframe src="https://www.youtube.com/embed/${tile.dataset.video}?autoplay=1&rel=0&playsinline=1" title="Video" allow="autoplay; encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
    player.showModal();
  });

  const cursors = TAGS.map(([name, color, x, y, mx, my], i) => {
    const el = document.createElement("div");
    el.className = "mix-cur";
    el.setAttribute("aria-hidden", "true");
    el.style.setProperty("--c", color);
    el.innerHTML = `<svg viewBox="0 0 18 18"><path d="M1 1l6 16 2.6-6.6L16 8z" fill="${color}"/></svg><em></em>`;
    el.lastChild.textContent = name;
    hero.append(el);
    return { el, x, y, mx, my, i, ox: 0, oy: 0 };
  });

  let mouse = null;
  let holesFor = "";
  let glowX = 0;
  let glowY = 0;
  let glowR = 0;
  if (!lite) hero.addEventListener("pointermove", (event) => {
    const r = hero.getBoundingClientRect();
    const next = { x: event.clientX - r.left, y: event.clientY - r.top };
    if (!mouse) { glowX = next.x; glowY = next.y; }
    mouse = next;
  });
  ["pointerleave", "pointercancel"].forEach((type) => hero.addEventListener(type, () => { mouse = null; }));

  let visible = false;
  let raf = 0;
  function draw(t) {
    if (!size) measure();
    const { w, h } = size;
    const phone = window.innerWidth <= 860;
    const holes = cursors.map((c) => {
      const swing = calm ? 0 : 1;
      const x = w * (phone ? c.mx : c.x) + swing * Math.sin(t / (1500 + c.i * 210) + c.i) * (phone ? 12 : 46);
      const y = h * (phone ? c.my : c.y) + swing * Math.cos(t / (1300 + c.i * 170) + c.i * 2) * (phone ? 10 : 34);
      let pushX = 0;
      let pushY = 0;
      if (mouse) {
        const dx = x - mouse.x;
        const dy = y - mouse.y;
        const dist = Math.hypot(dx, dy) || 1;
        const force = Math.max(0, 150 - dist);
        pushX = (dx / dist) * force;
        pushY = (dy / dist) * force;
      }
      c.ox += (pushX - c.ox) * 0.12;
      c.oy += (pushY - c.oy) * 0.12;
      c.el.style.transform = `translate3d(${x + c.ox}px, ${y + c.oy}px, 0)`;
      // on phones the lit windows stay put, so their mask is drawn once
      if (lite) return [phone ? 95 : 165, w * (phone ? c.mx : c.x) + 40, h * (phone ? c.my : c.y) + 10];
      return [phone ? 95 : 165, x + c.ox + 40, y + c.oy + 10];
    });
    if (mouse) {
      glowX += (mouse.x - glowX) * 0.14;
      glowY += (mouse.y - glowY) * 0.14;
    }
    glowR += ((mouse ? 250 : 0) - glowR) * 0.1;
    if (glowR > 1) holes.push([glowR, glowX, glowY]);
    const nextHoles = holes.map(([r, x, y]) => `radial-gradient(closest-side, #000 45%, transparent 100%) ${(x - r).toFixed(1)}px ${(y - r).toFixed(1)}px / ${(r * 2).toFixed(0)}px ${(r * 2).toFixed(0)}px no-repeat`).join(",");
    if (nextHoles !== holesFor) { holesFor = nextHoles; lit.style.setProperty("--m", nextHoles); }
    drawLens(t);
    raf = visible ? requestAnimationFrame(draw) : 0;
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    hero.classList.toggle("is-off", !visible);
    if (visible && !raf) raf = requestAnimationFrame(draw);
  }).observe(hero);

  if (calm) {
    box.textContent = INTRO;
    box.classList.add("is-done");
  } else {
    setTimeout(() => {
      let n = 0;
      const typing = setInterval(() => {
        n += 1;
        box.textContent = INTRO.slice(0, n);
        if (n < INTRO.length) return;
        clearInterval(typing);
        setTimeout(() => box.classList.add("is-done"), 900);
      }, 38);
    }, 1300);
  }
})();
