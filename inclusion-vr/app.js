import * as THREE from 'three';
import { RoomEnvironment } from './lib/jsm/environments/RoomEnvironment.js';
import { XRHandModelFactory } from './lib/jsm/webxr/XRHandModelFactory.js';

/* =========================================================
   «المكان هو الحاجز»  The Place Is the Barrier
   A seated, sound-led VR piece for the Inclusion Days
   (International Day of Persons with Disabilities).
   The visitor stays in one place. Actions: raise a hand, reach a hand.
   Every step is spoken, a sound shows where to reach, and the
   story continues by itself if nothing is done.
   Texts: edit TXT below. Voice clips: aud/<lang>_<key>.mp3
   ========================================================= */

const NAVY = 0x211D70, TEAL = 0x4FC2B6, PINK = 0xE1148D, YELLOW = 0xFED60E, CREAM = 0xF5F3EC;
const Q = new URLSearchParams(location.search), BUILD = window.BUILD || '0';
const FAST = Q.get('fast') === '1';
const $ = s => document.querySelector(s);
const wait = s => new Promise(r => setTimeout(r, (FAST ? Math.min(s, .12) : s) * 1000));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
let LANG = 'ar';

const TXT = {
  lang_ar: ['للعربية، ارفع يدك اليمنى.', 'للعربية، ارفع يدك اليمنى.'],
  lang_en: ['For English, raise your left hand.', 'For English, raise your left hand.'],
  n1: ['أنت مدعو إلى لقاء مجتمعي. أنت كما أنت، لم يتغير فيك شيء. ابقَ جالساً في مكانك، ولنرَ ماذا يفعل المكان.', 'You are invited to a community meeting. You are as you are. Nothing in you has changed. Stay seated, and let us see what the place does.'],
  n2: ['قاعة الانتظار. الشاشة أمامك تنادي الأرقام بصمت، وأنت لا تراها بوضوح. رقمك ظهر، ثم مضى، ولم يقله أحد.', 'The waiting hall. The screen calls the numbers in silence, and you cannot see it clearly. Your number appeared, then passed, and no one said it.'],
  n3: ['ارفع يدك، واطلب أن يُقال الرقم بصوت مسموع.', 'Raise your hand, and ask for the number to be said out loud.'],
  a1: ['الرقم سبعة. تفضل، دورك الآن.', 'Number seven. Please, it is your turn now.'],
  n4: ['إعلان صوتي واحد. هذا كل ما كان ينقص المكان.', 'One spoken announcement. That was all the place was missing.'],
  n5: ['الآن أنت داخل اللقاء. أحدهم يتكلم، والجميع يتابع. لكن الكلمات لا تصل إليك. ماذا قال؟', 'Now you are inside the meeting. Someone is speaking, and everyone is following. But the words do not reach you. What did he say?'],
  n6: ['ارفع يدك، واطلب ميكروفوناً وكلمات مكتوبة.', 'Raise your hand, and ask for a microphone and written words.'],
  s1: ['أهلاً بكم جميعاً. رأيكم يهمنا. من يحب أن يبدأ؟', 'Welcome, everyone. Your opinion matters to us. Who would like to begin?'],
  n7: ['ميكروفون، ونص مكتوب. الآن صار المكان يسمعك، وتسمعه.', 'A microphone, and written text. Now the place can hear you, and you can hear it.'],
  n8: ['انتقل اللقاء إلى القاعة الكبرى. الباب أمامك، وبينك وبينه ثلاث درجات. ثلاث درجات فقط، تكفي لتبقى خارجاً.', 'The meeting has moved to the main hall. The door is in front of you, and between you and it, three steps. Only three steps. Enough to keep you outside.'],
  n9: ['مُدّ يدك إلى الأمام، نحو الصوت.', 'Reach your hand forward, toward the sound.'],
  n10: ['منحدر واحد، وصار الباب للجميع.', 'One ramp, and the door became a door for everyone.'],
  n11: ['أنت لم تتغير. المكان هو الذي تغير. الإعاقة ليست في الإنسان، بل في الحاجز الذي نتركه أمامه. فماذا ستغير أنت، في مكانك؟', 'You did not change. The place changed. Disability is not in the person. It is in the barrier we leave in front of them. So what will you change, in your place?'],
  n12: ['انتهت التجربة. يمكنك الآن أن تنزع النظارة. شكراً لك.', 'The experience has ended. You can take off the headset now. Thank you.'],
  end: ['أنت لم تتغير.\nالمكان هو الذي تغير.', 'You did not change.\nThe place changed.'],
  again: ['ارفع يدك لتعيد التجربة', 'Raise your hand to start again']
};
const tx = k => TXT[k][LANG === 'en' ? 1 : 0];

/* ---------- renderer ---------- */
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: !!Q.get('shot') });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setSize(innerWidth, innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.xr.enabled = true; renderer.xr.setReferenceSpaceType('local-floor');
try { renderer.xr.setFoveation(1); } catch (e) { }
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene(); scene.background = new THREE.Color(0x0b0a2a);
const camera = new THREE.PerspectiveCamera(70, innerWidth / innerHeight, .05, 80);
const rig = new THREE.Group(); rig.add(camera); scene.add(rig); camera.position.set(0, 1.2, 0);
const world = new THREE.Group(); scene.add(world);           // everything in the story lives here
scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), .04).texture;
scene.environmentIntensity = .55;
const hemi = new THREE.HemisphereLight(0xffffff, 0x8a8478, .9); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff1dd, 1.3); sun.position.set(2, 5, 3); scene.add(sun);
addEventListener('resize', () => { if (renderer.xr.isPresenting) return; camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); });

/* ---------- tweens ---------- */
const tweens = []; const ease = { io: k => k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2, out: k => 1 - Math.pow(1 - k, 3), lin: k => k };
function tween(dur, fn, e = 'io') { if (FAST) dur = Math.min(dur, .1); return new Promise(res => tweens.push({ t: 0, dur, fn, e: ease[e], res })); }

