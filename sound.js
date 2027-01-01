let audio;
let volume;
let effects;
let muted = false;
const clips = {};
const leads = {};
const levels = {};

function startSound() {
  if (audio) return;
  const Machine = window.AudioContext || window.webkitAudioContext;
  if (!Machine) return;
  audio = new Machine();
  volume = audio.createGain();
  volume.gain.value = muted ? 0 : 1;
  volume.connect(audio.destination);
  effects = audio.createGain();
  effects.connect(volume);
  audio.resume();
}

const silence = new Audio();
function wakeSound() {
  startSound();
  if (!audio) return;
  if (audio.state !== "running") audio.resume().catch(() => {});
  if (navigator.audioSession) navigator.audioSession.type = "playback";
  else if (/iPhone|iPad|iPod/.test(navigator.userAgent) && silence.paused) {
    silence.src = silence.src || silentFile();
    silence.loop = true;
    silence.play().catch(() => {});
  }
}
function silentFile() {
  const bytes = new Uint8Array(44 + 8000).fill(128);
  const view = new DataView(bytes.buffer);
  const write = (at, text) => [...text].forEach((letter, i) => (bytes[at + i] = letter.charCodeAt(0)));
  write(0, "RIFF"); view.setUint32(4, 36 + 8000, true); write(8, "WAVEfmt ");
  view.setUint32(16, 16, true); view.setUint16(20, 1, true); view.setUint16(22, 1, true);
  view.setUint32(24, 8000, true); view.setUint32(28, 8000, true); view.setUint16(32, 1, true); view.setUint16(34, 8, true);
  write(36, "data"); view.setUint32(40, 8000, true);
  return URL.createObjectURL(new Blob([bytes], { type: "audio/wav" }));
}
for (const tap of ["pointerup", "touchend", "click", "keydown"]) document.addEventListener(tap, wakeSound, true);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) silence.pause();
  else if (audio) wakeSound();
});

function setMuted(value) {
  muted = value;
  if (audio) volume.gain.value = muted ? 0 : 1;
}

function fadingKnob(loud, seconds) {
  const knob = audio.createGain();
  knob.gain.setValueAtTime(loud, audio.currentTime);
  knob.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + seconds);
  knob.connect(effects);
  return knob;
}

