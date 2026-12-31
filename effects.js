const sparks = document.getElementById("sparks");
const paint = sparks.getContext("2d");
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const between = (low, high) => low + Math.random() * (high - low);
let bits = [];
let dirty = false;

function sizeSparks() {
  const sharpness = Math.min(devicePixelRatio || 1, 2);
  sparks.width = innerWidth * sharpness;
  sparks.height = innerHeight * sharpness;
  paint.setTransform(sharpness, 0, 0, sharpness, 0, 0);
}
sizeSparks();
addEventListener("resize", sizeSparks);

function softCloud(colour) {
  const cloud = document.createElement("canvas");
  cloud.width = cloud.height = 128;
  const brush = cloud.getContext("2d");
  const fade = brush.createRadialGradient(64, 64, 0, 64, 64, 64);
  fade.addColorStop(0, `rgb(${colour} / 1)`);
  fade.addColorStop(0.5, `rgb(${colour} / 0.4)`);
  fade.addColorStop(1, `rgb(${colour} / 0)`);
  brush.fillStyle = fade;
  brush.fillRect(0, 0, 128, 128);
  return cloud;
}
const GLOW = softCloud("255 200 120");

function addBit(bit) {
  if (still || bits.length > 700) return;
  bit.full = bit.life;
  bits.push(bit);
}

const FIREWORK_COLOURS = ["255 196 92", "255 236 196", "236 74 52", "150 190 255"];

function firework(x, y) {
  const climb = 0.75;
  addBit({ look: "spark", colour: "255 220 160", x, y: innerHeight, vx: 0, vy: (y - innerHeight) / climb, width: 2.5, life: climb, end: () => burst(x, y) });
}

function burst(x, y) {
  fireworkSound();
  addBit({ look: "cloud", image: GLOW, x, y, vx: 0, vy: 0, size: innerHeight * 0.5, grow: 200, fade: 0.55, life: 0.5, shine: true });
  const colour = FIREWORK_COLOURS[Math.floor(Math.random() * FIREWORK_COLOURS.length)];
  const reach = between(190, 330);
  for (let i = 0; i < 80; i++) {
    const angle = between(0, 2 * Math.PI);
    const push = reach * Math.sqrt(between(0.15, 1));
    addBit({ look: "spark", colour: i % 6 ? colour : "255 250 235", x, y, vx: Math.cos(angle) * push, vy: Math.sin(angle) * push, pull: 85, drag: 1.1, width: between(1.4, 2.8), life: between(1.1, 2.3) });
  }
}

function moveBits(seconds) {
  if (!bits.length && !dirty) return;
  paint.clearRect(0, 0, innerWidth, innerHeight);
  dirty = bits.length > 0;
  const finished = [];

  for (const bit of bits) {
    bit.life -= seconds;
    if (bit.life <= 0) { if (bit.end) finished.push(bit.end); continue; }
    const slow = 1 - (bit.drag || 0) * seconds;
    bit.vx *= slow;
    bit.vy = bit.vy * slow + (bit.pull || 0) * seconds;
    bit.x += bit.vx * seconds;
    bit.y += bit.vy * seconds;
    const left = bit.life / bit.full;

    paint.globalCompositeOperation = bit.look === "spark" || bit.shine ? "lighter" : "source-over";
    if (bit.look === "cloud") {
      bit.size += bit.grow * seconds;
      paint.globalAlpha = left * bit.fade;
      paint.drawImage(bit.image, bit.x - bit.size, bit.y - bit.size, bit.size * 2, bit.size * 2);
    } else if (bit.look === "spark") {
      paint.globalAlpha = Math.min(1, left * 1.6);
      paint.strokeStyle = `rgb(${bit.colour})`;
      paint.lineWidth = bit.width;
      paint.beginPath();
      paint.moveTo(bit.x, bit.y);
      paint.lineTo(bit.x - bit.vx * 0.12, bit.y - bit.vy * 0.12);
      paint.stroke();
    } else {
      paint.globalAlpha = Math.min(1, left * 2);
      paint.fillStyle = "#e6d8b4";
      paint.save();
      paint.translate(bit.x, bit.y);
      paint.rotate(bit.spin * bit.life);
      paint.fillRect(-bit.size / 2, -bit.size / 2, bit.size, bit.size * 0.7);
      paint.restore();
    }
  }
  paint.globalAlpha = 1;
  bits = bits.filter((bit) => bit.life > 0);
  finished.forEach((end) => end());
}