/* ---------- textures and materials ---------- */
const loader = new THREE.TextureLoader();
function tex(url, rx = 1, ry = 1) { const t = loader.load(url + '?v=' + BUILD); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 4; return t; }
function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), c); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
const M = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: .8, metalness: 0, ...o });
const matFloor = (rx, ry) => M(0xffffff, { map: tex('img/ptile.jpg', rx, ry), roughness: .45 });
const matWall = (c = 0xf3efe6) => M(c, { map: tex('img/plaster.jpg', 3, 1.5), roughness: .95 });
const matWood = M(0xffffff, { map: tex('img/walnut.jpg', 1, 1), roughness: .6 });
const blobTex = canvasTex(128, 128, c => { const g = c.createRadialGradient(64, 64, 4, 64, 64, 62); g.addColorStop(0, 'rgba(0,0,0,.55)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); });
const glowTex = canvasTex(128, 128, c => { const g = c.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.3, 'rgba(255,255,255,.5)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); });
const aoTex = canvasTex(8, 128, c => { const g = c.createLinearGradient(0, 0, 0, 128); g.addColorStop(0, 'rgba(40,30,20,0)'); g.addColorStop(1, 'rgba(40,30,20,.55)'); c.fillStyle = g; c.fillRect(0, 0, 8, 128); });
const floorAO = canvasTex(256, 256, c => { const g = c.createRadialGradient(128, 128, 60, 128, 128, 182); g.addColorStop(0, 'rgba(30,22,15,0)'); g.addColorStop(1, 'rgba(30,22,15,.6)'); c.fillStyle = g; c.fillRect(0, 0, 256, 256); });
function box(w, h, d, mat, x = 0, y = 0, z = 0, parent) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); if (parent) parent.add(m); return m; }
function plane(w, h, mat, x = 0, y = 0, z = 0, parent) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, y, z); if (parent) parent.add(m); return m; }
function blob(r, x, z, parent) { const m = plane(r * 2, r * 2, new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false }), x, .012, z, parent); m.rotation.x = -Math.PI / 2; return m; }
function imgPlane(url, h, parent, x, y, z) { const mat = new THREE.MeshBasicMaterial({ transparent: true, toneMapped: false }); const m = plane(1, h, mat, x, y, z, parent); loader.load(url + '?v=' + BUILD, t => { t.colorSpace = THREE.SRGBColorSpace; mat.map = t; mat.needsUpdate = true; m.scale.x = h * t.image.width / t.image.height; }); return m; }

/* ---------- people and furniture ---------- */
const SKIN = [0xe6c6a4, 0xd9b48f, 0xc99b72, 0xeacdb0], CLOTH = [NAVY, TEAL, 0x3c3a8f, PINK, 0x2d8f86, 0xf0b90b, 0x5a5878];
let figN = 0; const figures = [];
function figure(x, z, ry = 0, seated = true, parent) {
  const g = new THREE.Group(), i = figN++, cloth = M(CLOTH[i % CLOTH.length], { roughness: .9 }), skin = M(SKIN[i % SKIN.length], { roughness: .7 });
  const hip = seated ? .47 : .95;
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(.17, .34, 6, 14), cloth); torso.position.y = hip + .33; torso.scale.set(1.12, 1, .78); g.add(torso);
  const head = new THREE.Mesh(new THREE.SphereGeometry(.105, 20, 16), skin); head.position.y = hip + .78; g.add(head);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(.045, .05, .09, 10), skin); neck.position.y = hip + .65; g.add(neck);
  if (i % 3 === 1) { const hj = new THREE.Mesh(new THREE.SphereGeometry(.118, 20, 16, 0, Math.PI * 2, 0, Math.PI * .72), M(CLOTH[(i + 2) % CLOTH.length], { roughness: .95 })); hj.position.y = hip + .785; hj.rotation.x = -.35; g.add(hj); const sh = new THREE.Mesh(new THREE.SphereGeometry(.15, 16, 10, 0, Math.PI * 2, Math.PI * .5, Math.PI * .5), hj.material); sh.position.y = hip + .74; sh.scale.set(1, .7, .9); g.add(sh); }
  else { const hair = new THREE.Mesh(new THREE.SphereGeometry(.11, 20, 12, 0, Math.PI * 2, 0, Math.PI * .5), M(0x2a211c, { roughness: 1 })); hair.position.y = hip + .79; hair.rotation.x = -.25; g.add(hair); }
  const legM = M(0x2b2a45, { roughness: .9 });
  if (seated) { for (const s of [-1, 1]) { const th = new THREE.Mesh(new THREE.CapsuleGeometry(.07, .3, 4, 8), legM); th.rotation.x = Math.PI / 2; th.position.set(s * .1, hip, .2); g.add(th); const sh = new THREE.Mesh(new THREE.CapsuleGeometry(.06, .32, 4, 8), legM); sh.position.set(s * .1, .24, .4); g.add(sh); } }
  else { for (const s of [-1, 1]) { const l = new THREE.Mesh(new THREE.CapsuleGeometry(.075, .78, 4, 8), legM); l.position.set(s * .09, .47, 0); g.add(l); } }
  for (const s of [-1, 1]) { const a = new THREE.Mesh(new THREE.CapsuleGeometry(.05, .36, 4, 8), cloth); a.position.set(s * .23, hip + .3, .03); a.rotation.z = s * .12; g.add(a); }
  g.position.set(x, 0, z); g.rotation.y = ry; g.userData = { head, torso, ph: i * 1.7, ry0: ry }; blob(.38, 0, seated ? .15 : 0, g); figures.push(g); if (parent) parent.add(g); return g;
}
const chairM = M(TEAL, { roughness: .7 }), legMetal = M(0x9a9aa5, { roughness: .35, metalness: .8 });
function chair(x, z, ry = 0, parent) { const g = new THREE.Group(); box(.46, .05, .44, chairM, 0, .45, 0, g); box(.46, .42, .05, chairM, 0, .72, -.22, g); for (const [a, b] of [[-.2, -.19], [.2, -.19], [-.2, .19], [.2, .19]]) box(.03, .45, .03, legMetal, a, .225, b, g); g.position.set(x, 0, z); g.rotation.y = ry; if (parent) parent.add(g); return g; }
function seat(x, z, ry, parent, person = true) { chair(x, z, ry, parent); if (person) return figure(x, z, ry, true, parent); }
function room(w, d, h, z0, o = {}) { // floor, ceiling, four walls. user sits near z=0, front wall at z0-d
  const g = new THREE.Group(), zc = z0 - d / 2;
  const f = plane(w, d, matFloor(w / 1.2, d / 1.2), 0, 0, zc, g); f.rotation.x = -Math.PI / 2;
  const c = plane(w, d, M(o.ceil || 0xfafafa, { roughness: 1 }), 0, h, zc, g); c.rotation.x = Math.PI / 2;
  const wm = matWall(o.wall);
  plane(w, h, o.front || wm, 0, h / 2, z0 - d, g);
  const b = plane(w, h, wm, 0, h / 2, z0, g); b.rotation.y = Math.PI;
  const l = plane(d, h, wm, -w / 2, h / 2, zc, g); l.rotation.y = Math.PI / 2;
  const r = plane(d, h, wm, w / 2, h / 2, zc, g); r.rotation.y = -Math.PI / 2;
  for (let i = 0; i < (o.lamps || 0); i++) { const lz = z0 - d * (i + .5) / o.lamps; const p = plane(1.2, .5, new THREE.MeshBasicMaterial({ color: o.lampColor || 0xffffff }), 0, h - .01, lz, g); p.rotation.x = Math.PI / 2; }
  const ao = new THREE.MeshBasicMaterial({ map: aoTex, transparent: true, depthWrite: false, opacity: .55 });
  for (const [x, z, ry, len] of [[0, z0 - d + .012, 0, w], [0, z0 - .012, Math.PI, w], [-w / 2 + .012, zc, Math.PI / 2, d], [w / 2 - .012, zc, -Math.PI / 2, d]]) {
    const a = plane(len, .9, ao, x, .45, z, g); a.rotation.y = ry; const t = plane(len, .7, ao, x, h - .35, z, g); t.rotation.y = ry; t.rotation.z = Math.PI; t.scale.x = -1;
    const sk = plane(len, .1, M(0x8f8a7f, { roughness: .6 }), x, .05, z, g); sk.rotation.y = ry; sk.position.x += Math.sin(ry) * .004; sk.position.z += Math.cos(ry) * .004;
    const band = plane(len, .06, M(o.band || TEAL, { roughness: .7 }), x, 1.02, z, g); band.rotation.y = ry; band.position.x += Math.sin(ry) * .004; band.position.z += Math.cos(ry) * .004; }
  const fa = plane(w, d, new THREE.MeshBasicMaterial({ map: floorAO, transparent: true, depthWrite: false, opacity: .5 }), 0, .006, zc, g); fa.rotation.x = -Math.PI / 2;
  world.add(g); g.visible = false; return g;
}
function plant(x, z, parent) { const g = new THREE.Group(); const pot = new THREE.Mesh(new THREE.CylinderGeometry(.2, .15, .42, 16), M(0xe8e2d6, { roughness: .6 })); pot.position.y = .21; g.add(pot); const lm = M(0x3f8a5a, { roughness: .9 }), lm2 = M(0x2f7048, { roughness: .9 });
  for (let i = 0; i < 9; i++) { const a = i * 2.4, r = .1 + (i % 3) * .07, lf = new THREE.Mesh(new THREE.SphereGeometry(.15 + (i % 2) * .05, 10, 8), i % 2 ? lm : lm2); lf.scale.set(1, 1.5, .55); lf.position.set(Math.cos(a) * r, .62 + (i % 4) * .14, Math.sin(a) * r); lf.rotation.set(.3 * Math.sin(a), a, .4 * Math.cos(a)); g.add(lf); }
  blob(.35, 0, 0, g); g.position.set(x, 0, z); parent.add(g); return g; }

