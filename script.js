const find = (id) => document.getElementById(id);
const wait = (ms) => new Promise((done) => setTimeout(done, ms));
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const film = find("film");

find("passenger").textContent = WORDS.passenger;
find("hiddenLine").textContent = WORDS.hiddenLine;

for (const cow of document.querySelectorAll(".cow")) {
  if (FILES.cow) cow.style.backgroundImage = `url("${FILES.cow}")`;
  else cow.classList.add("shy");
}
if (!FILES.cow) find("peek").firstElementChild.textContent = "Moo.";

FILES.poem.forEach((file, i) => {
  const page = new Image();
  page.src = file;
  page.alt = `The handwritten poem, page ${i + 1}`;
  find("poem").append(page);
});

for (const file of Object.values(FILES)) if (file.closed) for (const mouth of [file.closed, file.open]) if (mouth) new Image().src = mouth;

for (const step of FILM) if (step.painting) new Image().src = step.painting;

function drawGrain() {
  const tile = document.createElement("canvas");
  tile.width = tile.height = 160;
  const brush = tile.getContext("2d");
  const dots = brush.createImageData(160, 160);
  for (let i = 0; i < dots.data.length; i += 4) {
    dots.data[i] = dots.data[i + 1] = dots.data[i + 2] = Math.random() * 255;
    dots.data[i + 3] = 150;
  }
  brush.putImageData(dots, 0, 0);
  find("grain").style.backgroundImage = `url(${tile.toDataURL()})`;
}
drawGrain();

function goTo(scene) {
  document.body.dataset.scene = scene;
  scrollTo(0, 0);
  find(scene).focus({ preventScroll: true });
}

async function irisCut(change) {
  find("iris").classList.remove("open");
  await wait(calm ? 0 : 680);
  change();
  await wait(60);
  find("iris").classList.add("open");
}

let asleep = false;
find("mute").onpointerdown = () => { asleep = !audio || audio.state !== "running"; };
find("mute").onclick = () => {
  setMuted(asleep ? false : !muted);
  asleep = false;
  find("mute").textContent = muted ? "Sound: off" : "Sound: on";
};

async function keepDelaying() {
  const times = WORDS.departures;
  for (let i = 0; i < times.length; i++) {
    find("departs").replaceChildren(...crossOut(i ? `~${times[i - 1]}~ ${times[i]}` : times[i]));
    await wait(i ? 2000 : 1400);
  }
}
keepDelaying();

let stamps = 0;
find("ticketMain").onclick = (event) => {
  if (stub.classList.contains("torn")) return;
  startSound();
  punchSound();
  const stamp = document.createElement("p");
  stamp.className = `stamp fresh ink-${stamps % 3}`;
  stamp.lang = "de";
  stamp.textContent = WORDS.stamps[stamps % WORDS.stamps.length];
  stamp.style.left = `${event.offsetX}px`;
  stamp.style.top = `${event.offsetY}px`;
  stamp.style.rotate = `${between(-28, 28)}deg`;
  find("ticketMain").append(stamp);
  kick(find("paperTicket"), "thump");
  stamps++;
  const all = find("ticketMain").querySelectorAll(".fresh");
  if (all.length > 14) all[0].remove();
};

const stub = find("stub");
let tearFrom = null;

stub.onpointerdown = (event) => {
  stub.setPointerCapture(event.pointerId);
  tearFrom = event.clientX;
  stub.classList.add("held");
};
stub.onpointermove = (event) => {
  if (tearFrom === null) return;
  const pulled = Math.max(0, event.clientX - tearFrom);
  if (pulled > 6) find("paperTicket").classList.add("ripped");
  stub.style.transform = `translateX(${pulled * 0.5}px) rotate(${Math.min(pulled * 0.35, 40)}deg)`;
};
stub.onpointerup = (event) => {
  const pulled = Math.abs(event.clientX - tearFrom);
  tearFrom = null;
  stub.classList.remove("held");
  stub.style.transform = "";
  if (pulled > 40 || pulled < 8) tear();
};
stub.onpointercancel = () => {
  tearFrom = null;
  stub.classList.remove("held");
  stub.style.transform = "";
};
stub.onclick = (event) => { if (event.detail === 0) tear(); };

