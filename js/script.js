const tree = document.getElementById("tree");
const toggle = document.getElementById("toggle");
const colors = ["#ff6b6b", "#ffd43b", "#4dabf7", "#ff922b", "#f783ac"];

const coords = [
  [126, 75], [105, 102], [148, 106],
  [88, 145], [130, 138], [168, 150],
  [70, 198], [112, 188], [154, 195], [192, 205],
  [54, 248], [98, 240], [138, 252], [178, 242], [212, 255]
];

const canvas = document.getElementById("snow");
const ctx = canvas.getContext("2d");

let width, height, flakes;

function initSnow() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
  flakes = Array.from({ length: 120 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 3 + 1.5,
    speed: Math.random() * 1.2 + 0.5,
    drift: Math.random() * 0.6 - 0.3
  }));
}

function drawSnow() {
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
  ctx.beginPath();

  for (const f of flakes) {
    ctx.moveTo(f.x, f.y);
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);

    f.y += f.speed;
    f.x += f.drift;

    if (f.y > height) {
      f.y = -5;
      f.x = Math.random() * width;
    }
    if (f.x > width) f.x = 0;
    if (f.x < 0) f.x = width;
  }

  ctx.fill();
  requestAnimationFrame(drawSnow);
}

window.addEventListener("resize", initSnow);
initSnow();
drawSnow();


coords.forEach(([x, y], i) => {
  const bulb = document.createElement("span");
  const color = colors[i % colors.length];
  bulb.className = "light";
  bulb.style.left = `${x}px`;
  bulb.style.top = `${y}px`;
  bulb.style.background = color;
  bulb.style.boxShadow = `0 0 12px ${color}`;
  bulb.style.animationDelay = `${(i * 0.18).toFixed(2)}s`;
  tree.appendChild(bulb);
});

toggle.addEventListener("click", () => {
  const isOff = tree.classList.toggle("off");
  toggle.textContent = isOff ? "Encender luces" : "Apagar luces";
});

const reloj = document.getElementById("reloj");
const targetYear = new Date().getFullYear() + 1;
const meta = new Date(targetYear, 0, 1).getTime();

function actualizarCuentaAtras() {
  const diff = Math.max(0, meta - Date.now());

  if (diff === 0) {
    reloj.textContent = `¡FELIZ ${targetYear}!`;
    clearInterval(timer);
    return;
  }

  reloj.textContent = `${Math.floor(diff / 864e5)}d ${Math.floor(diff / 36e5) % 24}h ${Math.floor(diff / 6e4) % 60}m ${Math.floor(diff / 1e3) % 60}s`;
}

const timer = setInterval(actualizarCuentaAtras, 1000);
actualizarCuentaAtras();