/* ---------- SET A: waiting hall ---------- */
const setA = room(7, 9, 3, 2.5, { lamps: 3 });
box(7, .9, .04, M(NAVY, { roughness: .9 }), 0, 2.55, -6.47, setA);
const qCanvas = document.createElement('canvas'); qCanvas.width = 768; qCanvas.height = 432; const qTex = new THREE.CanvasTexture(qCanvas); qTex.colorSpace = THREE.SRGBColorSpace;
function drawQueue(n, sharp, mine) { const c = qCanvas.getContext('2d'); c.filter = 'none'; c.fillStyle = '#16134f'; c.fillRect(0, 0, 768, 432); c.filter = sharp ? 'none' : 'blur(16px)';
  c.fillStyle = mine ? '#FED60E' : '#4FC2B6'; c.fillRect(0, 0, 768, 84); c.fillStyle = '#16134f'; c.font = '900 50px Cairo, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(LANG === 'en' ? 'NOW SERVING' : 'الرقم الحالي', 384, 44);
  c.fillStyle = mine ? '#FED60E' : '#ffffff'; c.font = '900 270px Montserrat, Cairo, sans-serif'; c.fillText(String(n), 384, 262);
  if (sharp && mine) { c.font = '900 40px Cairo, sans-serif'; c.fillStyle = '#4FC2B6'; c.fillText(LANG === 'en' ? 'Spoken announcement on' : 'الإعلان الصوتي يعمل', 384, 398); }
  c.filter = 'none'; qTex.needsUpdate = true; }
box(2.1, 1.22, .08, M(0x101018, { roughness: .4 }), 0, 1.75, -6.43, setA); plane(1.96, 1.1, new THREE.MeshBasicMaterial({ map: qTex, toneMapped: false }), 0, 1.75, -6.385, setA);
box(2.0, 1.05, .6, matWood, 2.1, .525, -4.9, setA); box(2.1, .05, .7, M(0xf2f2f2, { roughness: .3 }), 2.1, 1.07, -4.9, setA); figure(2.1, -5.5, 0, false, setA);
const speakerBox = box(.26, .34, .2, M(0x24242c, { roughness: .5 }), 1.6, 2.6, -6.3, setA); const spkGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: YELLOW, transparent: true, opacity: 0, depthWrite: false })); spkGlow.scale.setScalar(1.1); spkGlow.position.set(1.6, 2.6, -6.15); setA.add(spkGlow);
for (const x of [-2.1, -1.2, 1.2, 2.1]) seat(x, -2.4, Math.PI, setA, x !== 1.2); for (const x of [-1.8, -.9, .9, 1.8]) seat(x, -.2, Math.PI, setA, x === -1.8 || x === .9);
plant(-3.0, -5.9, setA); plant(3.0, 1.6, setA);

