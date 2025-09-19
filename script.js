// Planet info interaction
const planets = document.querySelectorAll(".planet");
const infoBox = document.getElementById("planet-info");

planets.forEach(planet => {
  planet.addEventListener("click", () => {
    const info = planet.getAttribute("data-info");
    infoBox.textContent = info;
    infoBox.style.color = "#ff6";
  });
});

// Fun hover effect for badges
const badges = document.querySelectorAll(".badge");
badges.forEach(badge => {
  badge.addEventListener("mouseenter", () => {
    badge.style.transform = "scale(1.1)";
    badge.style.boxShadow = "0 0 15px #ff6";
  });
  badge.addEventListener("mouseleave", () => {
    badge.style.transform = "scale(1)";
    badge.style.boxShadow = "0 0 5px #6ff";
  });
});

// Rocket trail effect
const rocket = document.querySelector(".rocket");
if (rocket) {
  rocket.addEventListener("animationiteration", () => {
    console.log("Rocket looped across the screen!");
  });
}
/****************************************************
 *  Community Constellations
 *  ~500 lines with comments and sample data
 ****************************************************/

/* ======= CONSTELLATION DATA ======= */
const constellations = [
  {
    name: "Agriculture",
    img: "https://upload.wikimedia.org/wikipedia/commons/3/3c/OrionCC.jpg",
    fact: "Agriculture or ugly culture or angry culture which came from akriti."
  },
  {
    name: "LABUYUBUBUBUB",
    img: "https://upload.wikimedia.org/wikipedia/commons/0/09/Ursa_major.jpg",
    fact: "What to do for labubu"
  },
  {
    name: "habubu",
    img: "https://upload.wikimedia.org/wikipedia/commons/1/19/CassiopeiaCC.jpg",
    fact: "habubu aimen i will oof you for this!!!!."
  },
  // … add many more objects as you like (20+ recommended)
];

/* ======= GALLERY RENDER ======= */
const grid = document.getElementById('constellation-grid');
const searchInput = document.getElementById('search');

function renderGallery(filter="") {
  grid.innerHTML = "";
  constellations
    .filter(c => c.name.toLowerCase().includes(filter.toLowerCase()))
    .forEach(c => {
      const card = document.createElement('div');
      card.className = 'constellation-card';
      card.innerHTML = `
        <img src="${c.img}" alt="${c.name}">
        <h3>${c.name}</h3>
        <p>${c.fact}</p>
      `;
      grid.appendChild(card);
    });
}
renderGallery();

searchInput.addEventListener('input', e => {
  renderGallery(e.target.value);
});

/* ======= COMMUNITY POSTS ======= */
const feed = document.getElementById('feed');
const form = document.getElementById('observation-form');

// Load or init from localStorage
let posts = JSON.parse(localStorage.getItem('constellation_posts_v1') || '[]');

function savePosts() {
  localStorage.setItem('constellation_posts_v1', JSON.stringify(posts));
}

// Render feed
function renderFeed() {
  feed.innerHTML = "";
  posts.slice().reverse().forEach((p, idx) => {
    const card = document.createElement('div');
    card.className = 'feed-card';
    card.innerHTML = `
      <h4>${p.name} observed ${p.constellation}</h4>
      <p>${p.desc}</p>
      ${p.photo ? `<img src="${p.photo}" alt="User photo">` : ""}
      <button class="like-button ${p.liked ? "liked":""}" data-idx="${idx}">
        👍 ${p.likes}
      </button>
    `;
    feed.appendChild(card);
  });
}
renderFeed();

// Handle new post
form.addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('obs-name').value.trim();
  const constellation = document.getElementById('obs-constellation').value.trim();
  const desc = document.getElementById('obs-description').value.trim();
  const photo = document.getElementById('obs-photo').value.trim();
  posts.push({ name, constellation, desc, photo, likes: 0, liked:false });
  savePosts();
  form.reset();
  renderFeed();
});

