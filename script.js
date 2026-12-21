// Clients shown in the "My Clients" section. Put each logo in assets/images/clients/ and add one line here.
// fit "cover": the artwork fills the tile (logos with their own background). fit "contain": logo sits on a white tile.
// "bg" sets the tile colour behind a "contain" logo. "link" is optional. The section stays hidden while this list is empty.
const CLIENTS = [
  { name: "AeroPark", image: "assets/images/clients/aeropark.png", fit: "contain" },
  { name: "Everzane Kitchen and Home", image: "assets/images/clients/everzane.png", fit: "contain" },
  { name: "Digitafy", image: "assets/images/clients/digitafy.png", fit: "cover" },
  { name: "AI Master Bangladesh", image: "assets/images/clients/ai-master-bangladesh.png", fit: "cover" },
  { name: "", image: "assets/images/clients/client-portrait.png", fit: "cover" },
  { name: "The Shine Club", image: "assets/images/clients/the-shine-club.png", fit: "cover" },
  { name: "RihlaEdu", image: "assets/images/clients/rihla-edu.png", fit: "cover" },
  { name: "TZ-USA", image: "assets/images/clients/tz-usa.png", fit: "contain" },
  { name: "Viveren", image: "assets/images/clients/viveren.png", fit: "cover" },
  { name: "InCredible AI", image: "assets/images/clients/incredible-ai.png", fit: "cover" },
  { name: "1971 Co.", image: "assets/images/clients/1971-co.png", fit: "contain" },
  { name: "Hikmah Studio", image: "assets/images/clients/hikmah-studio.png", fit: "cover" },
  { name: "Ekdom Natural", image: "assets/images/clients/ekdom-natural.png", fit: "cover" },
  { name: "", image: "assets/images/clients/importer-wholesaler.png", fit: "contain" },
  { name: "Rifa International", image: "assets/images/clients/rifa-international.png", fit: "contain", bg: "#2d9cff" },
  { name: "", image: "assets/images/clients/rl.png", fit: "contain" },
  { name: "", image: "assets/images/clients/u-logo.png", fit: "cover" },
  { name: "Smile Dental Care", image: "assets/images/clients/smile-dental-care.png", fit: "cover" },
  { name: "English Healer", image: "assets/images/clients/english-healer.png", fit: "cover" },
  { name: "Rahimanagar Device Sunnate Khatna Center", image: "assets/images/clients/rahimanagar-khatna-center.png", fit: "contain" },
  { name: "Yolo Swimming", image: "assets/images/clients/yoloswimming.png", fit: "contain", bg: "#000000" },
  { name: "Rahimanagar Dental Care", image: "assets/images/clients/rahimanagar-dental-care.png", fit: "contain" },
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

window.addEventListener("resize", resetMarquee);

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
      const wide = frame && WIDE_VIDEOS.some((id) => frame.src.includes("/embed/" + id));
      clone.classList.add(wide ? "is-wide" : "is-tall");
      if (frame) frame.loading = "lazy";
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
    if (event.target.closest(".project-card")) {
      portfolioMarquee.classList.add("is-paused");
    }
  });

  portfolioMarquee.addEventListener("focusin", () => {
    portfolioMarquee.classList.add("is-paused");
  });
}

window.addEventListener("resize", () => {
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

if (canHover) {
  const hoverSelector = ".youtube-card";
  document.addEventListener("mouseover", (event) => {
    const box = event.target.closest && event.target.closest(hoverSelector);
    if (!box || (event.relatedTarget && box.contains(event.relatedTarget))) return;
    const frame = box.querySelector("iframe");
    if (soundAllowed()) {
      sendToPlayer(frame, "unMute");
      sendToPlayer(frame, "setVolume", [100]);
    } else {
      sendToPlayer(frame, "mute");
    }
    sendToPlayer(frame, "playVideo");
    [300, 1200].forEach((ms) => setTimeout(() => hideSubtitles(frame), ms));
  });
  document.addEventListener("mouseout", (event) => {
    const box = event.target.closest && event.target.closest(hoverSelector);
    if (!box || (event.relatedTarget && box.contains(event.relatedTarget))) return;
    sendToPlayer(box.querySelector("iframe"), "pauseVideo");
  });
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
  document.querySelectorAll(".nav-cta, .primary-btn, .secondary-btn").forEach((btn) => {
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