/* ---------- SET B: the meeting ---------- */
const setB = room(7, 8, 3, 2.2, { wall: 0xe9e2d4, lamps: 2, lampColor: 0xffe7c2 });
const capCanvas = document.createElement('canvas'); capCanvas.width = 1024; capCanvas.height = 576; const capTex = new THREE.CanvasTexture(capCanvas); capTex.colorSpace = THREE.SRGBColorSpace;
function wrapText(c, text, maxW) { const out = []; for (const para of text.split('\n')) { let line = ''; for (const w of para.split(' ')) { const t = line ? line + ' ' + w : w; if (c.measureText(t).width > maxW && line) { out.push(line); line = w; } else line = t; } out.push(line); } return out; }
function drawBoard(text) { const c = capCanvas.getContext('2d'); c.fillStyle = '#f4f2ea'; c.fillRect(0, 0, 1024, 576); if (!text) { c.fillStyle = '#d5d2c6'; for (let i = 0; i < 3; i++) c.fillRect(160, 190 + i * 80, 704 - i * 150, 34); capTex.needsUpdate = true; return; }
  c.fillStyle = '#211D70'; c.fillRect(0, 0, 1024, 92); c.fillStyle = '#FED60E'; c.font = '900 44px Cairo, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.direction = LANG === 'en' ? 'ltr' : 'rtl'; c.fillText(LANG === 'en' ? 'LIVE TEXT' : 'نص مباشر', 512, 48);
  c.fillStyle = '#211D70'; c.font = '900 72px Cairo, sans-serif'; const L = wrapText(c, text, 900); L.forEach((l, i) => c.fillText(l, 512, 330 - (L.length - 1) * 50 + i * 100)); capTex.needsUpdate = true; }
box(2.7, 1.6, .06, M(0x2a2a33), -.9, 1.75, -5.75, setB); plane(2.56, 1.44, new THREE.MeshBasicMaterial({ map: capTex, toneMapped: false }), -.9, 1.75, -5.71, setB);
const talker = figure(1.5, -4.6, -.25, false, setB); const mouth = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xffffff, transparent: true, opacity: 0, depthWrite: false })); mouth.scale.setScalar(.5); mouth.position.set(0, 1.72, .12); talker.add(mouth);
const mic = new THREE.Group(); box(.03, 1.25, .03, legMetal, 0, .625, 0, mic); const micHead = new THREE.Mesh(new THREE.SphereGeometry(.05, 12, 10), M(0x22222a, { roughness: .4, metalness: .6 })); micHead.position.y = 1.3; mic.add(micHead); const micGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: TEAL, transparent: true, opacity: 0, depthWrite: false })); micGlow.scale.setScalar(.7); micGlow.position.y = 1.3; mic.add(micGlow); mic.position.set(1.5, 0, -4.2); mic.visible = false; setB.add(mic);
for (const [x, z] of [[-1.9, -1.2], [-.95, -1.5], [.95, -1.5], [1.9, -1.2], [-1.4, -2.9], [0, -3.1], [1.4, -2.9]]) seat(x, z, Math.atan2(1.5 - x, -4.6 - z), setB);
chair(-.9, .1, Math.PI, setB); chair(.9, .1, Math.PI, setB); plant(-3.0, -5.2, setB); plant(3.0, -5.2, setB);

/* ---------- SET C: three steps ---------- */
const setC = room(8, 12, 3.4, 2.5, { wall: 0xeeeae0, lamps: 3 });
const stone = M(0xd9d5cb, { map: tex('img/plaster.jpg', 2, 1), roughness: .85 });
box(8, .54, 5.3, stone, 0, .27, -6.85, setC);                       // platform, edge at z=-4.2
const steps = new THREE.Group(); setC.add(steps); for (let i = 0; i < 3; i++) box(2.6, .18 * (i + 1), .3, stone, 0, .09 * (i + 1), -3.45 - i * .3 + .0, steps);
for (let i = 0; i < 3; i++) box(2.6, .012, .05, M(YELLOW, { roughness: .6 }), 0, .18 * (i + 1) + .006, -3.33 - i * .3, steps);
const rampLen = Math.hypot(3.3, .54), rampAng = Math.atan2(.54, 3.3);
const rampPivot = new THREE.Group(); rampPivot.position.set(0, .54, -4.2); rampPivot.rotation.x = rampAng; setC.add(rampPivot);
const ramp = box(1.5, .06, rampLen, M(0x8d8f98, { roughness: .5, metalness: .4 }), 0, -.03, rampLen / 2, rampPivot); for (const s of [-1, 1]) box(.05, .1, rampLen, M(YELLOW, { roughness: .5 }), s * .74, .03, rampLen / 2, rampPivot); rampPivot.scale.z = .001; rampPivot.visible = false;
box(8, 3.4, .2, matWall(0xeeeae0), 0, 1.7 + .54, -8.0, setC);
const doorGlow = plane(1.5, 2.25, new THREE.MeshBasicMaterial({ color: 0xffd9a0 }), 0, .54 + 1.125, -7.88, setC); box(1.7, .12, .14, matWood, 0, .54 + 2.31, -7.86, setC); for (const s of [-1, 1]) box(.1, 2.3, .14, matWood, s * .8, .54 + 1.15, -7.86, setC);
const doorLight = new THREE.PointLight(0xffc98a, 6, 9, 1.6); doorLight.position.set(0, 1.9, -7.2); setC.add(doorLight);
for (const s of [-1, 1]) { const f = figure(s * .35, -7.8, 0, false, setC); f.position.y = .54; f.traverse(o => { if (o.isMesh && o.geometry.type !== 'PlaneGeometry') o.material = M(0x3a2c22, { roughness: 1 }); }); }
plant(-3.2, -3.2, setC); plant(3.2, -3.2, setC);