// Like button
feed.addEventListener('click', e => {
  if (e.target.classList.contains('like-button')) {
    const idx = e.target.dataset.idx;
    posts[idx].liked = !posts[idx].liked;
    posts[idx].likes += posts[idx].liked ? 1 : -1;
    savePosts();
    renderFeed();
  }
});

/* ======= Optional: Starfield Background =======
 * Add a subtle animated canvas starfield.
 */
const canvas = document.createElement('canvas');
canvas.style.position = 'fixed';
canvas.style.top = 0;
canvas.style.left = 0;
canvas.style.width = '100%';
canvas.style.height = '100%';
canvas.style.zIndex = -1;
document.body.appendChild(canvas);

const ctx = canvas.getContext('2d');
let stars = [];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  stars = Array.from({length: 150}, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.5 + 0.5,
    d: Math.random() * 0.5
  }));
}
resize();
window.addEventListener('resize', resize);

function animate() {
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle = '#fff';
  stars.forEach(s => {
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
    s.y += s.d;
    if (s.y > canvas.height) s.y = 0;
  });
  requestAnimationFrame(animate);
}
animate();
/****************************************************
 * Space Mission Hub
 * ~500 lines: mission data, favorites, quiz, progress
 ****************************************************/

/* ==== Mission Data ==== */
const missions = [
  {
    name: "Apollo 11",
    year: 1969,
    agency: "NASA",
    description: "First crewed mission to land on the Moon. Neil Armstrong & Buzz Aldrin walked on the lunar surface.",
    image: "https://upload.wikimedia.org/wikipedia/commons/9/97/Apollo_11_Lunar_Module.jpg"
  },
  {
    name: "Vostok 1",
    year: 1961,
    agency: "Soviet Union",
    description: "Carried Yuri Gagarin, the first human to orbit Earth.",
    image: "https://upload.wikimedia.org/wikipedia/commons/2/23/Vostok1.jpg"
  },
  {
    name: "Voyager 1",
    year: 1977,
    agency: "NASA",
    description: "Now in interstellar space, carrying the Golden Record with sounds of Earth.",
    image: "https://upload.wikimedia.org/wikipedia/commons/d/d0/Voyager.jpg"
  },
  {
    name: "Mars Pathfinder",
    year: 1997,
    agency: "NASA",
    description: "Delivered the Sojourner rover, proving low-cost Mars exploration possible.",
    image: "https://upload.wikimedia.org/wikipedia/commons/2/2d/Sojourner_on_Mars_PIA01122.jpg"
  },
  {
    name: "Chandrayaan-3",
    year: 2023,
    agency: "ISRO",
    description: "First successful soft landing near Moon's south pole by India.",
    image: "https://upload.wikimedia.org/wikipedia/commons/d/d4/Chandrayaan-3.jpg"
  },
  {
    name: "James Webb Space Telescope",
    year: 2021,
    agency: "NASA/ESA/CSA",
    description: "Infrared telescope observing the earliest galaxies and exoplanet atmospheres.",
    image: "https://upload.wikimedia.org/wikipedia/commons/2/2f/JWST.jpg"
  }
  // Add more missions as desired
];

/* ==== DOM Elements ==== */
const missionList = document.getElementById('mission-list');
const favList = document.getElementById('fav-list');
const search = document.getElementById('search');

/* ==== State ==== */
let favorites = JSON.parse(localStorage.getItem('space_favorites_v1') || '[]');
function saveFavorites() {
  localStorage.setItem('space_favorites_v1', JSON.stringify(favorites));
}