function noise(pitch, loud, seconds) {
  if (!audio) return;
  const length = Math.ceil(audio.sampleRate * seconds);
  const buffer = audio.createBuffer(1, length, audio.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;

  const source = audio.createBufferSource();
  source.buffer = buffer;
  const filter = audio.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = pitch;
  source.connect(filter).connect(fadingKnob(loud, seconds));
  source.start();
}

function tone(from, to, loud, seconds) {
  if (!audio) return;
  const hum = audio.createOscillator();
  hum.frequency.setValueAtTime(from, audio.currentTime);
  hum.frequency.exponentialRampToValueAtTime(to, audio.currentTime + seconds);
  hum.connect(fadingKnob(loud, seconds));
  hum.start();
  hum.stop(audio.currentTime + seconds);
}

const typeSound = () => noise(1800 + Math.random() * 900, 0.35, 0.04);
const punchSound = () => { noise(700, 1, 0.09); tone(160, 60, 0.4, 0.12); };
const wheelSound = () => { noise(130, 0.7, 0.12); setTimeout(() => noise(110, 0.6, 0.12), 150); };
const brakeSound = () => { tone(2600, 1500, 0.07, 1.1); noise(3200, 0.3, 1.1); };
const chimeSound = () => [659, 523, 392].forEach((note, i) => setTimeout(() => tone(note, note, 0.16, 1), i * 260));

const whistleSound = () => { [523, 622, 784].forEach((note) => tone(note * 0.97, note, 0.09, 1.3)); noise(2400, 0.25, 1.1); };
const bellSound = () => { tone(2093, 2093, 0.16, 1.1); tone(4186, 4186, 0.04, 0.6); };
const tearSound = () => noise(4200, 0.8, 0.35);
const boomSound = () => { noise(75, 1, 0.7); noise(2200, 0.12, 0.9); };
const mooSound = () => { tone(175, 118, 0.3, 1.5); tone(350, 236, 0.1, 1.4); };

const Unpacker = window.OfflineAudioContext || window.webkitOfflineAudioContext;
const unpacker = Unpacker && new Unpacker(1, 1, 44100);
async function loadSounds() {
  if (!unpacker) return;
  for (const step of FILM) for (const line of step.lines || []) if (line.sound) SOUNDS[line.sound] = line.sound;
  await loadClip("tear");
  for (const name of Object.keys(SOUNDS)) if (name !== "tear") loadClip(name);
}
loadSounds();

async function loadClip(name, tries = 3) {
  if (!SOUNDS[name]) return;
  try {
    const parts = await Promise.all([SOUNDS[name]].flat().map(async (path) => {
      const file = await fetch(path);
      return unpacker.decodeAudioData(await file.arrayBuffer());
    }));
    clips[name] = parts.length > 1 ? join(parts) : parts[0];
    const wave = clips[name].getChannelData(0);
    leads[name] = Math.max(0, wave.findIndex((value) => Math.abs(value) > 0.02) / clips[name].sampleRate - 0.01);
    levels[name] = howLoud(wave);
    if (name === "music" && wantsMusic) startMusic();
  } catch (problem) {
    if (tries > 1) return setTimeout(() => loadClip(name, tries - 1), 1500);
    console.warn("Could not load the sound", SOUNDS[name], problem);
  }
}

function join(parts) {
  const rate = parts[0].sampleRate;
  const breath = new Float32Array(rate * 0.18);
  const pieces = parts.flatMap((part, i) => {
    const wave = part.getChannelData(0);
    const loud = (value) => Math.abs(value) > 0.02;
    const from = Math.max(0, wave.findIndex(loud) - rate * 0.03);
    let to = wave.length;
    while (to > from && !loud(wave[to - 1])) to--;
    const words = wave.slice(from, to + rate * 0.06);
    return i ? [breath, words] : [words];
  });
  const whole = unpacker.createBuffer(1, pieces.reduce((sum, piece) => sum + piece.length, 0), rate);
  let at = 0;
  for (const piece of pieces) {
    whole.copyToChannel(piece, 0, at);
    at += piece.length;
  }
  return whole;
}

function cue(name, madeByCode) {
  if (!audio) return;
  if (clips[name]) playClip(name);
  else if (madeByCode) madeByCode();
}

function playClip(name, loop = false) {
  const source = audio.createBufferSource();
  const knob = audio.createGain();
  source.buffer = clips[name];
  source.loop = loop;
  knob.gain.value = LOUDNESS[name] ?? 1;
  source.connect(knob).connect(effects);
  source.start(0, loop ? 0 : leads[name]);
  return { source, knob };
}

let lastHit = -1;
function keySound() {
  if (!audio) return;
  if (!clips.key) return typeSound();
  const hits = Math.max(1, Math.round(clips.key.duration / 0.3));
  let hit = Math.floor(Math.random() * hits);
  if (hit === lastHit) hit = (hit + 1) % hits;
  lastHit = hit;
  const source = audio.createBufferSource();
  source.buffer = clips.key;
  source.playbackRate.value = 0.97 + Math.random() * 0.06;
  source.connect(effects);
  source.start(0, hit * 0.3, 0.29);
}

let wantsMusic = false;
let music = null;
function startMusic() {
  wantsMusic = true;
  if (audio && clips.music && !music) music = playClip("music", true);
}
function stopMusic() {
  wantsMusic = false;
  if (music) music.source.stop();
  music = null;
}

let engine = null;
function setTrain(speed) {
  if (!audio || !clips.train) return;
  if (!engine) {
    engine = playClip("train", true);
    engine.source.loopStart = 0.4;
    engine.source.loopEnd = 5.7;
  }
  engine.knob.gain.value = speed * (LOUDNESS.train ?? 1);
}

const ODE = [
  [330, 1], [330, 1], [349, 1], [392, 1], [392, 1], [349, 1], [330, 1], [294, 1],
  [262, 1], [262, 1], [294, 1], [330, 1], [330, 1.5], [294, 0.5], [294, 2],
  [330, 1], [330, 1], [349, 1], [392, 1], [392, 1], [349, 1], [330, 1], [294, 1],
  [262, 1], [262, 1], [294, 1], [330, 1], [294, 1.5], [262, 0.5], [262, 4],
];

function playOde() {
  const beat = 0.52;
  let at = 0;
  for (const [pitch, beats] of ODE) {
    setTimeout(() => {
      const length = beats * beat * 1.7;
      tone(pitch, pitch, 0.13, length);
      tone(pitch * 2, pitch * 2, 0.045, length);
      tone(pitch / 2, pitch / 2, 0.11, length);
    }, at * 1000);
    at += beats * beat;
  }
}

const enterSound = () => { noise(900, 0.5, 0.18); setTimeout(() => { noise(120, 1, 0.2); tone(110, 50, 0.4, 0.2); }, 230); };
const leaveSound = () => noise(1500, 0.4, 0.3);
const zoomSound = () => { tone(180, 900, 0.12, 0.22); noise(2600, 0.25, 0.22); };
const shakeSound = () => [0, 70, 140, 210].forEach((ms) => setTimeout(() => noise(220, 0.7, 0.07), ms));
const drainSound = () => tone(520, 190, 0.12, 0.35);
const chargeSound = () => [440, 554, 659, 880].forEach((note, i) => setTimeout(() => tone(note, note, 0.1, 0.16), i * 75));

function howLoud(wave) {
  let sum = 0, count = 0;
  for (let i = 0; i + 1000 <= wave.length; i += 1000) {
    let piece = 0;
    for (let k = i; k < i + 1000; k++) piece += wave[k] * wave[k];
    if (piece / 1000 > 0.015 * 0.015) { sum += piece / 1000; count++; }
  }
  return count ? Math.sqrt(sum / count) : 0;
}

const VOICE_LOUDNESS = 0.3;
function sendVoice(machine, name, exit) {
  const source = machine.createBufferSource();
  source.buffer = clips[name];
  const knob = machine.createGain();
  knob.gain.value = Math.min(8, VOICE_LOUDNESS / (levels[name] || VOICE_LOUDNESS)) * (LOUDNESS[name] ?? 1);
  const squeezer = machine.createDynamicsCompressor();
  squeezer.threshold.value = -14;
  squeezer.ratio.value = 14;
  squeezer.attack.value = 0.002;
  squeezer.release.value = 0.15;
  const last = machine.createGain();
  last.gain.value = 0.5;
  const ceiling = machine.createWaveShaper();
  ceiling.curve = Float32Array.from({ length: 1025 }, (_, i) => Math.tanh((i / 512 - 1) * 2.2) * 0.95);
  source.connect(knob);
  (RADIO.includes(name) ? cabinSpeaker(machine, knob, source) : knob).connect(squeezer).connect(last).connect(ceiling).connect(exit);
  source.start(0, leads[name]);
  return source;
}

function cabinSpeaker(machine, voice, source) {
  const filter = (type, pitch) => {
    const part = machine.createBiquadFilter();
    part.type = type;
    part.frequency.value = pitch;
    return part;
  };
  const crunch = machine.createWaveShaper();
  crunch.curve = Float32Array.from({ length: 1025 }, (_, i) => Math.tanh((i / 512 - 1) * 5) * 0.6);
  const exit = machine.createGain();
  voice.connect(filter("highpass", 500)).connect(filter("highpass", 500)).connect(crunch)
    .connect(filter("lowpass", 2900)).connect(filter("lowpass", 2900)).connect(exit);

  const static_ = machine.createBufferSource();
  static_.buffer = machine.createBuffer(1, machine.sampleRate, machine.sampleRate);
  static_.buffer.getChannelData(0).forEach((_, i, data) => (data[i] = Math.random() * 2 - 1));
  static_.loop = true;
  const hiss = machine.createGain();
  hiss.gain.value = 0.035;
  static_.connect(filter("bandpass", 1900)).connect(hiss).connect(exit);
  static_.start();
  source.addEventListener("ended", () => static_.stop());
  return exit;
}

let ear = null;
let speaking = null;
function playVoice(name) {
  hush();
  if (!audio || !clips[name]) return false;
  ear = ear || audio.createAnalyser();
  ear.fftSize = 512;
  speaking = sendVoice(audio, name, volume);
  speaking.connect(ear);
  const mine = speaking;
  mine.addEventListener("ended", () => { if (speaking === mine) hush(); });
  effects.gain.setTargetAtTime(0.4, audio.currentTime, 0.04);
  return true;
}
function hush() {
  if (!speaking) return;
  speaking.stop();
  speaking = null;
  effects.gain.setTargetAtTime(1, audio.currentTime, 0.15);
}
function loudness() {
  if (!speaking) return 0;
  const wave = new Float32Array(ear.fftSize);
  ear.getFloatTimeDomainData(wave);
  return Math.sqrt(wave.reduce((sum, value) => sum + value * value, 0) / wave.length);
}

let ambience = null;
function setAmbience(name) {
  if (ambience) ambience.source.stop();
  ambience = audio && clips[name] ? playClip(name, true) : null;
}

let bangs = null;
function fireworkSound() {
  if (!audio || bangs) return;
  if (!clips.firework) return boomSound();
  bangs = playClip("firework");
  bangs.source.onended = () => (bangs = null);
}
function stopFireworks() {
  if (bangs) bangs.source.stop();
}

const pokeSound = () => tone(280, 760, 0.14, 0.13);