/* ---------- SET D: one table ---------- */
const setD = room(8, 8, 3.2, 3.2, { wall: 0xefe6d6, front: M(NAVY, { roughness: .95 }), lamps: 0 });
const tableTop = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, .06, 48), matWood); tableTop.position.set(0, .74, -1.75); setD.add(tableTop);
const tLeg = new THREE.Mesh(new THREE.CylinderGeometry(.12, .3, .72, 20), M(0x33333c, { roughness: .5 })); tLeg.position.set(0, .36, -1.75); setD.add(tLeg); blob(1.4, 0, -1.75, setD);
const tableFolk = []; for (let i = 1; i < 7; i++) { const a = Math.PI / 2 + i * (Math.PI * 2 / 7), x = Math.cos(a) * 1.62, z = -1.75 + Math.sin(a) * 1.62; tableFolk.push(seat(x, z, Math.atan2(-x, -1.75 - z), setD)); }
const pend = new THREE.Mesh(new THREE.CylinderGeometry(.45, .55, .06, 32), new THREE.MeshBasicMaterial({ color: 0xffe2b0 })); pend.position.set(0, 2.5, -1.75); setD.add(pend);
const warm = new THREE.PointLight(0xffcf96, 9, 9, 1.5); warm.position.set(0, 2.3, -1.75); setD.add(warm);
imgPlane('img/rc_w.png', .5, setD, 0, 2.5, -4.78); imgPlane('img/partners_w.png', .24, setD, -1.6, 1.85, -4.78); imgPlane('img/eu_w.png', .42, setD, 2.2, 1.85, -4.78); plant(-3.3, -4.2, setD); plant(3.3, -4.2, setD);
const pat = imgPlane('img/pattern.png', .9, setD, 3.55, 2.75, -4.78);
const endCanvas = document.createElement('canvas'); endCanvas.width = 1400; endCanvas.height = 520; const endTex = new THREE.CanvasTexture(endCanvas); endTex.colorSpace = THREE.SRGBColorSpace;
const endCard = plane(1.2, .446, new THREE.MeshBasicMaterial({ map: endTex, transparent: true, opacity: 0, toneMapped: false }), 0, 1.0, -1.25, setD); endCard.rotation.x = -.45; endCard.renderOrder = 20; endCard.visible = false;
function drawEnd() { const c = endCanvas.getContext('2d'); c.clearRect(0, 0, 1400, 520); c.fillStyle = 'rgba(22,19,79,.9)'; c.beginPath(); c.roundRect(0, 0, 1400, 520, 50); c.fill(); c.textAlign = 'center'; c.textBaseline = 'middle'; c.direction = LANG === 'en' ? 'ltr' : 'rtl';
  const L = tx('end').split('\n'); c.font = '900 104px Cairo, sans-serif'; c.fillStyle = '#ffffff'; c.fillText(L[0], 700, 150); c.fillStyle = '#FED60E'; c.fillText(L[1], 700, 290); c.font = '700 46px Cairo, sans-serif'; c.fillStyle = '#4FC2B6'; c.fillText(tx('again'), 700, 430); endTex.needsUpdate = true; }

