const canvas = document.getElementById("hero-canvas");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

const points = Array.from({ length: 60 }, () => ({
  x: Math.random() * canvas.width,
  y: Math.random() * canvas.height,
  vx: (Math.random() - 0.5) * 0.4,
  vy: (Math.random() - 0.5) * 0.4,
  r: Math.random() * 2.5 + 0.5,
}));

function animateCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  points.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = "#c9a84c";
    ctx.fill();
  });

  points.forEach((p, i) => {
    points.slice(i + 1).forEach((q) => {
      const d = Math.hypot(p.x - q.x, p.y - q.y);
      if (d < 100) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
        ctx.strokeStyle = `rgba(201, 168, 76, ${0.15 * (1 - d / 100)})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    });
  });

  requestAnimationFrame(animateCanvas);
}
animateCanvas();

function showTab(id) {
  document
    .querySelectorAll(".code-block")
    .forEach((b) => b.classList.remove("active"));
  document
    .querySelectorAll(".code-tab")
    .forEach((t) => t.classList.remove("active"));
  document.getElementById("tab-" + id).classList.add("active");
  event.target.classList.add("active");
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.08 },
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

document
  .querySelectorAll(".viz-grid .viz-card, .cards-grid .card")
  .forEach((card, i) => {
    card.style.transitionDelay = i * 0.08 + "s";
  });
