const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const pixelSize = 8;
let x = 100;
let y = 100;
let dx = 2;
let dy = 1.5;

const cake = [
  "   rrr   ",
  "  rrrrr  ",
  " rrrrrrr ",
  " ccccccc ",
  " ccccccc ",
  " ccccccc ",
];

const cup = ["      ", "  www  ", " wbbbwww", " wbbbw ww", " wwwwww"];

const smokeParticles = [];

function createSmoke() {
  const zOffsets = [
    { dx: 0, dy: 0 },
    { dx: 6, dy: -6 },
    { dx: 12, dy: 0 }
  ];
  zOffsets.forEach(offset => {
    smokeParticles.push({
      x: x + 130 + offset.dx,
      y: y - 10 + offset.dy,
      size: 12,
      alpha: 1
    });
  });
}

function drawSmoke() {
  for (let i = smokeParticles.length - 1; i >= 0; i--) {
    const p = smokeParticles[i];
    ctx.fillStyle = `rgba(255,255,255,${p.alpha})`;
    ctx.fillRect(p.x, p.y, p.size, p.size);

    p.y -= 0.7;
    p.alpha -= 0.02;
    p.x += Math.sin(p.y / 10) * 0.3;
  }
}


function drawPixels(pattern, x, y, colors) {
  for (let i = 0; i < pattern.length; i++) {
    for (let j = 0; j < pattern[i].length; j++) {
      const pixel = pattern[i][j];
      if (!colors[pixel]) continue;
      ctx.fillStyle = colors[pixel];
      ctx.fillRect(x + j * pixelSize, y + i * pixelSize, pixelSize, pixelSize);
    }
  }
}

function drawScene() {
  drawPixels(cake, x, y, { c: "#FFA500", r: "#8B4513" });
  drawPixels(cup, x + 120, y + 20, { w: "#FFFFFF", b: "#050103" });

  drawSmoke();
  createSmoke();
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawScene();

  x += dx;
  y += dy;

  if (x + 9 * pixelSize > canvas.width || x < 0) dx = -dx;
  if (y + 6 * pixelSize > canvas.height || y < 0) dy = -dy;

  requestAnimationFrame(animate);
}

animate();

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
