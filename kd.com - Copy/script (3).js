// ===========================
//  KIDS ZONE — script.js
// ===========================

/* ─── DATA (fill these in later) ─── */
const members = {
  1: { name: "Nihika",   photo: "member1_nihika.jpeg",  bio: "" },
  2: { name: "Member Two",   photo: "",  bio: "Bio coming soon. Add your member's story here — their personality, role in the group, and what makes them unique." },
  3: { name: "Member Three", photo: "",  bio: "Bio coming soon. Add your member's story here — their personality, role in the group, and what makes them unique." },
  4: { name: "Member Four",  photo: "",  bio: "Bio coming soon. Add your member's story here — their personality, role in the group, and what makes them unique." },
  5: { name: "Member Five",  photo: "",  bio: "Bio coming soon. Add your member's story here — their personality, role in the group, and what makes them unique." },
};

const movies = {
  1: { title: "Movie Title 1", poster: "", video: "" },
  2: { title: "Movie Title 2", poster: "", video: "" },
  3: { title: "Movie Title 3", poster: "", video: "" },
};

/* ─── HOW TO ADD PHOTOS, POSTERS & VIDEOS ─────────────────────────────────
   1. Place your files in the same folder as index.html (or a sub-folder).
   2. Update the paths below, e.g.:
        photo: "images/member1.jpg"
        poster: "images/poster1.jpg"
        video: "videos/movie1.mp4"
   3. Save and refresh — everything will load automatically.
──────────────────────────────────────────────────────────────────────────── */


/* ─── PARTICLE CANVAS ─── */
(function initParticles() {
  const canvas = document.getElementById("particles");
  const ctx = canvas.getContext("2d");
  let W, H, particles = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function Particle() {
    this.x = Math.random() * W;
    this.y = Math.random() * H;
    this.r = Math.random() * 1.5 + 0.3;
    this.vx = (Math.random() - 0.5) * 0.3;
    this.vy = (Math.random() - 0.5) * 0.3;
    this.alpha = Math.random() * 0.5 + 0.1;
  }

  function init() {
    resize();
    particles = [];
    const count = Math.floor((W * H) / 12000);
    for (let i = 0; i < count; i++) particles.push(new Particle());
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    // draw particles
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0, 170, 255, ${p.alpha})`;
      ctx.fill();

      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
    });

    // draw connecting lines
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(0, 170, 255, ${0.07 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", init);
  init();
  draw();
})();


/* ─── POPULATE MEMBERS ─── */
document.querySelectorAll(".member-card").forEach(card => {
  const id = card.dataset.member;
  const data = members[id];
  if (!data) return;

  // name on front & back
  card.querySelector(".member-name").textContent = data.name;
  card.querySelector(".bio-name").textContent     = data.name;
  card.querySelector(".bio-text").textContent     = data.bio;

  // photo — replace placeholder if provided
  if (data.photo) {
    const front = card.querySelector(".card-front");
    const placeholder = front.querySelector(".placeholder-photo");
    const img = document.createElement("img");
    img.src = data.photo;
    img.alt = data.name;
    img.className = "member-photo";
    img.style.cssText = "position:absolute;top:0;left:0;width:100%;height:75%;object-fit:cover;";
    placeholder.replaceWith(img);
  }

  // flip on click
  card.addEventListener("click", () => card.classList.toggle("flipped"));
});


/* ─── POPULATE MOVIES ─── */
document.querySelectorAll(".movie-card").forEach(card => {
  const id = card.dataset.movie;
  const data = movies[id];
  if (!data) return;

  card.querySelector(".movie-name").textContent = data.title;
  card.querySelector(".poster-placeholder span").textContent = data.title;

  // swap poster if provided
  if (data.poster) {
    const placeholder = card.querySelector(".poster-placeholder");
    const img = document.createElement("img");
    img.src = data.poster;
    img.alt = data.title;
    img.style.cssText = "width:100%;height:100%;object-fit:cover;";
    placeholder.innerHTML = "";
    placeholder.appendChild(img);
  }

  // open video modal on click
  card.addEventListener("click", () => openMovie(data.title, data.video));
});


/* ─── VIDEO MODAL ─── */
const modal      = document.getElementById("videoModal");
const backdrop   = document.getElementById("modalBackdrop");
const closeBtn   = document.getElementById("modalClose");
const player     = document.getElementById("moviePlayer");
const modalTitle = document.getElementById("modalTitle");

function openMovie(title, src) {
  if (!src) {
    alert("🎬 Video not added yet — update the movies data in script.js with your video file path.");
    return;
  }
  player.src = src;
  modalTitle.textContent = title;
  modal.classList.add("active");
  document.body.style.overflow = "hidden";
  player.play().catch(() => {});
}

function closeMovie() {
  modal.classList.remove("active");
  player.pause();
  player.src = "";
  document.body.style.overflow = "";
}

closeBtn.addEventListener("click", closeMovie);
backdrop.addEventListener("click", closeMovie);
document.addEventListener("keydown", e => { if (e.key === "Escape") closeMovie(); });


/* ─── NAVBAR SCROLL EFFECT ─── */
const navbar = document.querySelector(".navbar");
window.addEventListener("scroll", () => {
  navbar.style.background = window.scrollY > 40
    ? "rgba(5, 8, 16, 0.97)"
    : "rgba(5, 8, 16, 0.85)";
});


/* ─── HAMBURGER MENU ─── */
const hamburger = document.getElementById("hamburger");
const navLinks  = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("open");
  hamburger.classList.toggle("active");
});

document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    hamburger.classList.remove("active");
  });
});


/* ─── ACTIVE NAV LINK ON SCROLL ─── */
const sections = document.querySelectorAll(".section");
const navItems = document.querySelectorAll(".nav-link");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(link => link.classList.remove("active-link"));
      const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
      if (active) active.classList.add("active-link");
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => observer.observe(s));


/* ─── COUNTER ANIMATION (ABOUT STATS) ─── */
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1600;
  const step = target / (duration / 16);
  let current = 0;

  const tick = () => {
    current += step;
    if (current >= target) { el.textContent = target; return; }
    el.textContent = Math.floor(current);
    requestAnimationFrame(tick);
  };
  tick();
}

const statObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll(".stat-num").forEach(animateCounter);
      statObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const statsRow = document.querySelector(".stats-row");
if (statsRow) statObserver.observe(statsRow);


/* ─── CONTACT FORM ─── */
document.getElementById("submitBtn").addEventListener("click", () => {
  const name    = document.getElementById("name").value.trim();
  const email   = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const success = document.getElementById("formSuccess");

  if (!name || !email || !message) {
    alert("Please fill in all fields before sending.");
    return;
  }

  // For GitHub Pages (static): just show success message.
  // To wire up a real backend, replace this block with a fetch() to your API.
  success.style.display = "block";
  document.getElementById("name").value    = "";
  document.getElementById("email").value   = "";
  document.getElementById("message").value = "";

  setTimeout(() => { success.style.display = "none"; }, 5000);
});


/* ─── SCROLL-IN FADE ANIMATION ─── */
const fadeEls = document.querySelectorAll(
  ".member-card, .movie-card, .about-text-block, .stat"
);

const fadeObserver = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }, i * 80);
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

fadeEls.forEach(el => {
  el.style.opacity = "0";
  el.style.transform = "translateY(28px)";
  el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
  fadeObserver.observe(el);
});