function dropScraps() {
  for (let i = 0; i < 11; i++) {
    const scrap = document.createElement("i");
    scrap.className = "scrap";
    const corners = [0, 1, 2, 3, 4].map((n) => {
      const reach = between(22, 50);
      return `${50 + Math.cos(n * 1.26) * reach}% ${50 + Math.sin(n * 1.26) * reach}%`;
    });
    scrap.style.clipPath = `polygon(${corners})`;
    scrap.style.width = scrap.style.height = `${between(8, 24)}px`;
    scrap.style.top = `${between(5, 95)}%`;
    scrap.style.setProperty("--aside", `${between(-90, 60)}px`);
    scrap.style.setProperty("--turn", `${between(-400, 400)}deg`);
    scrap.style.animationDelay = `${between(0, 0.6)}s`;
    find("paperTicket").append(scrap);
  }
}

async function tear() {
  if (stub.classList.contains("torn")) return;
  stub.classList.add("torn");
  startSound();
  cue("tear", tearSound);
  find("paperTicket").classList.add("ripped");
  if (!calm) dropScraps();
  await wait(calm ? 100 : 1300);
  find("ticket").classList.add("done");
  await wait(calm ? 0 : 900);
  startMusic();
  goTo("film");
  film.classList.add("arriving");
  play(0);
}

let current = 0;
let ready = false;
let leaving = false;
let speed = 0;
let distance = 0;
let battery = SOCIAL_BATTERY;

const step = () => FILM[current];
function next() {
  if (leaving) return;
  leaving = true;
  ready = false;
  irisCut(() => play(current + 1));
}

function crossOut(text) {
  return text.split("~").map((part, i) => {
    if (i % 2 === 0) return part;
    const word = document.createElement("s");
    word.textContent = part;
    return word;
  });
}

function showView(now) {
  for (const copy of find("view").children) {
    if (copy.getAttribute("src") !== now.painting) copy.src = now.painting;
  }
  film.style.setProperty("--light", now.light || "transparent");
}

async function play(number) {
  current = number;
  ready = leaving = false;
  hush();
  const now = step();
  film.dataset.type = now.type;
  film.classList.remove("speaking", "beat", "burn");
  setAmbience(now.ambience);
  for (const sticky of document.querySelectorAll(".sticky")) sticky.textContent = now.note || "";
  if (now.type === "arrival") find("painting").src = now.painting;
  else if (now.painting) showView(now);
  find("cardTop").textContent = now.top || "";
  find("cardTitle").replaceChildren(...crossOut(now.title || ""));
  find("cardText").textContent = (now.type === "cow" ? !FILES.cow && now.shy : now.text) || "";
  find("open").textContent = now.button || "";
  find("cardHint").textContent = now.hint || (now.type === "card" ? "Tap" : "");

  if (now.type === "card") {
    cue("boarding", chimeSound);
    await wait(1100);
    ready = true;
  }
  if (now.type === "typewriter") typeNote(now);
  if (now.type === "passenger") meet(now);
  if (now.type === "cow") {
    speed = 0;
    setTrain(0);
    stopMusic();
    cue("brake", brakeSound);
    await wait(1700);
    cue("moo", mooSound);
    await wait((clips.moo ? clips.moo.duration : 1.5) * 1000 + 1000);
    cue("boarding", chimeSound);
    await wait(1100);
    speak("cowVoice");
  }
  if (now.type === "tunnel") {
    noise(90, 1, 2.5);
    await wait(2200);
    speak("cowardVoice");
  }
  if (now.type === "countdown") {
    setTrain(0);
    for (const word of now.words) {
      find("cardTitle").textContent = word;
      film.classList.remove("beat");
      film.offsetWidth;
      film.classList.add("beat");
      tone(880, 880, 0.12, 0.12);
      await wait(1000);
    }
    play(current + 1);
  }
  if (now.type === "arrival") {
    cue("finale", playOde);
    burst(innerWidth * 0.5, innerHeight * 0.2);
    for (let i = 0; step() === now && document.body.dataset.scene === "film"; i++) {
      await wait(i < 12 ? 450 : 2200);
      if (!document.hidden && document.body.dataset.scene === "film") firework(innerWidth * between(0.12, 0.88), innerHeight * between(0.08, 0.42));
    }
  }
}

async function speak(voice) {
  film.classList.add("speaking");
  playVoice(voice);
  const now = step();
  await wait(1100);
  if (step() !== now) return;
  find("cardHint").textContent = "Tap";
  ready = true;
}

let rush = false;
let onTap = null;

const nextTap = () => new Promise((done) => (onTap = done));

const traveller = find("traveller");
let chatting = false;