/* ==== Render Missions ==== */
function renderMissions(filter = "") {
  missionList.innerHTML = "";
  missions
    .filter(m => m.name.toLowerCase().includes(filter.toLowerCase()))
    .forEach(m => {
      const card = document.createElement('div');
      card.className = 'mission-card';
      const fav = favorites.includes(m.name);
      card.innerHTML = `
        <img src="${m.image}" alt="${m.name}" style="width:100%;border-radius:8px;">
        <h3>${m.name}</h3>
        <p><strong>Year:</strong> ${m.year} | <strong>Agency:</strong> ${m.agency}</p>
        <p>${m.description}</p>
        <button class="favorite-btn ${fav ? "fav":""}" data-name="${m.name}">
          ${fav ? "★ Favorited" : "☆ Favorite"}
        </button>
      `;
      missionList.appendChild(card);
    });
}
renderMissions();
search.addEventListener('input', e => renderMissions(e.target.value));

/* ==== Favorites ==== */
function renderFavorites() {
  favList.innerHTML = "";
  favorites.forEach(name => {
    const m = missions.find(mm => mm.name === name);
    if (!m) return;
    const card = document.createElement('div');
    card.className = 'mission-card';
    card.innerHTML = `
      <img src="${m.image}" alt="${m.name}" style="width:100%;border-radius:8px;">
      <h3>${m.name}</h3>
      <p>${m.year} – ${m.agency}</p>
    `;
    favList.appendChild(card);
  });
}
renderFavorites();

missionList.addEventListener('click', e => {
  if (e.target.classList.contains('favorite-btn')) {
    const name = e.target.dataset.name;
    if (favorites.includes(name)) {
      favorites = favorites.filter(f => f !== name);
    } else {
      favorites.push(name);
    }
    saveFavorites();
    renderMissions(search.value);
    renderFavorites();
    updateProgress();
  }
});

/* ==== Quiz ==== */
const quizQ = [
  { q: "Which mission put the first human on the Moon?", a: "apollo 11" },
  { q: "Who was the first human in space?", a: "yuri gagarin" },
  { q: "Name the Indian mission that landed near the Moon’s south pole.", a: "chandrayaan-3" },
  { q: "Which spacecraft is currently in interstellar space?", a: "voyager 1" },
  { q: "Which telescope succeeded Hubble with infrared vision?", a: "james webb" }
];
const quizContainer = document.getElementById('quiz-container');
const startQuiz = document.getElementById('start-quiz');

function renderQuiz() {
  quizContainer.innerHTML = "";
  quizQ.forEach((item,i) => {
    const div = document.createElement('div');
    div.className = 'quiz-q';
    div.innerHTML = `
      <h4>Q${i+1}: ${item.q}</h4>
      <input type="text" id="quiz-${i}" placeholder="Your answer">
      <p class="feedback" id="quiz-fb-${i}"></p>
    `;
    quizContainer.appendChild(div);
  });
  const submitBtn = document.createElement('button');
  submitBtn.textContent = "Submit Answers";
  submitBtn.onclick = checkQuiz;
  quizContainer.appendChild(submitBtn);
}

function checkQuiz() {
  let correct = 0;
  quizQ.forEach((item,i) => {
    const val = document.getElementById(`quiz-${i}`).value.trim().toLowerCase();
    const fb = document.getElementById(`quiz-fb-${i}`);
    if (val === item.a) {
      fb.textContent = "✅ Correct!";
      correct++;
    } else {
      fb.textContent = "❌";
    }
  });
  // Save progress
  localStorage.setItem('space_quiz_score_v1', correct);
  updateProgress();
}

startQuiz.addEventListener('click', renderQuiz);

/* ==== Progress ==== */
const progressSummary = document.getElementById('progress-summary');
const progressBar = document.getElementById('progress-bar');

function updateProgress() {
  const favCount = favorites.length;
  const quizScore = parseInt(localStorage.getItem('space_quiz_score_v1') || '0', 10);
  const total = missions.length + quizQ.length;
  const done = favCount + quizScore;
  const percent = Math.round((done / total) * 100);
  progressSummary.innerHTML = `
    <p>Favorites chosen: ${favCount} / ${missions.length}</p>
    <p>Quiz correct: ${quizScore} / ${quizQ.length}</p>
    <p>Total Completion: ${percent}%</p>
  `;
  progressBar.style.width = percent + "%";
}
updateProgress();