/* ---------- head-locked layers: low-vision veil, fade, captions ---------- */
const veilTex = canvasTex(512, 512, c => { c.fillStyle = 'rgba(214,218,226,.55)'; c.fillRect(0, 0, 512, 512); for (let i = 0; i < 70; i++) { const x = Math.random() * 512, y = Math.random() * 512, r = 30 + Math.random() * 90, g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(235,238,243,.5)'); g.addColorStop(1, 'rgba(235,238,243,0)'); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); } });
veilTex.wrapS = veilTex.wrapT = THREE.RepeatWrapping; veilTex.repeat.set(2, 1);
const veil = new THREE.Mesh(new THREE.SphereGeometry(.6, 24, 16), new THREE.MeshBasicMaterial({ map: veilTex, transparent: true, opacity: 0, side: THREE.BackSide, depthTest: false, depthWrite: false, fog: false })); veil.renderOrder = 30; veil.visible = false; camera.add(veil);
const fadeM = new THREE.Mesh(new THREE.SphereGeometry(.4, 16, 12), new THREE.MeshBasicMaterial({ color: 0x0b0a2a, transparent: true, opacity: 1, side: THREE.BackSide, depthTest: false, depthWrite: false, fog: false })); fadeM.renderOrder = 60; camera.add(fadeM);
const fade = (to, dur = 1.1) => { const a = fadeM.material.opacity; fadeM.visible = true; return tween(dur, k => { fadeM.material.opacity = a + (to - a) * k; }).then(() => { fadeM.visible = to > .01; }); };
const FOG = new THREE.FogExp2(0xd6dae2, 0); scene.fog = FOG;
function vision(k) { FOG.density = .5 * k; veil.material.opacity = .62 * k; veil.visible = k > .01; scene.background.set(k > .3 ? 0xd6dae2 : 0x0b0a2a); }
const capC = document.createElement('canvas'); capC.width = 1400; capC.height = 360; const capT = new THREE.CanvasTexture(capC); capT.colorSpace = THREE.SRGBColorSpace;
const capMesh = plane(1.2, 1.2 * 360 / 1400, new THREE.MeshBasicMaterial({ map: capT, transparent: true, opacity: 0, depthTest: false, depthWrite: false, fog: false, toneMapped: false })); capMesh.renderOrder = 50; scene.add(capMesh);
let capOn = 0;
function caption(text, color = '#ffffff') { const c = capC.getContext('2d'); c.clearRect(0, 0, 1400, 360); if (!text) { capOn = 0; return; } c.font = '700 54px Cairo, sans-serif'; c.direction = LANG === 'en' ? 'ltr' : 'rtl'; const L = wrapText(c, text, 1260).slice(0, 4); const h = L.length * 74 + 50;
  c.fillStyle = 'rgba(14,12,56,.82)'; c.beginPath(); c.roundRect(0, 360 - h, 1400, h, 36); c.fill(); c.fillStyle = color; c.textAlign = 'center'; c.textBaseline = 'middle'; L.forEach((l, i) => c.fillText(l, 700, 360 - h + 62 + i * 74)); capT.needsUpdate = true; capOn = 1; }
const _hp = V3(), _hq = new THREE.Quaternion(), _fw = V3(), _t = V3(), _e = new THREE.Euler();
function headPose() { camera.getWorldPosition(_hp); camera.getWorldQuaternion(_hq); _fw.set(0, 0, -1).applyQuaternion(_hq); return _hp; }
function updateCaption(dt) { capMesh.material.opacity += ((capOn ? 1 : 0) - capMesh.material.opacity) * Math.min(1, dt * 6); capMesh.visible = capMesh.material.opacity > .01; if (!capMesh.visible) return; headPose(); _e.setFromQuaternion(_hq, 'YXZ'); const yaw = _e.y;
  _t.set(-Math.sin(yaw) * 1.45, -.42, -Math.cos(yaw) * 1.45).add(_hp); capMesh.position.lerp(_t, Math.min(1, dt * 3)); capMesh.lookAt(_hp.x, _hp.y - .1, _hp.z); }

/* ---------- audio: one clear bus for the narrator, one "world" bus that can be muffled ---------- */
let AC = null, narrBus, worldBus, lowpass, tinnitus, tinGain; const BUF = {};
function initAudio() { if (AC) { AC.resume(); return; } AC = new (window.AudioContext || window.webkitAudioContext)(); const master = AC.createGain(); master.connect(AC.destination);
  narrBus = AC.createGain(); narrBus.connect(master); worldBus = AC.createGain(); lowpass = AC.createBiquadFilter(); lowpass.type = 'lowpass'; lowpass.frequency.value = 20000; lowpass.Q.value = .7; worldBus.connect(lowpass); lowpass.connect(master);
  tinnitus = AC.createOscillator(); tinnitus.frequency.value = 3900; tinGain = AC.createGain(); tinGain.gain.value = 0; tinnitus.connect(tinGain); tinGain.connect(master); tinnitus.start(); }
function load(n) { if (!BUF[n]) BUF[n] = fetch('aud/' + n + '.mp3?v=' + BUILD).then(r => r.arrayBuffer()).then(b => AC.decodeAudioData(b)).catch(() => null); return BUF[n]; }
function panner(pos) { const p = AC.createPanner(); p.panningModel = 'HRTF'; p.distanceModel = 'inverse'; p.refDistance = 1.2; p.rolloffFactor = .9; p.positionX.value = pos.x; p.positionY.value = pos.y; p.positionZ.value = pos.z; return p; }
let curNarr = null;
async function sound(n, o = {}) { // o: bus, pos (world Vector3), vol, loop
  if (!AC) return { done: wait(.3), stop() { } }; const b = await load(n); if (!b) return { done: wait(.3), stop() { } };
  const s = AC.createBufferSource(); s.buffer = b; s.loop = !!o.loop; const g = AC.createGain(); g.gain.value = o.vol ?? 1; s.connect(g); let last = g; if (o.pos) { const p = panner(o.pos); g.connect(p); last = p; } last.connect(o.bus === 'world' ? worldBus : narrBus);
  if (FAST && !o.loop) return { done: wait(.1), stop() { } };
  const done = new Promise(r => { s.onended = r; }); s.start(); return { done, gain: g, stop(f = .4) { try { g.gain.setTargetAtTime(0, AC.currentTime, f / 3); s.stop(AC.currentTime + f); } catch (e) { } } };
}
function tone(freq, dur, pos, vol = .25, type = 'sine') { if (!AC || FAST) return; const o = AC.createOscillator(), g = AC.createGain(); o.type = type; o.frequency.value = freq; g.gain.setValueAtTime(0, AC.currentTime); g.gain.linearRampToValueAtTime(vol, AC.currentTime + .012); g.gain.exponentialRampToValueAtTime(.0006, AC.currentTime + dur); o.connect(g); let last = g; if (pos) { const p = panner(pos); g.connect(p); last = p; } last.connect(narrBus); o.start(); o.stop(AC.currentTime + dur + .05); }
function noise(dur, f0, f1, pos, vol = .3) { if (!AC || FAST) return; const n = AC.sampleRate * dur, b = AC.createBuffer(1, n, AC.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; const s = AC.createBufferSource(); s.buffer = b; const f = AC.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 1.2; f.frequency.setValueAtTime(f0, AC.currentTime); f.frequency.exponentialRampToValueAtTime(f1, AC.currentTime + dur); const g = AC.createGain(); g.gain.setValueAtTime(0, AC.currentTime); g.gain.linearRampToValueAtTime(vol, AC.currentTime + .15); g.gain.linearRampToValueAtTime(0, AC.currentTime + dur); s.connect(f); f.connect(g); let last = g; if (pos) { const p = panner(pos); g.connect(p); last = p; } last.connect(narrBus); s.start(); }
const good = () => { tone(660, .5, null, .2); setTimeout(() => tone(990, .9, null, .2), 140); pulse(.8, 120); };
function muffle(k, t = .1) { if (!AC) return; lowpass.frequency.setTargetAtTime(k > .5 ? 260 : 20000, AC.currentTime, t); tinGain.gain.setTargetAtTime(k > .5 ? .018 : 0, AC.currentTime, t); }
function updListener() { if (!AC) return; const L = AC.listener; headPose(); _t.set(0, 1, 0).applyQuaternion(_hq); if (L.positionX) { L.positionX.value = _hp.x; L.positionY.value = _hp.y; L.positionZ.value = _hp.z; L.forwardX.value = _fw.x; L.forwardY.value = _fw.y; L.forwardZ.value = _fw.z; L.upX.value = _t.x; L.upY.value = _t.y; L.upZ.value = _t.z; } else { L.setPosition(_hp.x, _hp.y, _hp.z); L.setOrientation(_fw.x, _fw.y, _fw.z, _t.x, _t.y, _t.z); } }
let music = null; async function setMusic(n, vol = .16) { if (music) music.stop(2); music = n ? await sound(n, { loop: true, vol: 0 }) : null; if (music && music.gain) music.gain.gain.setTargetAtTime(vol, AC.currentTime, 1.2); }
async function line(key, o = {}) { caption(tx(key), o.color); const s = await sound(LANG + '_' + key, o); curNarr = s; await s.done; await wait(o.hold ?? .5); }
const W = (x, y, z) => world.localToWorld(V3(x, y, z));       // story coordinates to world coordinates

/* ---------- inputs: hands or controllers. Only two gestures: raise, reach ---------- */
const handFactory = new XRHandModelFactory().setPath('./lib/hand/'); const inputs = [];
for (let i = 0; i < 2; i++) { const ctrl = renderer.xr.getController(i), grip = renderer.xr.getControllerGrip(i), hand = renderer.xr.getHand(i); const inp = { ctrl, grip, hand, side: '', src: null, pressed: false, live: false };
  const orb = new THREE.Mesh(new THREE.SphereGeometry(.035, 16, 12), new THREE.MeshBasicMaterial({ color: TEAL })); grip.add(orb); const og = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: TEAL, transparent: true, opacity: .6, depthWrite: false })); og.scale.setScalar(.22); grip.add(og);
  hand.add(handFactory.createHandModel(hand, 'mesh'));
  ctrl.addEventListener('connected', e => { inp.side = e.data.handedness; inp.src = e.data; inp.live = true; }); ctrl.addEventListener('disconnected', () => { inp.live = false; });
  ctrl.addEventListener('selectstart', () => { inp.pressed = true; }); ctrl.addEventListener('squeezestart', () => { inp.pressed = true; });
  rig.add(ctrl, grip, hand); inputs.push(inp); }
function handPos(inp, out) { const j = inp.hand.joints && (inp.hand.joints['middle-finger-metacarpal'] || inp.hand.joints['wrist']); if (j && inp.src && inp.src.hand) { j.getWorldPosition(out); return out.lengthSq() > 0; } if (inp.live && inp.src && !inp.src.hand) { inp.grip.getWorldPosition(out); return true; } return false; }
function pulse(s = .6, ms = 60) { for (const inp of inputs) try { const gp = inp.src && inp.src.gamepad; if (gp && gp.hapticActuators && gp.hapticActuators[0]) gp.hapticActuators[0].pulse(s, ms); } catch (e) { } }
let deskAct = null; const _p = V3();
function gesture(kind) { // returns the side ('left'|'right'|'any') that did it, or null
  if (deskAct) { const s = deskAct; deskAct = null; return s; } headPose();
  for (const inp of inputs) { if (inp.pressed) { inp.pressed = false; return inp.side || 'any'; } if (!handPos(inp, _p)) continue;
    if (kind === 'raise' && _p.y > _hp.y - .2) { inp.hold = (inp.hold || 0) + 1; if (inp.hold > 14) { inp.hold = 0; return inp.side || 'any'; } } else if (kind === 'raise') inp.hold = 0;
    if (kind === 'reach') { _t.copy(_p).sub(_hp); _t.y = 0; const f = _t.dot(_e2.set(_fw.x, 0, _fw.z).normalize()); if (f > .4 || _p.distanceTo(beacon.position) < .2) return inp.side || 'any'; } }
  return null; }
const _e2 = V3();
function waitGesture(kind, secs) { for (const i of inputs) { i.pressed = false; i.hold = 0; } deskAct = null; return new Promise(res => { const t0 = performance.now(); const f = () => { const g = gesture(kind); if (g) return res(g); if (performance.now() - t0 > secs * 1000 / (FAST ? 40 : 1)) return res(null); setTimeout(f, 33); }; f(); }); }
async function prompt(key, kind) { for (let n = 0; n < 2; n++) { await line(key, { hold: 0 }); const g = await waitGesture(kind, 9); if (g) return g; } return null; }   // never blocks: continues after two tries

/* ---------- the beacon: a sound and a light to reach for ---------- */
const beacon = new THREE.Group(); const bCore = new THREE.Mesh(new THREE.SphereGeometry(.05, 20, 16), new THREE.MeshBasicMaterial({ color: YELLOW })); const bGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: YELLOW, transparent: true, opacity: .9, depthWrite: false, fog: false })); bGlow.scale.setScalar(.5); beacon.add(bCore, bGlow); beacon.visible = false; scene.add(beacon); let beaconT = 0;
function placeBeacon() { headPose(); _e.setFromQuaternion(_hq, 'YXZ'); beacon.position.set(_hp.x - Math.sin(_e.y) * .5, _hp.y - .28, _hp.z - Math.cos(_e.y) * .5); beacon.visible = true; beaconT = 0; }
function updateBeacon(dt) { if (!beacon.visible) return; let near = 1.2; for (const inp of inputs) if (handPos(inp, _p)) near = Math.min(near, _p.distanceTo(beacon.position)); const k = clamp(1 - near / 1.0, 0, 1); beaconT -= dt; bGlow.scale.setScalar(.45 + .12 * Math.sin(performance.now() / 160));
  if (beaconT <= 0) { tone(700 + 500 * k, .16, beacon.position, .32); pulse(.25 + .5 * k, 30); beaconT = .85 - .65 * k; } }