function kick(element, name) {
  element.classList.remove(name);
  element.offsetWidth;
  element.classList.add(name);
}

const CHAOS = ["zoom", "shake", "tilt", "shout", "bow", "flicker", "burn"];
function unleash(line) {
  film.classList.remove(...CHAOS);
  const wanted = (line.chaos || "").split(" ").filter(Boolean);
  for (const name of wanted) kick(film, name);
  if (wanted.includes("zoom") && !line.quiet) cue("zoom", zoomSound);
  if (wanted.includes("shake")) { cue("shake", shakeSound); wearAndTear(); }
  find("talk").style.rotate = `${between(-1.1, 1.1)}deg`;
  if (line.sound) cue(line.sound);

  const actor = find("actor");
  actor.className = "actor";
  if (line.act) kick(actor, line.act);
  actor.classList.toggle("dressed", Boolean(line.wear));
  if (line.wear) find("wearing").src = `doodles/${line.wear}.webp`;
  if (line.pop) throwThings(line.pop, "pop", 4);
  if (line.rain) throwThings(line.rain, "rain", 26);
}

let rattles = 0;
function wearAndTear() {
  rattles++;
  if (rattles !== 2) return;
  find("curtain").classList.add("broken");
  noise(300, 0.6, 0.25);
}
function repairs() {
  if (!find("curtain").classList.contains("broken")) return;
  find("curtain").classList.replace("broken", "taped");
  find("tape").classList.add("stuck");
}
async function sneakPast(now) {
  await wait(between(3500, 7000));
  if (step() !== now) return;
  kick(find("sneaky"), now.id === "starer" ? "peeking" : "running");
}
find("sneaky").onanimationend = () => find("sneaky").classList.remove("running", "peeking");

const FOOD = ["bowl", "shrimp", "mango", "chili"];
function throwThings(what, way, count) {
  if (calm) return;
  for (let i = 0; i < count; i++) {
    const thing = new Image();
    const name = what === "food" ? FOOD[i % FOOD.length] : what;
    thing.src = `doodles/thing-${name}.webp`;
    thing.className = way;
    if (way === "pop") {
      const side = i % 2 ? 1 : -1;
      thing.style.left = `${50 + side * between(20, 36)}%`;
      thing.style.top = `${between(17, 38)}%`;
      thing.style.animationDelay = `${i * 0.13}s`;
    } else {
      thing.style.left = `${between(2, 98)}%`;
      thing.style.animationDelay = `${between(0, what === "potato" ? 14 : 1.8)}s`;
      thing.style.animationDuration = `${between(1, 1.9)}s`;
    }
    thing.style.setProperty("--turn", `${between(-40, 40)}deg`);
    thing.onanimationend = () => thing.remove();
    find("things").append(thing);
  }
}

async function sayOut(element, text, silent, fast, stubborn = []) {
  rush = false;
  const letters = Array.from(text);
  const outbursts = [...stubborn];
  let yells = 0;
  const stride = fast ? 4 : 1;
  const pace = fast && speaking ? Math.max(42, speaking.buffer.duration * 1000 * stride / letters.length) : 42;
  for (let i = 1; i <= letters.length && !calm; i += stride) {
    if (rush) {
      if (!outbursts.length) break;
      rush = false;
      letters.splice(i, 0, ...`\n\n${outbursts.shift()}\n\n`);
      yells++;
      if (silent && clips[`yell${yells}`]) sendVoice(audio, `yell${yells}`, volume);
      else playVoice(`yell${yells}`);
      kick(film, "shake");
      cue("shake", shakeSound);
      throwThings("anger", "pop", 4);
    }
    element.textContent = letters.slice(0, i).join("");
    element.scrollTop = element.scrollHeight;
    if (!silent && !speaking && i % 2) typeSound();
    await wait(!fast && letters[i - 1] === "." ? 260 : pace);
  }
  element.textContent = letters.join("");
  element.scrollTop = element.scrollHeight;
}

function setBattery(percent) {
  battery = percent;
  find("batteryFill").style.width = `${battery}%`;
  find("batteryText").textContent = `${battery}%`;
  film.classList.toggle("low", battery <= 20);
}
setBattery(battery);

