/* ═══════════════════════════════════════════════════════════
   AstroSpace — script.js
   ═══════════════════════════════════════════════════════════ */

'use strict';

// ── LOADER ──────────────────────────────────────────────────────
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
    initAll();
  }, 1800);
});

function initAll() {
  initStarfield();
  initTypingEffect();
  initClock();
  initThemeToggle();
  initNavbar();
  initScrollReveal();
  initPlanets();
  initFacts();
  initAsteroids();
  initAPOD();
  initCarousel();
  initBackToTop();
  initSearch();
}

// ── STARFIELD CANVAS ────────────────────────────────────────────
function initStarfield() {
  const canvas = document.getElementById('starfield');
  const ctx    = canvas.getContext('2d');
  let W, H, stars = [];

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
    buildStars();
  }

  function buildStars() {
    stars = [];
    const count = Math.floor((W * H) / 2200);
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1.6 + 0.2,
        a: Math.random(),
        speed: Math.random() * 0.3 + 0.05,
        dir:   Math.random() > 0.5 ? 1 : -1
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    stars.forEach(s => {
      s.a += s.speed * 0.01 * s.dir;
      if (s.a > 1 || s.a < 0) s.dir *= -1;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(200, 230, 255, ${s.a})`;
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }

  new ResizeObserver(resize).observe(canvas);
  resize();
  draw();
}

// ── TYPING EFFECT ───────────────────────────────────────────────
function initTypingEffect() {
  const el   = document.getElementById('typingTarget');
  const text = 'AstroSpace —\nExplore the Universe';
  let i = 0;

  function type() {
    if (i <= text.length) {
      el.innerHTML = text.slice(0, i).replace('\n', '<br/>');
      i++;
      setTimeout(type, i === 1 ? 600 : 55);
    }
  }
  type();
}

// ── LIVE CLOCK ──────────────────────────────────────────────────
function initClock() {
  const el = document.getElementById('liveClock');
  function update() {
    const now = new Date();
    const h = String(now.getUTCHours()).padStart(2, '0');
    const m = String(now.getUTCMinutes()).padStart(2, '0');
    const s = String(now.getUTCSeconds()).padStart(2, '0');
    el.textContent = `${h}:${m}:${s} UTC`;
  }
  update();
  setInterval(update, 1000);
}

// ── THEME TOGGLE ────────────────────────────────────────────────
function initThemeToggle() {
  const btn   = document.getElementById('themeToggle');
  const html  = document.documentElement;
  const saved = localStorage.getItem('astro-theme') || 'dark';
  html.setAttribute('data-theme', saved);
  btn.textContent = saved === 'dark' ? '☀' : '☾';

  btn.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next    = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('astro-theme', next);
    btn.textContent = next === 'dark' ? '☀' : '☾';
  });
}

// ── NAVBAR SCROLL + HAMBURGER ───────────────────────────────────
function initNavbar() {
  const navbar   = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  window.addEventListener('scroll', () => {
    navbar.style.background = window.scrollY > 40
      ? 'rgba(2,4,15,0.95)'
      : '';
  });

  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
  });

  document.querySelectorAll('.mm-link').forEach(link => {
    link.addEventListener('click', () => mobileMenu.classList.remove('open'));
  });
}

// ── SCROLL REVEAL ────────────────────────────────────────────────
function initScrollReveal() {
  const observer = new IntersectionObserver(
    entries => entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    }),
    { threshold: 0.12 }
  );
  document.querySelectorAll('.reveal-up').forEach(el => observer.observe(el));
}

// ── PLANET DATA ──────────────────────────────────────────────────
const PLANETS = [
  {
    name: 'Mercury',
    emoji: '⚫',
    type: 'TERRESTRIAL PLANET',
    fact: 'The smallest planet — shrinking as its core cools and contracts.',
    distance: '0.39 AU',
    moons: '0',
    description: 'Mercury is the closest planet to the Sun and the smallest in the Solar System. Despite being closest to the Sun, Mercury is not the hottest planet — Venus is. A day on Mercury lasts 59 Earth days, while a year takes only 88 Earth days.',
    radius: '2,439 km',
    gravity: '3.7 m/s²',
    temp: '-180°C to 430°C',
    period: '88 Earth Days'
  },
  {
    name: 'Venus',
    emoji: '🌕',
    type: 'TERRESTRIAL PLANET',
    fact: 'Hotter than Mercury despite being farther from the Sun — a runaway greenhouse effect.',
    distance: '0.72 AU',
    moons: '0',
    description: 'Venus is the hottest planet in our Solar System with surface temperatures around 465°C. Its thick atmosphere of CO₂ traps heat. A day on Venus is longer than its year — it rotates very slowly, backwards relative to most planets.',
    radius: '6,051 km',
    gravity: '8.87 m/s²',
    temp: '465°C',
    period: '225 Earth Days'
  },
  {
    name: 'Earth',
    emoji: '🌍',
    type: 'TERRESTRIAL PLANET',
    fact: 'The only known world to harbor life — 71% ocean, a magnetic shield, and a perfect atmosphere.',
    distance: '1.00 AU',
    moons: '1',
    description: 'Earth is our home — the third planet from the Sun and the densest planet in the Solar System. Its protective magnetic field shields life from harmful solar radiation. Earth\'s tectonic plates continuously reshape the surface over millions of years.',
    radius: '6,371 km',
    gravity: '9.8 m/s²',
    temp: '-89°C to 58°C',
    period: '365.25 Days'
  },
  {
    name: 'Mars',
    emoji: '🔴',
    type: 'TERRESTRIAL PLANET',
    fact: 'Home to Olympus Mons — the largest volcano in the Solar System, three times the height of Everest.',
    distance: '1.52 AU',
    moons: '2',
    description: 'Mars, the Red Planet, has the tallest volcano (Olympus Mons) and the longest canyon (Valles Marineris) in the Solar System. Evidence suggests liquid water once flowed on its surface. NASA\'s Perseverance rover is currently exploring its ancient lake beds.',
    radius: '3,389 km',
    gravity: '3.72 m/s²',
    temp: '-125°C to 20°C',
    period: '687 Earth Days'
  },
  {
    name: 'Jupiter',
    emoji: '🟠',
    type: 'GAS GIANT',
    fact: 'The Great Red Spot is a storm that has raged for over 350 years.',
    distance: '5.20 AU',
    moons: '95',
    description: 'Jupiter is the largest planet — more than 1,300 Earths could fit inside it. Its iconic Great Red Spot is a persistent anticyclonic storm. Jupiter\'s strong magnetic field creates spectacular auroras and its moon Europa may harbor a subsurface ocean.',
    radius: '71,492 km',
    gravity: '24.79 m/s²',
    temp: '-110°C',
    period: '11.9 Earth Years'
  },
  {
    name: 'Saturn',
    emoji: '🪐',
    type: 'GAS GIANT',
    fact: 'Saturn is the least dense planet — it would float on water.',
    distance: '9.58 AU',
    moons: '146',
    description: 'Saturn\'s magnificent ring system extends up to 282,000 km from the planet but is only about 10 metres thick. It\'s the least dense planet in the Solar System. Its moon Titan has a thick atmosphere and methane lakes on its surface.',
    radius: '60,268 km',
    gravity: '10.44 m/s²',
    temp: '-140°C',
    period: '29.5 Earth Years'
  },
  {
    name: 'Uranus',
    emoji: '🔵',
    type: 'ICE GIANT',
    fact: 'Uranus rotates on its side — tilted 98° — rolling around the Sun like a ball.',
    distance: '19.22 AU',
    moons: '28',
    description: 'Uranus is the coldest planetary atmosphere in the Solar System at -224°C. It rotates on its side, likely the result of a massive collision billions of years ago. Its unusual tilt causes extreme seasons lasting over 20 years each.',
    radius: '25,362 km',
    gravity: '8.69 m/s²',
    temp: '-224°C',
    period: '84 Earth Years'
  },
  {
    name: 'Neptune',
    emoji: '💙',
    type: 'ICE GIANT',
    fact: 'Neptune has the fastest winds in the Solar System — up to 2,100 km/h.',
    distance: '30.05 AU',
    moons: '16',
    description: 'Neptune was the first planet predicted mathematically before being observed. Its Great Dark Spot (now gone) was a storm the size of Earth. Neptune\'s moon Triton orbits backwards and is likely a captured Kuiper Belt Object doomed to collision in 3.6 billion years.',
    radius: '24,622 km',
    gravity: '11.15 m/s²',
    temp: '-214°C',
    period: '165 Earth Years'
  }
];

// ── RENDER PLANETS ───────────────────────────────────────────────
function initPlanets() {
  const grid = document.getElementById('planetsGrid');

  PLANETS.forEach((planet, i) => {
    const card = document.createElement('div');
    card.className = 'planet-card reveal-up';
    card.style.transitionDelay = `${i * 0.07}s`;
    card.innerHTML = `
      <span class="planet-card-btn">+</span>
      <span class="planet-emoji">${planet.emoji}</span>
      <div class="planet-name">${planet.name}</div>
      <div class="planet-type">${planet.type}</div>
      <p class="planet-fact">${planet.fact}</p>
      <div class="planet-meta">
        <div class="planet-stat">
          <div class="stat-label">DISTANCE</div>
          <div class="stat-value">${planet.distance}</div>
        </div>
        <div class="planet-stat">
          <div class="stat-label">MOONS</div>
          <div class="stat-value">${planet.moons}</div>
        </div>
      </div>
    `;
    card.addEventListener('click', () => openPlanetModal(planet));
    grid.appendChild(card);
  });

  // Trigger scroll reveal for planet cards
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.planet-card').forEach(c => observer.observe(c));
}

// ── PLANET MODAL ─────────────────────────────────────────────────
function openPlanetModal(planet) {
  const overlay = document.getElementById('planetModal');
  const content = document.getElementById('modalContent');

  content.innerHTML = `
    <span class="modal-planet-emoji">${planet.emoji}</span>
    <div class="modal-title">${planet.name}</div>
    <div class="modal-type">${planet.type}</div>
    <p class="modal-description">${planet.description}</p>
    <div class="modal-stats">
      <div class="modal-stat">
        <div class="stat-label">DISTANCE FROM SUN</div>
        <div class="stat-value">${planet.distance}</div>
      </div>
      <div class="modal-stat">
        <div class="stat-label">NUMBER OF MOONS</div>
        <div class="stat-value">${planet.moons}</div>
      </div>
      <div class="modal-stat">
        <div class="stat-label">RADIUS</div>
        <div class="stat-value">${planet.radius}</div>
      </div>
      <div class="modal-stat">
        <div class="stat-label">SURFACE GRAVITY</div>
        <div class="stat-value">${planet.gravity}</div>
      </div>
      <div class="modal-stat">
        <div class="stat-label">TEMPERATURE</div>
        <div class="stat-value">${planet.temp}</div>
      </div>
      <div class="modal-stat">
        <div class="stat-label">ORBITAL PERIOD</div>
        <div class="stat-value">${planet.period}</div>
      </div>
    </div>
  `;
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

document.getElementById('modalClose').addEventListener('click', closePlanetModal);
document.getElementById('planetModal').addEventListener('click', function(e) {
  if (e.target === this) closePlanetModal();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closePlanetModal();
});

function closePlanetModal() {
  document.getElementById('planetModal').classList.remove('open');
  document.body.style.overflow = '';
}

// ── SPACE FACTS ──────────────────────────────────────────────────
const FACTS = [
  { category: 'BLACK HOLES', text: 'A supermassive black hole at the center of galaxy M87 has a mass 6.5 billion times that of our Sun — and was the first black hole ever directly photographed, in 2019.' },
  { category: 'GALAXIES', text: 'The observable universe contains an estimated 2 trillion galaxies. The Milky Way alone spans 100,000 light-years and contains 200–400 billion stars.' },
  { category: 'ASTRONAUTS', text: 'Astronauts on the ISS orbit Earth at 28,000 km/h, completing 16 sunrises and sunsets every 24 hours. They grow up to 2 inches taller in microgravity as the spine decompresses.' },
  { category: 'STARS', text: 'The largest known star, UY Scuti, has a radius 1,700 times larger than the Sun. If placed at the center of our Solar System, it would engulf Jupiter\'s orbit.' },
  { category: 'EXOPLANETS', text: 'As of 2025, over 5,600 exoplanets have been confirmed. TRAPPIST-1 hosts seven Earth-sized planets, three of which lie within the habitable zone.' },
  { category: 'NEBULAE', text: 'The Eagle Nebula\'s "Pillars of Creation" are columns of interstellar gas and dust 5 light-years tall — stellar nurseries where new stars are actively being born.' },
  { category: 'BLACK HOLES', text: 'If you fell into a black hole, you would experience "spaghettification" — tidal forces would stretch your body into a thin strand of matter as you approach the singularity.' },
  { category: 'GALAXIES', text: 'The Andromeda Galaxy is approaching the Milky Way at 110 km/s. In approximately 4.5 billion years, the two galaxies will collide and merge into a new elliptical galaxy.' },
  { category: 'STARS', text: 'Neutron stars, the remnants of supernova explosions, can rotate 700 times per second and are so dense that a teaspoon of their material would weigh about 10 million tons on Earth.' },
  { category: 'EXOPLANETS', text: 'Hot Jupiter HD 189733b has winds of 8,700 km/h and it rains molten glass sideways. Its blue color comes from silicate particles scattering blue light in its atmosphere.' },
  { category: 'ASTRONAUTS', text: 'Valentina Tereshkova became the first woman in space in 1963, orbiting Earth 48 times over three days — more orbital time than all previous American astronauts combined.' },
  { category: 'NEBULAE', text: 'The Boomerang Nebula, a dying star\'s outflow, is the coldest natural place in the universe at −272°C — just one degree above absolute zero, colder than the cosmic microwave background.' },
  { category: 'BLACK HOLES', text: 'According to Hawking radiation theory, black holes very slowly evaporate over astronomically long time spans — a black hole the mass of the Sun would take 10⁶⁷ years to evaporate.' },
  { category: 'GALAXIES', text: 'The IC 1101 galaxy is the largest known galaxy in the universe, spanning 6 million light-years — about 60 times the diameter of the Milky Way.' },
  { category: 'STARS', text: 'The Sun fuses 600 million tons of hydrogen into helium every second, converting 4 million tons of mass directly into energy via E=mc². It has enough hydrogen for another 5 billion years.' },
  { category: 'EXOPLANETS', text: 'Kepler-22b, located 620 light-years away, is considered one of the most Earth-like exoplanets found — orbiting within its star\'s habitable zone with a radius just 2.4× Earth\'s.' },
  { category: 'ASTRONAUTS', text: 'During the Apollo 17 mission, astronauts Harrison Schmitt and Gene Cernan spent more than 22 hours outside their lunar module collecting 110 kg of moon rock samples.' },
  { category: 'NEBULAE', text: 'The Crab Nebula is the remnant of a supernova explosion observed by Chinese astronomers in 1054 AD. At its heart is a pulsar spinning 30 times per second.' },
  { category: 'BLACK HOLES', text: 'The merger of two black holes 1.3 billion years ago sent gravitational waves across the universe at the speed of light — waves that were finally detected by LIGO on September 14, 2015.' },
  { category: 'GALAXIES', text: 'Ultra-compact dwarf galaxies like M60-UCD1 pack 140 million stars into a region just 300 light-years across — making them the densest known stellar systems in the universe.' },
  { category: 'STARS', text: 'White dwarfs — the burned-out cores of Sun-like stars — are so compact that Earth-sized ones contain as much mass as the Sun. The oldest white dwarfs are almost as old as the universe itself.' },
  { category: 'EXOPLANETS', text: 'The James Webb Space Telescope has detected carbon dioxide in the atmosphere of exoplanet WASP-39b — the first direct detection of CO₂ in an exoplanet\'s atmosphere.' },
  { category: 'ASTRONAUTS', text: 'Scott Kelly spent 340 consecutive days aboard the ISS, and upon return, scientists discovered measurable changes in his gene expression compared to his identical twin brother Mark Kelly on Earth.' },
  { category: 'NEBULAE', text: 'The Ring Nebula, visible through a small telescope in Lyra, is a shell of gas expelled by a dying star 2,000 light-years away — a preview of our own Sun\'s fate in ~5 billion years.' }
];

let currentFactIndex = 0;

function initFacts() {
  showFact(Math.floor(Math.random() * FACTS.length));
  document.getElementById('newFactBtn').addEventListener('click', () => {
    let next;
    do { next = Math.floor(Math.random() * FACTS.length); } while (next === currentFactIndex);
    animateFact(next);
  });
}

function showFact(index) {
  currentFactIndex = index;
  const f = FACTS[index];
  document.getElementById('factCategory').textContent = f.category;
  document.getElementById('factText').textContent     = f.text;
  document.getElementById('factNumber').textContent   = `${String(index + 1).padStart(2, '0')} / ${FACTS.length}`;
}

function animateFact(index) {
  const card = document.getElementById('factCard');
  card.classList.add('transitioning');
  setTimeout(() => {
    showFact(index);
    card.classList.remove('transitioning');
  }, 400);
}

// ── ASTEROID DATA ────────────────────────────────────────────────
const ASTEROIDS = [
  {
    name: '99942 Apophis',
    fact: 'Once considered one of the most dangerous near-Earth asteroids, Apophis was predicted to pass within 31,000 km of Earth in 2029 — closer than some satellites.',
    size: '370 m wide',
    speed: '30.7 km/s',
    danger: 'WATCH LIST'
  },
  {
    name: '101955 Bennu',
    fact: 'NASA\'s OSIRIS-REx mission collected samples from Bennu in 2020. It has a 1-in-2,700 chance of impacting Earth between 2175–2199.',
    size: '492 m wide',
    speed: '28.0 km/s',
    danger: 'MONITORED'
  },
  {
    name: '1 Ceres',
    fact: 'The largest asteroid in the belt — so large it was reclassified as a dwarf planet. NASA\'s Dawn spacecraft found bright salt deposits (brines) in Occator Crater.',
    size: '940 km wide',
    speed: '17.9 km/s',
    danger: 'SAFE'
  },
  {
    name: '433 Eros',
    fact: 'The first near-Earth asteroid ever discovered (1898), and the first to have a spacecraft land on it — NASA\'s NEAR Shoemaker in 2001.',
    size: '34.4 km long',
    speed: '24.4 km/s',
    danger: 'SAFE'
  },
  {
    name: '16 Psyche',
    fact: 'An unusual metallic asteroid NASA is currently exploring — it may be the exposed iron-nickel core of an early planetesimal. Its metal content is estimated at $10 quintillion.',
    size: '226 km wide',
    speed: '17.7 km/s',
    danger: 'SAFE'
  },
  {
    name: '2023 DW',
    fact: 'A newly discovered asteroid that briefly topped the NASA risk list in 2023 with a 1-in-600 chance of hitting Earth in 2046 — later ruled out after further observations.',
    size: '50 m wide',
    speed: '24.1 km/s',
    danger: 'CLEARED'
  }
];

function initAsteroids() {
  const grid = document.getElementById('asteroidsGrid');

  ASTEROIDS.forEach((asteroid, i) => {
    const card = document.createElement('div');
    card.className = 'asteroid-card';
    card.style.transitionDelay = `${i * 0.1}s`;
    card.innerHTML = `
      <div class="asteroid-icon">☄️</div>
      <div class="asteroid-info">
        <div class="asteroid-name">${asteroid.name}</div>
        <p class="asteroid-fact">${asteroid.fact}</p>
        <div class="asteroid-tags">
          <span class="asteroid-tag size">⬡ ${asteroid.size}</span>
          <span class="asteroid-tag speed">⚡ ${asteroid.speed}</span>
          <span class="asteroid-tag danger">◈ ${asteroid.danger}</span>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.asteroid-card').forEach(c => observer.observe(c));
}

// ── NASA APOD API ─────────────────────────────────────────────────
async function initAPOD() {
  const card = document.getElementById('apodCard');
  const API_KEY = 'DEMO_KEY'; // Replace with your NASA API key

  try {
    const res  = await fetch(`https://api.nasa.gov/planetary/apod?api_key=${API_KEY}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    renderAPOD(card, data);
  } catch (err) {
    console.warn('APOD fetch failed:', err.message);
    renderAPODFallback(card);
  }
}

function renderAPOD(card, data) {
  const isVideo = data.media_type === 'video';
  card.innerHTML = `
    <div class="apod-image-wrapper">
      ${isVideo
        ? `<iframe src="${data.url}" allowfullscreen title="${data.title}"></iframe>`
        : `<img src="${data.url}" alt="${data.title}" loading="lazy" />`
      }
      <span class="apod-badge">NASA • APOD</span>
    </div>
    <div class="apod-body">
      <div class="apod-date">${data.date}</div>
      <div class="apod-title">${data.title}</div>
      <p class="apod-explanation">${data.explanation}</p>
    </div>
  `;
}

function renderAPODFallback(card) {
  card.innerHTML = `
    <div class="apod-image-wrapper">
      <div style="height:480px; background: radial-gradient(ellipse at center, #0c1a3a, #02040f); display:flex; align-items:center; justify-content:center; flex-direction:column; gap:20px;">
        <span style="font-size:5rem;">🌌</span>
        <span style="font-family:var(--font-mono); font-size:0.7rem; letter-spacing:0.2em; color:var(--text-dim);">LIVE DATA UNAVAILABLE</span>
      </div>
      <span class="apod-badge">NASA • APOD</span>
    </div>
    <div class="apod-body">
      <div class="apod-date">${new Date().toISOString().slice(0, 10)}</div>
      <div class="apod-title">Pillars of Creation</div>
      <p class="apod-explanation">
        The "Pillars of Creation" in the Eagle Nebula are among the most iconic images in astronomy.
        These towering columns of interstellar gas and dust, photographed first by Hubble in 1995 and
        re-imaged by the James Webb Space Telescope in 2022 in unprecedented infrared detail, are
        active stellar nurseries where new stars are born from collapsing clouds of matter.
        They stand roughly 5 light-years tall — about 1.3× the distance from the Sun to Proxima Centauri.
        NASA API key required for live imagery. Use DEMO_KEY or register at api.nasa.gov.
      </p>
    </div>
  `;
}

// ── GALLERY CAROUSEL ─────────────────────────────────────────────
const GALLERY_SLIDES = [
  {
    category: 'DEEP SPACE',
    title: 'The Pillars of Creation',
    desc: 'Eagle Nebula, M16 — James Webb Space Telescope, 2022',
    gradient: 'linear-gradient(135deg, #0f0c29, #302b63, #24243e)',
    emoji: '🌌'
  },
  {
    category: 'SOLAR SYSTEM',
    title: 'The Pale Blue Dot',
    desc: 'Earth photographed from 6 billion km away — Voyager 1, 1990',
    gradient: 'linear-gradient(135deg, #000428, #004e92)',
    emoji: '🌍'
  },
  {
    category: 'STELLAR NURSERY',
    title: 'Carina Nebula',
    desc: 'Cosmic cliffs: newborn stars in a region of intense star formation',
    gradient: 'linear-gradient(135deg, #1a0030, #6a1b9a, #0d1b2a)',
    emoji: '✨'
  },
  {
    category: 'GAS GIANT',
    title: 'The Great Red Spot',
    desc: 'Jupiter\'s iconic storm, larger than Earth — Juno spacecraft',
    gradient: 'linear-gradient(135deg, #6f4e37, #c76e2a, #3e1f00)',
    emoji: '🪐'
  },
  {
    category: 'LUNAR SURFACE',
    title: 'Earthrise',
    desc: 'Apollo 8, December 24, 1968 — one of the most influential photographs ever taken',
    gradient: 'linear-gradient(135deg, #000000, #1a1a2e, #16213e)',
    emoji: '🌙'
  },
  {
    category: 'GALAXY CLUSTER',
    title: 'Stephan\'s Quintet',
    desc: 'Five galaxies in a dramatic cosmic dance — Webb NIRCam, 2022',
    gradient: 'linear-gradient(135deg, #0f2027, #203a43, #2c5364)',
    emoji: '🔭'
  }
];

let currentSlide = 0;
let carouselTimer;

function initCarousel() {
  const track = document.getElementById('carouselTrack');
  const dotsContainer = document.getElementById('carouselDots');

  // Build slides
  GALLERY_SLIDES.forEach((slide, i) => {
    const el = document.createElement('div');
    el.className = 'carousel-slide';
    el.innerHTML = `
      <div class="carousel-slide-bg" style="background: ${slide.gradient}; display:flex; align-items:center; justify-content:center;">
        <span style="font-size:10rem; opacity:0.35; filter:blur(2px);">${slide.emoji}</span>
      </div>
      <div class="carousel-caption">
        <div class="carousel-cat">${slide.category}</div>
        <div class="carousel-title">${slide.title}</div>
        <div class="carousel-desc">${slide.desc}</div>
      </div>
    `;
    track.appendChild(el);

    // Dot
    const dot = document.createElement('div');
    dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
  });

  document.getElementById('carouselPrev').addEventListener('click', () => {
    goToSlide((currentSlide - 1 + GALLERY_SLIDES.length) % GALLERY_SLIDES.length);
  });
  document.getElementById('carouselNext').addEventListener('click', () => {
    goToSlide((currentSlide + 1) % GALLERY_SLIDES.length);
  });

  startCarouselTimer();
}

function goToSlide(index) {
  currentSlide = index;
  document.getElementById('carouselTrack').style.transform = `translateX(-${index * 100}%)`;
  document.querySelectorAll('.carousel-dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
  });
  resetCarouselTimer();
}

function startCarouselTimer() {
  carouselTimer = setInterval(() => {
    goToSlide((currentSlide + 1) % GALLERY_SLIDES.length);
  }, 5000);
}

function resetCarouselTimer() {
  clearInterval(carouselTimer);
  startCarouselTimer();
}

// ── BACK TO TOP ──────────────────────────────────────────────────
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ── SEARCH ──────────────────────────────────────────────────────
function initSearch() {
  const input   = document.getElementById('searchInput');
  const results = document.getElementById('searchResults');

  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    if (!q) {
      results.classList.remove('visible');
      results.innerHTML = '';
      return;
    }
    const matches = PLANETS.filter(p =>
      p.name.toLowerCase().includes(q) || p.type.toLowerCase().includes(q)
    );

    if (!matches.length) {
      results.innerHTML = '<div class="search-result-item" style="cursor:default; color:var(--text-dim);">No results found</div>';
    } else {
      results.innerHTML = matches.map(p =>
        `<div class="search-result-item" data-planet="${p.name}">${p.emoji} ${p.name} <span style="font-size:0.75em; color:var(--text-dim); margin-left:8px;">${p.type}</span></div>`
      ).join('');
      results.querySelectorAll('.search-result-item[data-planet]').forEach(item => {
        item.addEventListener('click', () => {
          const planet = PLANETS.find(p => p.name === item.dataset.planet);
          if (planet) openPlanetModal(planet);
          input.value = '';
          results.classList.remove('visible');
          results.innerHTML = '';
        });
      });
    }
    results.classList.add('visible');
  });

  document.addEventListener('click', e => {
    if (!e.target.closest('.search-wrapper')) {
      results.classList.remove('visible');
      results.innerHTML = '';
    }
  });
}