/* ---------- placing the story around the seated visitor ---------- */
function center() { headPose(); _e.setFromQuaternion(_hq, 'YXZ'); world.rotation.y = _e.y; const eye = renderer.xr.isPresenting ? _hp.y : 1.2; world.position.set(_hp.x, eye - 1.2, _hp.z); world.updateMatrixWorld(true); }
const SETS = [setA, setB, setC, setD]; function show(s) { SETS.forEach(x => x.visible = x === s); }
let talking = 0;

/* ---------- the story ---------- */
let running = false, runId = 0;
async function chooseLang() { caption('للعربية: ارفع يدك اليمنى\nFor English: raise your left hand'); for (let n = 0; n < 3; n++) { LANG = 'ar'; const a = await sound('ar_lang'); let g = await Promise.race([waitGesture('raise', 30), a.done.then(() => 0)]); if (g) { a.stop(); return g === 'left' ? 'en' : 'ar'; }
    const b = await sound('en_lang'); g = await Promise.race([waitGesture('raise', 30), b.done.then(() => 0)]); if (g) { b.stop(); return g === 'left' ? 'en' : 'ar'; } g = await waitGesture('raise', 3.5); if (g) return g === 'left' ? 'en' : 'ar'; } return 'ar'; }
async function run() { if (running) return; running = true; const id = ++runId;
  await Promise.all(['ar_lang', 'en_lang'].map(load)); center(); show(setA); vision(0); muffle(0); world.position.y += 0; drawQueue(4, true, false); drawBoard(''); endCard.visible = false; endCard.material.opacity = 0; rampPivot.visible = false; rampPivot.scale.z = .001; steps.visible = true; spkGlow.material.opacity = 0; mic.visible = false; talking = 0;
  setMusic('m_quiet', .13); await fade(0, 1.5);
  LANG = Q.get('lang') || await chooseLang(); good(); caption('');
  ['n1', 'n2', 'n3', 'a1', 'n4', 'n5', 'n6', 's1', 'n7', 'n8', 'n9', 'n10', 'n11', 'n12'].forEach(k => load(LANG + '_' + k)); await wait(.6);
  // 1. the waiting hall: you cannot see the screen, and nobody says the number
  await line('n1');
  tween(3, k => vision(k)); let qn = 4; const qTimer = setInterval(() => { if (qn < 9) { qn++; drawQueue(qn, false, qn === 7); if (!FAST) tone(1200, .05, W(0, 1.75, -6.3), .05); } }, FAST ? 30 : 2300);
  await line('n2'); await prompt('n3', 'raise'); clearInterval(qTimer); good(); spkGlow.material.opacity = .9; drawQueue(7, true, true);
  caption(tx('a1'), '#FED60E'); await (await sound(LANG + '_a1', { bus: 'world', pos: W(1.6, 2.6, -6.2), vol: 1.6 })).done; await tween(2.5, k => vision(1 - k)); await line('n4'); await wait(.4);
  // 2. the meeting: someone speaks and the words do not reach you
  await fade(1); show(setB); caption(''); muffle(1); talking = 1; await fade(0);
  let loopOn = true; (async () => { while (loopOn) { const s = await sound(LANG + '_s1', { bus: 'world', pos: W(1.5, 1.6, -4.6), vol: 1.5 }); await s.done; await wait(1.2); } })();
  await line('n5'); await prompt('n6', 'raise'); loopOn = false; good(); mic.visible = true; micGlow.material.opacity = .9; drawBoard(tx('s1')); muffle(0, .8); await wait(1.4);
  caption(tx('s1'), '#FED60E'); await (await sound(LANG + '_s1', { bus: 'world', pos: W(1.5, 1.6, -4.6), vol: 1.6 })).done; talking = 0; await line('n7'); await wait(.4);
  // 3. three steps between you and the door
  await fade(1); show(setC); caption(''); await fade(0);
  await line('n8'); placeBeacon(); await prompt('n9', 'reach'); beacon.visible = false; good();
  rampPivot.visible = true; noise(2.6, 300, 900, W(0, .3, -3), .35); await tween(2.6, k => { rampPivot.scale.z = Math.max(.001, k); }, 'out'); tone(140, .35, W(0, .2, -1), .5, 'triangle'); steps.visible = false; pulse(1, 160);
  const p0 = world.position.clone(), fwd = V3(0, 0, 1).applyAxisAngle(V3(0, 1, 0), world.rotation.y); const narr = line('n10');
  await tween(9, k => { const d = 5.6 * k, up = clamp((d - .9) / 3.3, 0, 1) * .54; world.position.copy(p0).addScaledVector(fwd, d); world.position.y = p0.y - up; }, 'io'); await narr; await wait(.3);
  // 4. one table, one more place
  await fade(1, 1.4); world.position.copy(p0); show(setD); caption(''); setMusic('m_hope', .2); await fade(0, 1.6);
  await line('n11', { hold: 1 }); drawEnd(); endCard.visible = true; tween(1.2, k => { endCard.material.opacity = k; }); await line('n12'); caption('');
  const again = await waitGesture('raise', 90); if (id !== runId) return; await fade(1); running = false; if (again) run(); else { setMusic(null); } }