function moodSwing(forced) {
  const old = battery;
  let percent = forced;
  while (percent === undefined || (forced === undefined && Math.abs(percent - old) < 25)) percent = Math.ceil(Math.random() * 100);
  setBattery(percent);
  const colder = percent < old;
  const [, ...words] = MOODS.find(([limit]) => percent <= limit);
  find("mood").textContent = `${colder ? "-" : "+"}${Math.abs(percent - old)}%  ${words[Math.floor(Math.random() * words.length)]}`;
  film.classList.toggle("cold", colder);
  if (colder) cue("drain", drainSound);
  else if (percent > 80 && clips.wow) playClip("wow");
  else cue("charge", chargeSound);
  kick(film, "drained");
}

function askHer(replies) {
  return new Promise((done) => {
    find("replies").replaceChildren(...replies.map((reply) => {
      const button = document.createElement("button");
      button.textContent = reply[0];
      const excuses = [...(reply.find((part) => part.runs)?.runs || [])];
      button.onclick = () => {
        if (!excuses.length) return done(reply);
        button.textContent = excuses.shift();
        pokeSound();
        if (excuses.length) button.style.translate = `${between(-45, 45)}px ${between(-190, -70)}px`;
        else button.style.translate = "";
      };
      return button;
    }));
  });
}

async function happen(now, event, voice) {
  if (typeof event === "string") event = { text: event };
  find("speaker").textContent = event.them ? event.name || now.name : event.you ? "You" : "";
  find("replies").textContent = find("means").textContent = "";
  unleash(event);
  const hasVoice = event.them ? playVoice(voice) : event.you ? playVoice("what") : false;
  chatting = Boolean(event.them);
  await sayOut(find("say"), event.them || event.you || event.text, hasVoice || !event.them, event.fast, event.stubborn);
  chatting = false;
  find("means").textContent = event.means || "";
}

function offerTap() {
  const hint = document.createElement("p");
  hint.className = "tap";
  hint.textContent = "Tap";
  find("replies").replaceChildren(hint);
  return nextTap();
}

async function meet(now) {
  repairs();
  sneakPast(now);
  const drawing = FILES[now.id];
  find("mouthClosed").src = drawing.closed || "data:,";
  find("mouthOpen").src = drawing.open || drawing.closed || "data:,";
  find("standIn").textContent = drawing.closed ? "" : `your drawing: ${now.id}`;
  traveller.className = `passenger ${now.id}`;
  traveller.classList.toggle("undrawn", !drawing.closed);
  traveller.style.setProperty("--closer", 0);
  for (const part of ["say", "means", "replies"]) find(part).textContent = "";
  find("speaker").textContent = now.name;
  kick(traveller, "enter");
  find("actor").className = "actor";
  find("things").replaceChildren();
  if (now.enter) cue(now.enter, enterSound);
  else if (now.id !== "starer") cue("enter", enterSound);
  await wait(1100);

  for (const [i, line] of now.lines.entries()) {
    traveller.style.setProperty("--closer", i);
    find("speaker").textContent = now.name;
    find("means").textContent = find("replies").textContent = "";
    unleash(line);
    const hasVoice = playVoice(now.id + (i + 1));
    chatting = now.id !== "starer";
    await sayOut(find("say"), line.say, hasVoice || now.id === "starer");
    chatting = false;
    find("means").textContent = line.means;
    await wait(350);

    const reply = await askHer(line.replies);
    hush();
    const forced = reply.find((part) => typeof part === "number");
    const events = reply.slice(1).filter((part) => part !== forced && !part.runs);
    moodSwing(forced);
    const voice = now.id + (i + 1) + "ab"[line.replies.indexOf(reply)];
    for (const event of events) {
      await happen(now, event, voice);
      if (FILM[current + 1].type === "cow" && i === now.lines.length - 1) {
        await wait(250);
        return play(current + 1);
      }
      await offerTap();
      hush();
    }
    film.classList.remove(...CHAOS);
  }

  if (now.leaves) {
    cue("leave", leaveSound);
    kick(traveller, "walk-off");
    await happen(now, now.leaves);
    await offerTap();
    return play(current + 1);
  }
  if (FILM[current + 1].type !== "passenger") return next();
  cue("leave", leaveSound);
  kick(traveller, "exit");
  await wait(420);
  play(current + 1);
}

traveller.addEventListener("animationend", (event) => { if (event.animationName === "boing") traveller.classList.remove("poked"); });

function moveMouth(time) {
  const open = speaking ? loudness() > 0.035 : chatting && time % 240 < 120;
  traveller.classList.toggle("mouth-open", open);
}

let hurry = 0;
const keys = {};