/* ---------- loop ---------- */
const clock = new THREE.Clock();
renderer.setAnimationLoop(() => { const dt = Math.min(clock.getDelta(), .05), t = clock.elapsedTime;
  for (let i = tweens.length - 1; i >= 0; i--) { const w = tweens[i]; w.t += dt; const k = clamp(w.t / w.dur, 0, 1); w.fn(w.e(k)); if (k >= 1) { tweens.splice(i, 1); w.res(); } }
  for (const f of figures) { if (!f.parent.visible) continue; const u = f.userData; u.torso.scale.y = 1 + .012 * Math.sin(t * 1.3 + u.ph); u.head.rotation.y = .12 * Math.sin(t * .5 + u.ph); }
  mouth.material.opacity = talking ? .25 + .3 * Math.abs(Math.sin(t * 9)) * Math.abs(Math.sin(t * 2.3)) : 0; talker.userData.torso.rotation.y = talking ? .1 * Math.sin(t * 1.7) : 0;
  if (setD.visible) for (const f of tableFolk) f.userData.head.rotation.x = .04 * Math.sin(t * .8 + f.userData.ph);
  updateCaption(dt); updateBeacon(dt); updListener(); renderer.render(scene, camera); });

/* ---------- start ---------- */
let started = false;
async function start(vr) { if (started) return; initAudio(); await Promise.all([document.fonts.load('900 40px Cairo'), document.fonts.load('700 40px Cairo'), document.fonts.load('900 40px Montserrat')]).catch(() => { });
  if (vr) { try { const s = await navigator.xr.requestSession('immersive-vr', { optionalFeatures: ['local-floor', 'hand-tracking'] }); await renderer.xr.setSession(s); camera.position.set(0, 0, 0); s.addEventListener('end', () => location.reload()); } catch (e) { $('#msg').textContent = 'VR: ' + e.message; return; } }
  started = true; $('#ui').style.display = 'none'; $('#hint').textContent = vr ? '' : 'Click = raise your hand (right click = left hand) · اضغط = ارفع يدك'; await wait(vr ? 1.2 : .2); run(); }
$('#bvr').addEventListener('click', () => start(true)); $('#b2d').addEventListener('click', () => start(false));
if (navigator.xr) navigator.xr.isSessionSupported('immersive-vr').then(ok => { if (!ok) $('#bvr').disabled = true; }); else $('#bvr').disabled = true;
renderer.domElement.addEventListener('pointerdown', e => { deskAct = e.button === 2 ? 'left' : 'right'; }); renderer.domElement.addEventListener('contextmenu', e => e.preventDefault());
let drag = 0, yaw = 0, pitch = 0; renderer.domElement.addEventListener('pointermove', e => { if (renderer.xr.isPresenting || !(e.buttons & 1)) return; yaw -= e.movementX * .004; pitch = clamp(pitch - e.movementY * .004, -1, 1); camera.rotation.set(pitch, yaw, 0, 'YXZ'); });
window.DEBUG = { act: (s = 'right') => { deskAct = s; }, show, SETS, vision, muffle, cam: (x, y, z, p = 0, yw = 0) => { camera.position.set(x, y, z); camera.rotation.set(p, yw, 0, 'YXZ'); }, state: () => ({ running, LANG, set: SETS.findIndex(s => s.visible), cap: capOn, fade: fadeM.material.opacity }), fadeOff: () => { fadeM.material.opacity = 0; fadeM.visible = false; }, drawQueue, drawBoard, drawEnd, endCard, rampPivot, steps, world };