const KEY_ROWS = [
  [655, 203, ["\u00a5\u00a3", "\"2", "#3", "$4", "%5", "_6", "&7", "'8", "(9", ")0", "*-", "+="]],
  [730, 233, ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P", "\u00bc\u00bd"]],
  [797, 246, ["A", "S", "D", "F", "G", "H", "J", "K", "L", ":;", "@\u00a2"]],
  [861, 275, ["Z", "X", "C", "V", "B", "N", "M", "',", ":.", "?/"]],
];
function addKey(label, x, y, look) {
  const key = document.createElement("i");
  key.className = look || "";
  key.style.left = `calc(var(--u) * ${x - 65})`;
  key.style.top = `calc(var(--u) * ${y - 235})`;
  key.innerText = Array.from(label).join("\n");
  for (const letter of label) keys[letter] = key;
  find("keys").append(key);
  return key;
}
for (const [y, start, labels] of KEY_ROWS) {
  labels.forEach((label, i) => addKey(label, start + i * 61.4, y, label.length > 1 ? "two" : ""));
}
addKey("\u2194", 152, 720);
addKey("\u2192", 914, 716);
addKey("", 170, 792);
addKey("", 188, 861, "big");
addKey("", 905, 861, "big");
keys[" "] = addKey("", 547, 926, "space");

function slideTo(mark) {
  const sheet = find("sheet").getBoundingClientRect();
  const across = (mark.getBoundingClientRect().left - sheet.left) / sheet.width;
  const slide = (0.5 - across) * 0.16 * sheet.width;
  for (const part of find("typewriter").querySelectorAll(".sheet, .carriage")) part.style.transform = `translateX(${slide}px)`;
}

let lineTop = 0;
async function strike(letter, mark) {
  const key = keys[letter.toUpperCase()];
  if (key) { key.classList.add("down"); setTimeout(() => key.classList.remove("down"), 90); }
  keySound();

  const top = mark.closest(".mistake") ? mark.closest(".mistake").offsetTop : mark.offsetTop;
  if (top > lineTop + 12) { cue("bell", bellSound); lineTop = top; }
  slideTo(mark);
  if (letter !== " ") {
    find("typebar").style.setProperty("--from", `${between(-65, 65)}deg`);
    kick(find("typebar"), "hit");
  }

  if (hurry > 0) { hurry--; await wait(18); }
  else await wait(letter === " " ? between(100, 190) : between(60, 165));
}

function inkLetter(letter) {
  const mark = document.createElement("span");
  mark.textContent = letter;
  mark.style.cssText = `top:${between(-1.2, 1.2)}px; opacity:${between(0.68, 1)}`;
  return mark;
}

async function typeNote(now) {
  const sheet = find("sheet");
  sheet.textContent = "";
  find("typeHint").textContent = "Tap to help it type";
  hurry = lineTop = 0;
  await wait(900);
  for (const part of now.text.split(/[{}]/)) {
    const [wrong, right] = part.includes("|") ? part.split("|") : ["", part];
    if (wrong) {
      const mistake = document.createElement("span");
      mistake.className = "mistake";
      sheet.append(mistake);
      for (const letter of wrong) {
        const mark = inkLetter(letter);
        mistake.append(mark);
        await strike(letter, mark);
        if (step() !== now) return;
      }
      await wait(hurry > 0 ? 60 : 380);
      for (const mark of [...mistake.children].reverse()) {
        slideTo(mark);
        noise(1500, 0.12, 0.02);
        await wait(hurry > 0 ? 10 : 45);
      }
      const dashes = document.createElement("span");
      dashes.className = "dashes";
      mistake.append(dashes);
      for (const _ of wrong) {
        const dash = inkLetter("-");
        dashes.append(dash);
        await strike("-", dash);
        if (step() !== now) return;
      }
      if (right) sheet.append(" ");
      await wait(hurry > 0 ? 20 : 220);
    }
    for (const letter of right) {
      if (step() !== now) return;
      const mark = letter === " " ? document.createTextNode(" ") : inkLetter(letter);
      sheet.append(mark);
      await strike(letter, mark.nodeType === 3 ? sheet.lastElementChild : mark);
    }
  }
  cue("bell", bellSound);
  await wait(500);
  if (step() !== now) return;
  find("typeHint").textContent = "Tap to ride on";
  ready = true;
}

let before = performance.now();
let lastWheel = 0;
function tick(time) {
  const seconds = Math.max(0, Math.min((time - before) / 1000, 0.05));
  before = time;

  if (document.body.dataset.scene === "film" && ["passenger", "tunnel"].includes(step().type)) {
    speed += (1 - speed) * seconds * 1.2;
    distance += speed * seconds;
    setTrain(speed);
    const view = find("view");
    const pair = view.offsetWidth / 3;
    if (!calm && pair) {
      view.style.transform = `translate3d(${-((distance * 120) % pair)}px, 0, 0)`;
      find("pole").style.transform = `translateX(${500 - ((distance * 900) % 2900)}px)`;
    }
    if (distance - lastWheel > 1.1) { lastWheel = distance; if (!clips.train) wheelSound(); }
  }
  moveMouth(time);
  moveBits(seconds);
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);

function press() {
  if (step().type === "typewriter" && !ready) hurry += 5;
  if (step().type === "passenger") {
    rush = true;
    if (onTap) { const go = onTap; onTap = null; go(); }
  }
  if (!ready) return;
  if (step().type === "cow") play(current + 1);
  else if (step().type !== "arrival") next();
}
film.onclick = (event) => {
  if (event.target.closest("button")) return;
  if (event.target.closest("#traveller")) { kick(traveller, "poked"); pokeSound(); }
  const now = step();
  press();
  if (now === step() && now.type === "arrival") firework(event.clientX, Math.min(event.clientY, innerHeight * 0.55));
};
addEventListener("keydown", (event) => {
  if (document.body.dataset.scene !== "film" || event.repeat || event.target.closest("button")) return;
  if (event.key !== " " && event.key !== "Enter") return;
  event.preventDefault();
  press();
});

find("open").onclick = () => irisCut(arrive);

const cover = find("cover");
const brush = cover.getContext("2d", { willReadFrequently: true });
let last = null;
let found = false;

async function arrive() {
  goTo("letter");
  bits = [];
  stopFireworks();
  setTrain(0);
  coverSecret();
  find("paper").classList.add("unfolding");
  for (const pause of [300, 1100, 1000]) { await wait(pause); noise(2600, 0.25, 0.3); }
  await wait(1200);
  find("paper").classList.remove("unfolding");
}

function coverSecret() {
  const sharpness = devicePixelRatio || 1;
  cover.width = cover.clientWidth * sharpness;
  cover.height = cover.clientHeight * sharpness;
  brush.scale(sharpness, sharpness);
  brush.fillStyle = "white";
  brush.fillRect(0, 0, cover.clientWidth, cover.clientHeight);
  brush.globalCompositeOperation = "destination-out";
  brush.lineWidth = 46;
  brush.lineCap = "round";
  brush.shadowColor = "black";
  brush.shadowBlur = 16 * sharpness;
}

function rub(event) {
  if (!last) return;
  const here = { x: event.offsetX, y: event.offsetY };
  brush.beginPath();
  brush.moveTo(last.x, last.y);
  brush.lineTo(here.x, here.y);
  brush.stroke();
  last = here;
}

function shareRubbed() {
  const pixels = brush.getImageData(0, 0, cover.width, cover.height).data;
  let clear = 0, total = 0;
  for (let i = 3; i < pixels.length; i += 160) {
    total++;
    if (pixels[i] < 128) clear++;
  }
  return clear / total;
}

async function revealAll() {
  if (found) return;
  found = true;
  find("letter").classList.add("found");
  setTimeout(() => cue("moo", mooSound), 5000);
  await wait(3500);
  find("travel").classList.add("here");
  find("travel").scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "nearest" });
  find("peek").classList.add("here");
}

history.scrollRestoration = "manual";
find("travelButton").onclick = async () => {
  find("travelButton").disabled = true;
  tone(180, 1400, 0.12, 1.3);
  noise(900, 0.4, 1.3);
  find("letter").classList.add("rewinding");
  await wait(calm ? 0 : 900);
  await irisCut(() => location.reload());
};

cover.onpointerdown = (event) => {
  cover.setPointerCapture(event.pointerId);
  last = { x: event.offsetX, y: event.offsetY };
  rub(event);
};
cover.onpointermove = rub;
cover.onpointerup = cover.onpointercancel = () => {
  last = null;
  if (shareRubbed() > 0.4) revealAll();
};
find("reveal").onclick = revealAll;

let width = innerWidth;
addEventListener("resize", () => {
  if (innerWidth === width) return;
  width = innerWidth;
  if (document.body.dataset.scene === "letter" && !found) coverSecret();
});
