/* =========================================================
   toussaint.dev — moteur 3D, guide Jiwu, terminal, UI
   ========================================================= */
(function () {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const MOBILE = matchMedia('(max-width: 760px)').matches;
const COMPACT = () => matchMedia('(max-width: 1024px), (max-height: 520px), (hover: none)').matches;
const DEG = Math.PI / 180;
const SNAP = /[?&]snap/.test(location.search);
I18N.init();
const T = (fr, en) => I18N.t(fr, en);

/* ---------------- BOOT ---------------- */
const bootLines = [
  [T('> dalal ak jàmm — bienvenue', '> dalal ak jàmm — welcome'), ''],
  [T('> chargement afrique.geo (56 territoires)', '> loading africa.geo (56 territories)'), 'ok'],
  [T('> élévation du relief', '> raising the terrain'), 'ok'],
  [T('> plantation du baobab', '> planting the baobab'), 'ok'],
  [T('> réveil du lion', '> waking the lion'), 'ok'],
  [T('> allumage de dakar.city', '> lighting up dakar.city'), 'ok'],
  [T('> démarrage du guide jiwu', '> starting jiwu, the guide'), 'ok']
];
const bootLog = $('#bootLog'), bootBar = $('#bootBar');
let bootI = 0;
setTimeout(() => $('#boot').classList.add('done'), 6000); // filet de sécurité
function bootStep() {
  if (bootI < bootLines.length) {
    const [t, ok] = bootLines[bootI];
    bootLog.innerHTML += t + (ok ? ' <span class="ok">[' + ok + ']</span>' : '') + '\n';
    bootI++; bootBar.style.width = (bootI / bootLines.length * 100) + '%';
    setTimeout(bootStep, REDUCED ? 30 : 170);
  } else setTimeout(() => { $('#boot').classList.add('done'); startTypewriter(); guideSay('hero'); }, 350);
}

/* ---------------- TYPEWRITER ---------------- */
let twToken = 0;
function startTypewriter() {
  const lines = T(['nanga def ? 👋', 'dalal ak jàmm — bienvenue dans mon univers.', 'whoami → ingénieur SI · full-stack · devsecops · data'],
                  ['nanga def? 👋', 'dalal ak jàmm — welcome to my world.', 'whoami → IS engineer · full-stack · devsecops · data']);
  const el = $('#tw'); let li = 0, ci = 0, del = false; const tok = ++twToken;
  (function tick() {
    if (tok !== twToken) return;
    const L = lines[li];
    if (!del) { el.textContent = L.slice(0, ++ci); if (ci === L.length) { del = li < lines.length - 1; return setTimeout(tick, del ? 1500 : 99999999); } }
    else { el.textContent = L.slice(0, --ci); if (ci === 0) { del = false; li++; } }
    setTimeout(tick, del ? 22 : 48 + Math.random() * 40);
  })();
}

/* =========================================================
   3D WORLD
   ========================================================= */
const hasGL = !!window.THREE && (() => { try { return !!document.createElement('canvas').getContext('webgl'); } catch (e) { return false; } })();
let world = null;
if (hasGL && window.GEO) { try { world = buildWorld(); } catch (e) { console.error('world', e); } }

function buildWorld() {
  const canvas = $('#world');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !MOBILE, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, MOBILE ? 1.5 : 2));
  renderer.setSize(innerWidth, innerHeight);
  renderer.setClearColor(0x05060F, 1);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.shadowMap.enabled = !MOBILE;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x05060F, 0.0042);
  const camera = new THREE.PerspectiveCamera(40, innerWidth / innerHeight, 0.005, 2000);

  // ---- lights
  const hemi = new THREE.HemisphereLight(0x4a5aa8, 0x07080f, 0.5); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffd6a0, 1.5);
  sun.position.set(-60, 80, 50); scene.add(sun); scene.add(sun.target);
  sun.castShadow = !MOBILE; sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.bias = -0.0008; sun.shadow.normalBias = 0.02;
  const rim = new THREE.DirectionalLight(0x5ce1e6, 0.55); rim.position.set(60, 30, -60); scene.add(rim);

  const P = (lon, lat, y = 0) => new THREE.Vector3(lon - 17, y, -(lat - 2));

  /* ---------- flow shader (animated pulses along tubes) ---------- */
  const flowMats = [];
  function flowMat(color, speed = 0.35, width = 0.18) {
    const m = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { uTime: { value: 0 }, uColor: { value: new THREE.Color(color) }, uOp: { value: 0 }, uProg: { value: 1 }, uSpeed: { value: speed }, uW: { value: width } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
      fragmentShader: `uniform float uTime,uOp,uProg,uSpeed,uW; uniform vec3 uColor; varying vec2 vUv;
        void main(){ if(vUv.x>uProg) discard; float p=fract(vUv.x-uTime*uSpeed); float pulse=smoothstep(uW,0.0,abs(p-0.5));
          float base=0.38; float a=(base+pulse*1.8)*uOp; gl_FragColor=vec4(uColor*(0.8+pulse*1.5),a);}`
    });
    flowMats.push(m); return m;
  }
  function arcTube(a, b, lift, radius, mat) {
    const mid = a.clone().add(b).multiplyScalar(0.5); mid.y += lift;
    const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
    const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 64, radius, 6, false), mat);
    mesh.userData.curve = curve; return mesh;
  }

  /* ---------- OCEAN : digital lat/long grid ---------- */
  const oceanMat = new THREE.ShaderMaterial({
    extensions: { derivatives: true }, transparent: true, depthWrite: false,
    uniforms: { uTime: { value: 0 }, uFine: { value: 0 }, uOp: { value: 1 } },
    vertexShader: 'varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.0); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }',
    fragmentShader: `varying vec3 vW; uniform float uTime,uFine,uOp;
      float grid(vec2 p,float s){ vec2 g=abs(fract(p/s-0.5)-0.5)/fwidth(p/s); return 1.0-min(min(g.x,g.y),1.0); }
      void main(){ vec2 p=vW.xz; float g1=grid(p,5.0)*0.55+grid(p,1.0)*0.22; float g2=grid(p,0.05)*0.35*uFine;
        float wave=0.5+0.5*sin(p.x*1.3+uTime*0.6)*sin(p.y*1.1-uTime*0.45);
        vec3 deep=vec3(0.012,0.02,0.06); vec3 line=mix(vec3(0.18,0.55,0.6),vec3(0.36,0.88,0.9),wave);
        float d=length(p-vec2(-17.3,-12.7)); float glow=exp(-d*0.06)*0.06;
        vec3 c=deep+line*(g1+g2)*0.5+vec3(0.0,0.5,0.45)*glow; gl_FragColor=vec4(c,uOp*(0.92));}`
  });
  const ocean = new THREE.Mesh(new THREE.PlaneGeometry(900, 900), oceanMat);
  ocean.rotation.x = -Math.PI / 2; ocean.position.y = -0.02; ocean.renderOrder = -1; scene.add(ocean);

  /* ---------- STARS ---------- */
  {
    const n = MOBILE ? 900 : 2200, g = new THREE.BufferGeometry(), pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { const v = new THREE.Vector3().randomDirection ? new THREE.Vector3().randomDirection() : new THREE.Vector3(Math.random() - .5, Math.random() - .5, Math.random() - .5).normalize(); v.multiplyScalar(500 + Math.random() * 300); if (v.y < -50) v.y *= -1; pos.set([v.x, v.y, v.z], i * 3); }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    scene.add(new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size: 1.6, sizeAttenuation: false, transparent: true, opacity: 0.7, fog: false })));
  }

  /* ---------- GLOBE (dot matrix) ---------- */
  const R = 22;
  const globe = new THREE.Group(); scene.add(globe);
  const toSphere = (lat, lon, r = R) => { const p = lat * DEG, l = (lon - 17) * DEG; return new THREE.Vector3(r * Math.cos(p) * Math.sin(l), r * Math.sin(p), r * Math.cos(p) * Math.cos(l)); };
  // Africa polygons for highlighting
  const africaPolys = GEO.africa.flatMap(c => c.p).concat(GEO.senegal);
  const bbox = africaPolys.map(r => r.reduce((b, [x, y]) => [Math.min(b[0], x), Math.min(b[1], y), Math.max(b[2], x), Math.max(b[3], y)], [999, 999, -999, -999]));
  const inRing = (x, y, ring) => { let ins = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [xi, yi] = ring[i], [xj, yj] = ring[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) ins = !ins; } return ins; };
  const inAfrica = (lon, lat) => africaPolys.some((r, i) => lon >= bbox[i][0] && lon <= bbox[i][2] && lat >= bbox[i][1] && lat <= bbox[i][3] && inRing(lon, lat, r));
  const inSenegal = (lon, lat) => GEO.senegal.some(r => inRing(lon, lat, r));
  {
    const dots = GEO.dots, n = dots.length, pos = new Float32Array(n * 3), col = new Float32Array(n * 3), ph = new Float32Array(n);
    const cAf = new THREE.Color(0xFFC83D), cSn = new THREE.Color(0x00D68F), cW = new THREE.Color(0x3a4f8f);
    dots.forEach(([lat, lon], i) => {
      const v = toSphere(lat, lon); pos.set([v.x, v.y, v.z], i * 3);
      const c = inSenegal(lon, lat) ? cSn : inAfrica(lon, lat) ? cAf : cW; col.set([c.r, c.g, c.b], i * 3); ph[i] = Math.random() * 6.28;
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setAttribute('aPh', new THREE.BufferAttribute(ph, 1));
    const m = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, uniforms: { uTime: { value: 0 }, uOp: { value: 1 }, uScale: { value: 1 } },
      vertexShader: `attribute float aPh; varying vec3 vC; varying float vTw; uniform float uTime,uScale;
        void main(){ vC=color; vTw=0.75+0.25*sin(uTime*1.6+aPh); vec4 mv=modelViewMatrix*vec4(position,1.0);
          float s=(color.r>0.9||color.g>0.8)?0.42:0.3; gl_PointSize=s*uScale/-mv.z; gl_Position=projectionMatrix*mv; }`,
      fragmentShader: `varying vec3 vC; varying float vTw; uniform float uOp; void main(){ float d=length(gl_PointCoord-0.5); if(d>0.5) discard; gl_FragColor=vec4(vC*vTw*1.15, uOp*smoothstep(0.5,0.2,d)); }`,
      vertexColors: true
    });
    const gp = new THREE.Points(g, m); gp.renderOrder = 2; globe.add(gp); globe.userData.dotMat = m;
    // inner sphere + atmosphere
    const core = new THREE.Mesh(new THREE.SphereGeometry(R * 0.985, 64, 64), new THREE.MeshBasicMaterial({ color: 0x03050d, transparent: true, toneMapped: false }));
    core.renderOrder = 1; globe.add(core); globe.userData.core = core;
    const atm = new THREE.Mesh(new THREE.SphereGeometry(R * 1.18, 64, 64), new THREE.ShaderMaterial({
      transparent: true, side: THREE.BackSide, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uOp: { value: 1 } },
      vertexShader: 'varying vec3 vN; varying vec3 vV; void main(){ vN=normalize(normalMatrix*normal); vec4 mv=modelViewMatrix*vec4(position,1.0); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }',
      fragmentShader: 'varying vec3 vN; varying vec3 vV; uniform float uOp; void main(){ float f=pow(clamp(1.0+dot(vN,vV)*1.15,0.0,1.0),3.0); gl_FragColor=vec4(mix(vec3(0.0,0.84,0.56),vec3(0.36,0.88,0.9),0.5)*f, f*uOp*0.55); }'
    }));
    globe.add(atm); globe.userData.atm = atm;
    // Dakar beacon
    const dk = toSphere(14.69, -17.45);
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 7, 8, 1, true).translate(0, 3.5, 0), new THREE.MeshBasicMaterial({ color: 0xFFC83D, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false }));
    beam.position.copy(dk); beam.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dk.clone().normalize()); globe.add(beam);
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.4, 0.62, 48), new THREE.MeshBasicMaterial({ color: 0xFFC83D, transparent: true, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false }));
    ring.position.copy(dk.clone().multiplyScalar(1.004)); ring.lookAt(dk.clone().multiplyScalar(2)); globe.add(ring);
    globe.userData.ring = ring; globe.userData.beam = beam;
    // world arcs from Dakar (vision)
    const cities = [[48.86, 2.35], [40.71, -74.0], [-23.55, -46.63], [6.52, 3.38], [-1.29, 36.82], [-1.95, 30.06], [30.04, 31.24], [-26.2, 28.05], [33.57, -7.59], [5.36, -4.01], [51.5, -0.12], [25.2, 55.27]];
    const arcs = new THREE.Group(); globe.add(arcs); globe.userData.arcs = arcs;
    cities.forEach(([la, lo], i) => {
      const a = toSphere(14.69, -17.45), b = toSphere(la, lo);
      const pts = []; for (let k = 0; k <= 48; k++) { const t = k / 48; const v = a.clone().lerp(b, t).normalize(); const h = Math.sin(Math.PI * t) * (0.12 + a.distanceTo(b) / R * 0.18); pts.push(v.multiplyScalar(R * (1.005 + h))); }
      const m = flowMat(i % 3 ? 0x5CE1E6 : 0xFFC83D, 0.25 + (i % 4) * 0.05, 0.25);
      arcs.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 64, 0.11, 6, false), m));
      const d = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 12), new THREE.MeshBasicMaterial({ color: 0x5CE1E6, transparent: true }));
      d.position.copy(b.multiplyScalar(1.004)); arcs.add(d);
    });
  }

  /* ---------- AFRICA MAP (extruded relief) ---------- */
  const map = new THREE.Group(); scene.add(map);
  const hash = s => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return ((h >>> 0) % 1000) / 1000; };
  const mapMats = [];
  function extrude(polys, depth) {
    const shapes = polys.filter(r => r.length > 3).map(r => new THREE.Shape(r.map(([lo, la]) => new THREE.Vector2(lo - 17, la - 2))));
    const g = new THREE.ExtrudeGeometry(shapes, { depth: 1, bevelEnabled: false, curveSegments: 1 });
    g.rotateX(-Math.PI / 2); return g;
  }
  function outline(polys, color, op) {
    const grp = new THREE.Group();
    const m = new THREE.LineBasicMaterial({ color, transparent: true, opacity: op });
    polys.forEach(r => { const pts = r.map(([lo, la]) => P(lo, la, 1.001)); pts.push(pts[0]); grp.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), m)); });
    mapMats.push([m, op]); return grp;
  }
  const others = new THREE.Group(); map.add(others);
  const countryMeshes = [];
  GEO.africa.forEach(c => {
    if (c.n === 'Senegal' || c.n === 'Gambia') return;
    const h = 0.45 + hash(c.n) * 1.4;
    const top = new THREE.MeshStandardMaterial({ color: new THREE.Color().setHSL(0.6 + hash(c.n + 'x') * 0.05, 0.5, 0.045 + hash(c.n + 'y') * 0.035), roughness: 0.55, metalness: 0.35, emissive: 0x050a1f, transparent: true });
    const side = new THREE.MeshStandardMaterial({ color: 0x0c1f2a, emissive: 0x00D68F, emissiveIntensity: 0.06 + hash(c.n + 'z') * 0.08, roughness: 0.6, transparent: true });
    mapMats.push([top, 1], [side, 1]);
    const mesh = new THREE.Mesh(extrude(c.p), [top, side]);
    const g = new THREE.Group(); g.add(mesh); g.add(outline(c.p, 0x5CE1E6, 0.35));
    g.scale.y = h; g.userData.h = h; g.userData.name = c.n; others.add(g); countryMeshes.push(g);
    mesh.receiveShadow = true;
  });
  // Gambia
  {
    const top = new THREE.MeshStandardMaterial({ color: 0x14204a, roughness: 0.7, transparent: true, emissive: 0x0a1030 });
    const side = new THREE.MeshStandardMaterial({ color: 0x0c1f2a, emissive: 0x5CE1E6, emissiveIntensity: 0.12, transparent: true });
    mapMats.push([top, 1], [side, 1]);
    const g = new THREE.Group(); g.add(new THREE.Mesh(extrude(GEO.gambia), [top, side])); g.add(outline(GEO.gambia, 0x5CE1E6, 0.5));
    g.userData.h = 0.5; g.scale.y = 0.5; others.add(g); countryMeshes.push(g);
  }
  // Senegal — raised, emerald, gold edge
  const senTopTex = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d');
    const gr = x.createLinearGradient(0, 0, 512, 512); gr.addColorStop(0, '#0d6b47'); gr.addColorStop(1, '#0a8f5c'); x.fillStyle = gr; x.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 2600; i++) { x.fillStyle = `rgba(${Math.random() < .5 ? '255,200,61' : '0,40,20'},${Math.random() * 0.12})`; const s = Math.random() * 6 + 1; x.fillRect(Math.random() * 512, Math.random() * 512, s, s); }
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(0.25, 0.25); t.encoding = THREE.sRGBEncoding; return t;
  })();
  const senTop = new THREE.MeshStandardMaterial({ map: senTopTex, color: 0xffffff, roughness: 0.85, emissive: 0x00D68F, emissiveIntensity: 0.12, transparent: true });
  const senSide = new THREE.MeshStandardMaterial({ color: 0x3a2a12, emissive: 0xFFC83D, emissiveIntensity: 0.45, roughness: 0.5, transparent: true });
  mapMats.push([senTop, 1], [senSide, 1]);
  const senegal = new THREE.Group();
  const senMesh = new THREE.Mesh(extrude(GEO.senegal), [senTop, senSide]); senMesh.receiveShadow = true; senegal.add(senMesh);
  senegal.add(outline(GEO.senegal, 0xFFC83D, 0.95)); map.add(senegal);
  senegal.scale.y = 0.6;

  /* ---------- HOLOGRAPHIC CITY GLOW on Senegal cities ---------- */
  const cityPts = { dakar: [-17.447, 14.693], bignona: [-16.226, 12.81], guediawaye: [-17.39, 14.776], bambey: [-16.457, 14.70], stlouis: [-16.49, 16.03], thies: [-16.93, 14.79], ziguinchor: [-16.27, 12.58], touba: [-15.88, 14.86], kaolack: [-16.07, 14.15], tamba: [-13.67, 13.77], louga: [-16.22, 15.62], kolda: [-14.95, 12.89], matam: [-13.25, 15.66] };
  const onSen = (k, y = 0) => P(cityPts[k][0], cityPts[k][1], y);

  /* ---------- JOURNEY arcs ---------- */
  const journey = new THREE.Group(); senegal.parent.add(journey);
  const jMats = [];
  [['bignona', 'guediawaye', 0x00D68F], ['guediawaye', 'bambey', 0xFFC83D], ['bambey', 'dakar', 0xFF6B4A]].forEach(([a, b, c], i) => {
    const m = flowMat(c, 0.3, 0.3); jMats.push(m);
    const A = onSen(a), B = onSen(b); const t = arcTube(A, B, 0.9 + A.distanceTo(B) * 0.25, 0.045, m); t.userData.i = i; journey.add(t);
  });
  const jNodes = ['bignona', 'guediawaye', 'bambey', 'dakar'].map(k => {
    const s = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 16), new THREE.MeshBasicMaterial({ color: 0xFFC83D, transparent: true }));
    s.userData.k = k; journey.add(s); return s;
  });

  /* ---------- SEED NETWORK (Sen Jiwu) ---------- */
  const network = new THREE.Group(); map.add(network);
  ['stlouis', 'thies', 'touba', 'kaolack', 'tamba', 'ziguinchor', 'louga', 'kolda', 'matam', 'dakar'].forEach((k, i) => {
    const m = flowMat(i % 2 ? 0x00D68F : 0xFFC83D, 0.45 + (i % 3) * 0.1, 0.35);
    const A = onSen('bambey'), B = onSen(k); network.add(arcTube(A, B, 0.5 + A.distanceTo(B) * 0.22, 0.03, m));
    const n = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.02, 16), new THREE.MeshBasicMaterial({ color: 0x5CE1E6, transparent: true })); n.userData.k = k; network.add(n);
  });
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 2.2, 8, 1, true).translate(0, 1.1, 0), new THREE.MeshBasicMaterial({ color: 0x00D68F, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  network.add(hub);

  /* ---------- DAKAR CITY ---------- */
  const city = new THREE.Group(); map.add(city);
  const pen = GEO.peninsula[0];
  const penBox = pen.reduce((b, [x, y]) => [Math.min(b[0], x), Math.min(b[1], y), Math.max(b[2], x), Math.max(b[3], y)], [999, 999, -999, -999]);
  const inPen = (lo, la) => inRing(lo, la, pen);
  {
    const N = MOBILE ? 700 : 1500;
    const winTex = (() => { const c = document.createElement('canvas'); c.width = 32; c.height = 64; const x = c.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, 32, 64); for (let yy = 2; yy < 64; yy += 5) for (let xx = 2; xx < 32; xx += 5) { if (Math.random() < 0.22) { x.fillStyle = Math.random() < .75 ? '#ffb45a' : '#8fe6ff'; x.fillRect(xx, yy, 3, 3); } } const t = new THREE.CanvasTexture(c); t.magFilter = THREE.NearestFilter; return t; })();
    const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.35, metalness: 0.7, emissive: 0xffffff, emissiveMap: winTex, emissiveIntensity: 1.25 });
    const geo = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0);
    const im = new THREE.InstancedMesh(geo, mat, N); im.castShadow = false;
    const dm = new THREE.Object3D(), col = new THREE.Color();
    const centres = [[-17.437, 14.668, 1.0], [-17.47, 14.72, 0.55], [-17.40, 14.755, 0.45], [-17.30, 14.75, 0.35], [-17.51, 14.745, 0.4]];
    let placed = 0, guard = 0;
    while (placed < N && guard++ < N * 30) {
      const lo = lerp(penBox[0], penBox[2], Math.random()), la = lerp(penBox[1], penBox[3], Math.random());
      if (!inPen(lo, la)) continue;
      let dens = 0; centres.forEach(([cx, cy, w]) => { dens += w * Math.exp(-Math.hypot(lo - cx, la - cy) / 0.035); });
      if (Math.random() > 0.04 + dens * 1.1) continue;
      const h = 0.002 + Math.pow(Math.random(), 2.5) * 0.012 + dens * dens * 0.045 * Math.pow(Math.random(), 1.5);
      const w = 0.0018 + Math.random() * 0.0026;
      const p = P(lo, la, 0); dm.position.copy(p); dm.rotation.y = (Math.random() < .5 ? 0 : 0.3) + Math.random() * 0.1; dm.scale.set(w, h, w * (0.8 + Math.random() * 0.6)); dm.updateMatrix();
      im.setMatrixAt(placed, dm.matrix);
      col.setHSL(0.6 + Math.random() * 0.06, 0.3, 0.06 + Math.random() * 0.08); im.setColorAt(placed, col); placed++;
    }
    im.count = placed; city.add(im);
    // street lights
    const L = MOBILE ? 1500 : 4000, lp = new Float32Array(L * 3), lc = new Float32Array(L * 3); let k = 0;
    while (k < L) { const lo = lerp(penBox[0], penBox[2], Math.random()), la = lerp(penBox[1], penBox[3], Math.random()); if (!inPen(lo, la)) continue; const p = P(lo, la, 0.0015); lp.set([p.x, p.y, p.z], k * 3); const c = Math.random() < .82 ? [1, .66, .3] : [.45, .9, .95]; lc.set(c, k * 3); k++; }
    const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.BufferAttribute(lp, 3)); lg.setAttribute('color', new THREE.BufferAttribute(lc, 3));
    city.add(new THREE.Points(lg, new THREE.PointsMaterial({ size: 1.8, sizeAttenuation: false, vertexColors: true, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false })));
    // Phare des Mamelles — rotating beam
    const ph = P(-17.507, 14.726, 0);
    const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.0022, 0.003, 0.03, 10).translate(0, 0.015, 0), new THREE.MeshStandardMaterial({ color: 0xf4efe6, roughness: .5 }));
    tower.position.copy(ph); city.add(tower);
    const bs = new THREE.Shape(); bs.moveTo(0, 0); bs.lineTo(0.5, -0.035); bs.lineTo(0.5, 0.035); bs.lineTo(0, 0);
    const beamG = new THREE.ShapeGeometry(bs).rotateX(-Math.PI / 2);
    const bt = (() => { const c = document.createElement('canvas'); c.width = 128; c.height = 8; const x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 128, 0); g.addColorStop(0, 'rgba(255,240,200,1)'); g.addColorStop(1, 'rgba(255,240,200,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 8); return new THREE.CanvasTexture(c); })();
    const uv = beamG.attributes.uv; const bp = beamG.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, bp.getX(i) / 0.5, 0.5);
    const lBeam = new THREE.Mesh(beamG, new THREE.MeshBasicMaterial({ map: bt, color: 0xfff2c8, transparent: true, opacity: 0.32, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
    const pivot = new THREE.Group(); pivot.position.copy(ph).setY(0.032); pivot.add(lBeam); city.add(pivot); city.userData.pivot = pivot;
    // city light pollution glow
    { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,170,80,.9)'); g.addColorStop(.4, 'rgba(255,140,60,.35)'); g.addColorStop(1, 'rgba(255,120,40,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128);
      const t = new THREE.CanvasTexture(c); [[-17.44, 14.69, 0.16], [-17.38, 14.75, 0.14], [-17.28, 14.74, 0.11]].forEach(([lo, la, r]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(r * 2, r * 2), new THREE.MeshBasicMaterial({ map: t, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.copy(P(lo, la, 0.004)); city.add(m); }); }
    // peninsula glow outline
    const pts = pen.map(([lo, la]) => P(lo, la, 0.002)); pts.push(pts[0]);
    city.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0x5CE1E6, transparent: true, opacity: 0.8 })));
  }

  /* ---------- EMBLEMS : BAOBAB + LION ---------- */
  const emblems = new THREE.Group(); map.add(emblems);
  const BAO = P(-15.85, 14.82), LION = P(-14.62, 14.5);
  // savanna ground disc
  {
    const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d');
    const g = x.createRadialGradient(128, 128, 10, 128, 128, 128); g.addColorStop(0, 'rgba(196,150,90,1)'); g.addColorStop(.6, 'rgba(160,120,60,.85)'); g.addColorStop(1, 'rgba(120,90,40,0)');
    x.fillStyle = g; x.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 1400; i++) { x.fillStyle = `rgba(${Math.random() < .5 ? '90,110,40' : '220,180,110'},${Math.random() * .35})`; const a = Math.random() * 6.28, r = Math.random() * 110; x.fillRect(128 + Math.cos(a) * r, 128 + Math.sin(a) * r, 2, 2 + Math.random() * 3); }
    const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding;
    const disc = new THREE.Mesh(new THREE.CircleGeometry(1.5, 64), new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 1, depthWrite: false }));
    disc.rotation.x = -Math.PI / 2; disc.position.set((BAO.x + LION.x) / 2, 0.003, (BAO.z + LION.z) / 2); disc.receiveShadow = true; emblems.add(disc);
  }
  const baobab = buildBaobab(); baobab.position.copy(BAO); baobab.scale.setScalar(1.15); emblems.add(baobab);
  const lion = buildLion(); lion.position.copy(LION); lion.scale.set(-1.3, 1.3, 1.3); lion.userData.baseRot = -0.15; emblems.add(lion);

  function barkTexture() {
    const c = document.createElement('canvas'); c.width = 256; c.height = 512; const x = c.getContext('2d');
    x.fillStyle = '#8a7360'; x.fillRect(0, 0, 256, 512);
    for (let i = 0; i < 260; i++) { const X = Math.random() * 256, w = 1 + Math.random() * 5; x.strokeStyle = `rgba(${Math.random() < .5 ? '60,45,35' : '180,160,140'},${.15 + Math.random() * .3})`; x.lineWidth = w; x.beginPath(); x.moveTo(X, 0); let xx = X; for (let y = 0; y <= 512; y += 32) { xx += (Math.random() - .5) * 8; x.lineTo(xx, y); } x.stroke(); }
    for (let i = 0; i < 160; i++) { x.strokeStyle = `rgba(50,38,28,${Math.random() * .35})`; x.lineWidth = 1; const y = Math.random() * 512, X = Math.random() * 256; x.beginPath(); x.moveTo(X, y); x.quadraticCurveTo(X + 10, y + 3, X + 20 + Math.random() * 20, y); x.stroke(); }
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 1); t.encoding = THREE.sRGBEncoding; return t;
  }
  function buildBaobab() {
    const grp = new THREE.Group(); const bark = barkTexture();
    const mat = new THREE.MeshStandardMaterial({ map: bark, bumpMap: bark, bumpScale: 0.02, color: 0xc9b5a0, roughness: 0.92, metalness: 0 });
    const prof = [[0.62, 0], [0.58, 0.06], [0.53, 0.2], [0.55, 0.45], [0.55, 0.7], [0.5, 0.92], [0.42, 1.06], [0.33, 1.15], [0.22, 1.21], [0.05, 1.24]].map(([r, y]) => new THREE.Vector2(r, y));
    const tg = new THREE.LatheGeometry(prof, 72);
    const pa = tg.attributes.position;
    for (let i = 0; i < pa.count; i++) { const x = pa.getX(i), y = pa.getY(i), z = pa.getZ(i); const a = Math.atan2(z, x); const f = 1 + 0.07 * Math.sin(7 * a + y * 2.3) + 0.035 * Math.sin(13 * a - y * 5) + 0.02 * Math.sin(29 * a + y * 9) + (y < 0.1 ? (0.1 - y) * 1.6 : 0); pa.setX(i, x * f); pa.setZ(i, z * f); }
    tg.computeVertexNormals();
    const trunk = new THREE.Mesh(tg, mat); trunk.castShadow = true; trunk.receiveShadow = true; grp.add(trunk);
    const crown = new THREE.Group(); crown.position.y = 1.08; grp.add(crown); grp.userData.crown = crown;
    const tips = [];
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    function branch(parent, dir, len, rad, depth) {
      const g = new THREE.CylinderGeometry(rad * (depth >= 2 ? 0.45 : 0.66), rad, len, 10, 3).translate(0, len / 2, 0);
      const gp = g.attributes.position; for (let i = 0; i < gp.count; i++) { const y = gp.getY(i) / len; gp.setX(i, gp.getX(i) + Math.sin(y * 3 + depth) * rad * 0.25); }
      g.computeVertexNormals();
      const m = new THREE.Mesh(g, mat); m.castShadow = true;
      const holder = new THREE.Group(); holder.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize()); holder.add(m); parent.add(holder);
      const end = new THREE.Group(); end.position.y = len; holder.add(end); holder.userData.ph = rnd() * 6.28; holder.userData.d = depth;
      if (depth >= 2) { tips.push(end); return; }
      const kids = depth === 0 ? 2 + (rnd() < .5 ? 1 : 0) : 2;
      for (let k = 0; k < kids; k++) {
        const a = rnd() * 6.28; const out = new THREE.Vector3(Math.cos(a) * 0.8, 0.6 + rnd() * 0.5, Math.sin(a) * 0.8);
        branch(end, out, len * (0.62 + rnd() * 0.12), rad * 0.6, depth + 1);
      }
    }
    for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28 + rnd() * 0.4; const r = 0.22 + rnd() * 0.08; const holder = new THREE.Group(); holder.position.set(Math.cos(a) * r, rnd() * 0.08, Math.sin(a) * r); crown.add(holder); branch(holder, new THREE.Vector3(Math.cos(a), 0.28 + rnd() * 0.3, Math.sin(a)), 0.42 + rnd() * 0.14, 0.15, 0); }
    // leaves — instanced clusters at tips
    const leafGeo = new THREE.IcosahedronGeometry(0.026, 0); leafGeo.scale(1.3, 0.35, 1);
    const leafMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8, emissive: 0x0d1a05 });
    const perTip = 22; const leaves = new THREE.InstancedMesh(leafGeo, leafMat, tips.length * perTip); leaves.castShadow = true;
    grp.updateMatrixWorld(true); const inv = new THREE.Matrix4().copy(grp.matrixWorld).invert();
    const d = new THREE.Object3D(), c = new THREE.Color(); let li = 0;
    tips.forEach(t => { const wp = new THREE.Vector3(); t.getWorldPosition(wp); wp.applyMatrix4(inv); for (let k = 0; k < perTip; k++) { d.position.set(wp.x + (rnd() - .5) * 0.26, wp.y + (rnd() - .15) * 0.1, wp.z + (rnd() - .5) * 0.26); d.rotation.set((rnd() - .5) * .8, rnd() * 6, (rnd() - .5) * .8); d.scale.setScalar(0.6 + rnd() * 0.9); d.updateMatrix(); leaves.setMatrixAt(li, d.matrix); c.setHSL(0.21 + rnd() * 0.06, 0.4, 0.13 + rnd() * 0.1); leaves.setColorAt(li++, c); } });
    grp.add(leaves); grp.userData.leaves = leaves;
    return grp;
  }

  function buildLion() {
    const W = 420, H = 280, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const x = cv.getContext('2d');
    const body = () => {
      x.beginPath(); x.ellipse(230, 140, 108, 50, -0.03, 0, 6.29); x.fill();
      x.beginPath(); x.ellipse(140, 138, 52, 56, 0, 0, 6.29); x.fill();
      x.beginPath(); x.ellipse(305, 150, 44, 52, 0.2, 0, 6.29); x.fill();
      x.fillRect(122, 160, 26, 82); x.fillRect(158, 165, 22, 74); x.fillRect(282, 168, 26, 72); x.fillRect(314, 170, 22, 66);
      x.beginPath(); x.ellipse(136, 242, 18, 7, 0, 0, 6.29); x.ellipse(170, 240, 16, 6, 0, 0, 6.29); x.ellipse(296, 241, 17, 7, 0, 0, 6.29); x.ellipse(326, 237, 15, 6, 0, 0, 6.29); x.fill();
      x.beginPath(); x.ellipse(78, 100, 38, 34, 0.1, 0, 6.29); x.fill(); x.beginPath(); x.ellipse(48, 116, 24, 18, 0.15, 0, 6.29); x.fill();
    };
    const mane = () => { x.beginPath(); for (let i = 0; i <= 40; i++) { const a = i / 40 * 6.283, r = 66 + (i % 2 ? 14 : -4) + Math.sin(i * 1.7) * 5; const px = 104 + Math.cos(a) * r * 0.95, py = 104 + Math.sin(a) * r * 1.05; i ? x.lineTo(px, py) : x.moveTo(px, py); } x.fill(); };
    const tail = () => { x.lineWidth = 9; x.lineCap = 'round'; x.beginPath(); x.moveTo(340, 128); x.quadraticCurveTo(392, 150, 384, 208); x.stroke(); x.beginPath(); x.ellipse(384, 214, 10, 14, 0, 0, 6.29); x.fill(); };
    x.fillStyle = x.strokeStyle = '#fff'; mane(); body(); tail();
    const full = x.getImageData(0, 0, W, H).data;
    // mane mask
    x.clearRect(0, 0, W, H); mane(); x.globalCompositeOperation = 'destination-out'; x.beginPath(); x.ellipse(70, 104, 34, 30, 0.1, 0, 6.29); x.ellipse(44, 118, 24, 18, .15, 0, 6.29); x.fill(); x.globalCompositeOperation = 'source-over';
    const maneD = x.getImageData(0, 0, W, H).data;
    // thickness via blur
    x.clearRect(0, 0, W, H); x.filter = 'blur(14px)'; mane(); body(); x.filter = 'none';
    const thick = x.getImageData(0, 0, W, H).data;
    const S = 0.0036, step = MOBILE ? 3 : 2;
    const pos = [], typ = [], ph = [];
    for (let py = 0; py < H; py += step) for (let px = 0; px < W; px += step) {
      const i = (py * W + px) * 4; if (full[i + 3] < 128) continue;
      const isMane = maneD[i + 3] > 128, isTail = px > 336;
      const t = Math.max(0.12, thick[i + 3] / 255) * (isMane ? 1.25 : 1) * (isTail ? 0.25 : 1);
      const layers = isMane ? 3 : 2;
      for (let l = 0; l < layers; l++) {
        const shell = Math.random() < 0.65; const z = (shell ? (Math.random() < .5 ? -1 : 1) : (Math.random() * 2 - 1)) * t * 0.24;
        pos.push((px - 200 + (Math.random() - .5) * step) * S, (250 - py) * S, z);
        typ.push(isTail ? 2 : isMane ? 1 : 0); ph.push(Math.random() * 6.28);
      }
    }
    // eye
    for (let k = 0; k < 40; k++) { pos.push((62 - 200 + (Math.random() - .5) * 4) * S, (250 - 92 + (Math.random() - .5) * 3) * S, 0.06 + Math.random() * 0.01); typ.push(3); ph.push(Math.random() * 6); pos.push((62 - 200 + (Math.random() - .5) * 4) * S, (250 - 92 + (Math.random() - .5) * 3) * S, -0.06 - Math.random() * 0.01); typ.push(3); ph.push(Math.random() * 6); }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('aType', new THREE.Float32BufferAttribute(typ, 1)); g.setAttribute('aPh', new THREE.Float32BufferAttribute(ph, 1));
    const m = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { uTime: { value: 0 }, uOp: { value: 1 }, uScale: { value: 1 } },
      vertexShader: `attribute float aType,aPh; uniform float uTime,uScale; varying vec3 vC; varying float vA;
        void main(){ vec3 p=position;
          float breath=1.0+0.018*sin(uTime*1.6); if(aType<0.5){ p.y=(p.y-0.42)*breath+0.42; p.z*=breath; }
          if(aType>0.5&&aType<1.5){ p+=0.006*vec3(sin(uTime*2.0+aPh),cos(uTime*1.7+aPh),sin(uTime*1.3+aPh*2.0)); }
          if(aType>1.5&&aType<2.5){ vec2 piv=vec2(0.50,0.44); vec2 d=p.xy-piv; float a=0.18*sin(uTime*1.4)*smoothstep(0.0,0.25,length(d)); p.xy=piv+mat2(cos(a),-sin(a),sin(a),cos(a))*d; }
          float scan=fract(uTime*0.18); float sx=mix(-0.8,0.8,scan); float sb=exp(-pow((p.x-sx)*18.0,2.0));
          vec3 body=mix(vec3(1.0,0.78,0.24),vec3(1.0,0.9,0.55),0.5+0.5*sin(aPh)); vec3 mn=mix(vec3(1.0,0.45,0.18),vec3(1.0,0.62,0.2),0.5+0.5*sin(aPh));
          vC= aType>2.5? vec3(0.4,1.0,1.0) : (aType>0.5&&aType<1.5? mn : body); vC+=vec3(0.3,1.0,0.9)*sb*0.9;
          vA=(0.55+0.45*sin(uTime*2.0+aPh*3.0))*(aType>2.5?2.0:1.0);
          vec4 mv=modelViewMatrix*vec4(p,1.0); gl_PointSize=(aType>2.5?0.03:0.016)*uScale/-mv.z; gl_Position=projectionMatrix*mv; }`,
      fragmentShader: 'uniform float uOp; varying vec3 vC; varying float vA; void main(){ float d=length(gl_PointCoord-0.5); if(d>0.5) discard; gl_FragColor=vec4(vC, uOp*vA*smoothstep(0.5,0.0,d)*0.85); }'
    });
    const grp = new THREE.Group(); const pts = new THREE.Points(g, m); grp.add(pts); grp.userData.mat = m;
    // holo base rings
    const r1 = new THREE.Mesh(new THREE.RingGeometry(0.72, 0.74, 96), new THREE.MeshBasicMaterial({ color: 0xFFC83D, transparent: true, opacity: .7, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false }));
    r1.rotation.x = -Math.PI / 2; r1.position.y = 0.006; grp.add(r1);
    const r2 = new THREE.Mesh(new THREE.RingGeometry(0.6, 0.605, 6, 1), new THREE.MeshBasicMaterial({ color: 0x5CE1E6, transparent: true, opacity: .6, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false }));
    r2.rotation.x = -Math.PI / 2; r2.position.y = 0.008; grp.add(r2); grp.userData.rings = [r1, r2];
    // light cone
    const cone = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.72, 1.1, 64, 1, true).translate(0, 0.55, 0), new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { uOp: { value: 1 } },
      vertexShader: 'varying float vY; void main(){ vY=position.y; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
      fragmentShader: 'varying float vY; uniform float uOp; void main(){ gl_FragColor=vec4(1.0,0.78,0.24,(1.0-vY/1.1)*0.09*uOp); }'
    }));
    grp.add(cone); grp.userData.cone = cone;
    return grp;
  }


  /* ---------- UADB CAMPUS (Bambey) ---------- */
  const campus = new THREE.Group(); map.add(campus);
  const UADB = P(-16.478, 14.694), CNRA = P(-16.43, 14.716);
  {
    const base = new THREE.Group(); base.position.copy(UADB); campus.add(base); campus.userData.base = base;
    // campus ground ring + grid disc
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.075, 0.078, 96), new THREE.MeshBasicMaterial({ color: 0xFFC83D, transparent: true, opacity: .8, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false }));
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.0015; base.add(ring); campus.userData.ring = ring;
    // holographic buildings
    const bMat = new THREE.MeshStandardMaterial({ color: 0x0d1530, emissive: 0x0a2a3a, emissiveIntensity: .6, roughness: .4, metalness: .5 });
    const eMat = new THREE.LineBasicMaterial({ color: 0x5CE1E6, transparent: true, opacity: .9 });
    [[-0.035, -0.012, .03, .012, .02], [-0.008, -0.03, .022, .018, .014], [0.022, -0.008, .018, .026, .016], [0.04, 0.025, .03, .01, .02], [-0.03, 0.03, .016, .016, .028], [0.0, 0.04, .026, .012, .012], [0.045, -0.035, .014, .014, .014]].forEach(([x, z, w, h, d]) => {
      const g = new THREE.BoxGeometry(w, h, d).translate(0, h / 2, 0); const m = new THREE.Mesh(g, bMat); m.position.set(x, 0, z); base.add(m);
      const e = new THREE.LineSegments(new THREE.EdgesGeometry(g), eMat); e.position.copy(m.position); base.add(e);
    });
    // two branches D2A → SI merging (git style)
    const top = new THREE.Vector3(0, 0.17, 0);
    const mk = (from, color) => { const c = new THREE.CubicBezierCurve3(from, from.clone().setY(0.08), new THREE.Vector3(0, 0.1, 0), top); const m = flowMat(color, 0.5, 0.25); base.add(new THREE.Mesh(new THREE.TubeGeometry(c, 48, 0.0028, 8, false), m)); return c; };
    mk(new THREE.Vector3(-0.045, 0.002, 0.045), 0x00D68F);
    mk(new THREE.Vector3(0.045, 0.002, 0.045), 0xFFC83D);
    const head = new THREE.Mesh(new THREE.CylinderGeometry(0.0028, 0.0028, 0.05, 8).translate(0, 0.025, 0), flowMat(0xFF6B4A, 0.6, 0.3)); head.position.copy(top); base.add(head);
    const knot = new THREE.Mesh(new THREE.SphereGeometry(0.007, 16, 16), new THREE.MeshBasicMaterial({ color: 0xFFC83D })); knot.position.copy(top); base.add(knot); campus.userData.knot = knot;
    // holographic plate (billboard)
    const plateCv = document.createElement('canvas'); plateCv.width = 1024; plateCv.height = 400;
    const plateTex = new THREE.CanvasTexture(plateCv); plateTex.encoding = THREE.sRGBEncoding;
    const drawPlate = () => {
      const x = plateCv.getContext('2d'); x.clearRect(0, 0, 1024, 400);
      x.fillStyle = 'rgba(6,9,24,.78)'; x.strokeStyle = 'rgba(255,200,61,.9)'; x.lineWidth = 4;
      x.beginPath(); x.roundRect ? x.roundRect(6, 6, 1012, 388, 28) : x.rect(6, 6, 1012, 388); x.fill(); x.stroke();
      x.fillStyle = '#FFC83D'; x.font = '800 92px Syne, sans-serif'; x.fillText('UADB', 48, 120);
      x.fillStyle = '#EDEFF7'; x.font = '600 38px Manrope, sans-serif'; x.fillText('Université Alioune Diop de Bambey', 48, 180);
      x.fillStyle = '#5CE1E6'; x.font = '500 32px JetBrains Mono, monospace';
      x.fillText(I18N.lang === 'en' ? 'UFR SATIC · ICT Department' : 'UFR SATIC · Département TIC', 48, 240);
      x.fillStyle = '#00D68F'; x.fillText('D2A 2021–2024  →  SI 2024–2026', 48, 292);
      x.fillStyle = '#8A90B2'; x.font = 'italic 500 30px Manrope, sans-serif'; x.fillText('« L’Excellence est ma constance, l’Éthique ma vertu »', 48, 352);
      plateTex.needsUpdate = true;
    };
    drawPlate(); if (document.fonts) document.fonts.ready.then(drawPlate); I18N.onChange(drawPlate);
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.078), new THREE.MeshBasicMaterial({ map: plateTex, transparent: true, depthWrite: false, side: THREE.DoubleSide }));
    plate.position.set(0.02, 0.29, 0); base.add(plate); campus.userData.plate = plate;
    // open book — Présence Africaine
    const book = new THREE.Group(); book.position.set(0.085, 0.06, 0.02); base.add(book); campus.userData.book = book;
    const pageG = () => { const g = new THREE.PlaneGeometry(0.032, 0.042, 12, 1); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const u = (p.getX(i) + 0.016) / 0.032; p.setZ(i, Math.sin(u * Math.PI) * 0.004 - u * 0.006); } g.translate(0.016, 0, 0); g.computeVertexNormals(); return g; };
    const pageTex = (() => { const c = document.createElement('canvas'); c.width = 128; c.height = 160; const x = c.getContext('2d'); x.fillStyle = '#f3ead8'; x.fillRect(0, 0, 128, 160); x.fillStyle = 'rgba(60,45,30,.45)'; for (let y = 22; y < 150; y += 9) x.fillRect(14, y, 100 - (y % 27 === 0 ? 30 : 0), 3); const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; return t; })();
    const pMat = new THREE.MeshStandardMaterial({ map: pageTex, emissive: 0xffe2a8, emissiveIntensity: .35, side: THREE.DoubleSide, roughness: .9 });
    const pr = new THREE.Mesh(pageG(), pMat); pr.rotation.y = -0.35; book.add(pr);
    const pl = new THREE.Mesh(pageG(), pMat); pl.rotation.y = Math.PI + 0.35; book.add(pl);
    const cover = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.046, 0.002), new THREE.MeshStandardMaterial({ color: 0xa8321f, roughness: .7 })); cover.position.set(0, 0, -0.006); book.add(cover);
    const glow = new THREE.Mesh(new THREE.CircleGeometry(0.05, 32), new THREE.MeshBasicMaterial({ color: 0xFFC83D, transparent: true, opacity: .18, blending: THREE.AdditiveBlending, depthWrite: false })); glow.position.z = -0.01; book.add(glow);
    // UADB → CNRA link (study + research)
    const cn = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.004, 24), new THREE.MeshBasicMaterial({ color: 0x00D68F })); cn.position.copy(CNRA).setY(0.002); campus.add(cn);
    const cnBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.0025, 0.0025, 0.12, 8, 1, true).translate(0, 0.06, 0), new THREE.MeshBasicMaterial({ color: 0x00D68F, transparent: true, opacity: .7, blending: THREE.AdditiveBlending, depthWrite: false })); cnBeam.position.copy(CNRA); campus.add(cnBeam);
    campus.add(arcTube(UADB.clone().setY(0.004), CNRA.clone().setY(0.004), 0.05, 0.002, flowMat(0x5CE1E6, 0.5, 0.3)));
  }

  /* ---------- FIELD : seeds from research to farmers ---------- */
  const field = new THREE.Group(); map.add(field);
  const seedCols = [new THREE.Color(0x00D68F), new THREE.Color(0x8FE36A), new THREE.Color(0xFFC83D), new THREE.Color(0xFF9F3D)];
  const seedPaths = [];
  {
    let rs = 11; const rnd = () => (rs = (rs * 16807) % 2147483647) / 2147483647;
    const hubP = onSen('bambey', 0.02);
    const dests = ['stlouis', 'thies', 'touba', 'kaolack', 'tamba', 'ziguinchor', 'louga', 'kolda', 'matam'];
    dests.forEach((k, di) => {
      const B = onSen(k, 0.02);
      const c1 = new THREE.QuadraticBezierCurve3(hubP, hubP.clone().add(B).multiplyScalar(0.5).setY(0.6 + hubP.distanceTo(B) * 0.2), B);
      field.add(new THREE.Mesh(new THREE.TubeGeometry(c1, 48, 0.012, 5, false), flowMat(0x00D68F, 0.3, 0.2)));
      seedPaths.push({ c: c1, from: 0, to: 2, n: 5, sp: 0.16 + rnd() * 0.06, off: rnd() });
      const node = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.02, 20), new THREE.MeshBasicMaterial({ color: 0xFFC83D, transparent: true })); node.position.copy(B); field.add(node);
      for (let j = 0; j < 3; j++) {
        const a = rnd() * 6.28, r = 0.35 + rnd() * 0.4; const F = B.clone().add(new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r));
        const c2 = new THREE.QuadraticBezierCurve3(B, B.clone().add(F).multiplyScalar(0.5).setY(0.25), F);
        field.add(new THREE.Mesh(new THREE.TubeGeometry(c2, 24, 0.006, 4, false), flowMat(0xFF9F3D, 0.45, 0.25)));
        seedPaths.push({ c: c2, from: 2, to: 3, n: 2, sp: 0.3 + rnd() * 0.1, off: rnd() });
        const plot = new THREE.Mesh(new THREE.CircleGeometry(0.06, 6), new THREE.MeshBasicMaterial({ color: 0xFF9F3D, transparent: true, opacity: .55, side: THREE.DoubleSide })); plot.rotation.x = -Math.PI / 2; plot.position.copy(F).setY(0.012); field.add(plot);
      }
    });
    const total = seedPaths.reduce((s, p) => s + p.n, 0);
    const seeds = new THREE.InstancedMesh(new THREE.SphereGeometry(0.045, 10, 10), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true }), total);
    field.add(seeds); field.userData.seeds = seeds;
    const hubBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.6, 16, 1, true).translate(0, 1.3, 0), new THREE.MeshBasicMaterial({ color: 0x00D68F, transparent: true, opacity: .35, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
    hubBeam.position.copy(hubP); field.add(hubBeam);
  }
  const seedDummy = new THREE.Object3D(), seedCol = new THREE.Color();
  function updateSeeds(t) {
    const im = field.userData.seeds; let i = 0;
    for (const p of seedPaths) for (let k = 0; k < p.n; k++) {
      const u = (t * p.sp + p.off + k / p.n) % 1;
      seedDummy.position.copy(p.c.getPoint(u)); const s = 0.6 + Math.sin(u * Math.PI) * 0.6; seedDummy.scale.setScalar(s); seedDummy.updateMatrix(); im.setMatrixAt(i, seedDummy.matrix);
      const f = p.from + (p.to - p.from) * u, fi = Math.min(2, Math.floor(f));
      seedCol.copy(seedCols[fi]).lerp(seedCols[fi + 1], f - fi); im.setColorAt(i, seedCol); i++;
    }
    im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true;
  }

  /* ---------- LABELS ---------- */
  const labelDefs = [
    { t: ['Sénégal', 'Senegal'], s: 'Teranga', p: () => P(-14.6, 15.2, S.senH + 0.02), scenes: ['africa'], cls: 'main' },
    { t: 'Dakar', s: 'Cap-Vert', p: () => onSen('dakar', S.senH), scenes: ['senegal'], cls: 'main' },
    { t: 'Dakar', s: ['aujourd\'hui', 'today'], p: () => onSen('dakar', S.senH), scenes: ['journey'], cls: 'main' },
    { t: 'Saint-Louis', p: () => onSen('stlouis', S.senH), scenes: ['senegal'] },
    { t: 'Thiès', p: () => onSen('thies', S.senH), scenes: ['senegal'], cls: 'below' },
    { t: 'Touba', p: () => onSen('touba', S.senH), scenes: ['senegal'] },
    { t: 'Kaolack', p: () => onSen('kaolack', S.senH), scenes: ['senegal'], cls: 'below' },
    { t: 'Tambacounda', p: () => onSen('tamba', S.senH), scenes: ['senegal'] },
    { t: 'Ziguinchor', p: () => onSen('ziguinchor', S.senH), scenes: ['senegal'], cls: 'below' },
    { t: 'Bignona', s: ['origines · Casamance', 'roots · Casamance'], p: () => onSen('bignona', S.senH), scenes: ['journey'], cls: 'green' },
    { t: 'Guédiawaye', s: ['bac S · 2020', 'science bac · 2020'], p: () => onSen('guediawaye', S.senH), scenes: ['journey'], cls: 'below' },
    { t: 'Bambey', s: 'UADB · ISRA/CNRA', p: () => onSen('bambey', S.senH), scenes: ['journey'], cls: 'green' },
    { t: 'ISRA · CNRA Bambey', s: 'Sen Jiwu', p: () => onSen('bambey', S.senH + 2.2), scenes: [], cls: 'main' },
    { t: 'Baobab', s: ['enracinement', 'deep roots'], p: () => P(-15.85, 14.82, S.senH + 2.3), scenes: ['emblems'], cls: 'green' },
    { t: 'Lion', s: ['force · courage', 'strength · courage'], p: () => P(-14.62, 14.5, S.senH + 1.3), scenes: ['emblems'], cls: 'main' },
    { t: 'Plateau', s: ['centre-ville', 'city centre'], p: () => P(-17.437, 14.668, S.senH + 0.05), scenes: ['dakar', 'contact'], cls: 'below' },
    { t: 'Pointe des Almadies', s: ["extrême ouest de l'Afrique", 'westernmost point of Africa'], p: () => P(-17.52, 14.744, S.senH + 0.02), scenes: ['dakar', 'contact'], cls: 'main' },
    { t: 'Guédiawaye', p: () => P(-17.39, 14.776, S.senH + 0.02), scenes: ['dakar'] },
    { t: 'Rufisque', p: () => P(-17.27, 14.716, S.senH + 0.02), scenes: ['dakar'] },
    { t: ['Licence D2A', "Bachelor's D2A"], s: '2021 – 2024', p: () => UADB.clone().add(new THREE.Vector3(-0.045, S.senH + 0.03, 0.045)), scenes: ['uadb'], cls: 'below green' },
    { t: ['Master SI', "Master's IS"], s: '2024 – 2026', p: () => UADB.clone().add(new THREE.Vector3(0.045, S.senH + 0.03, 0.045)), scenes: ['uadb'], cls: 'below' },
    { t: 'ISRA · CNRA', s: ['stage · Sen Jiwu', 'internship · Sen Jiwu'], p: () => CNRA.clone().setY(S.senH + 0.12), scenes: ['uadb'], cls: 'green' },
    { t: 'Présence Africaine', s: ['Alioune DIOP · 1947', 'Alioune DIOP · 1947'], p: () => UADB.clone().add(new THREE.Vector3(0.085, S.senH + 0.09, 0.02)), scenes: ['uadb'], cls: 'main' },
    { t: 'ISRA · CNRA Bambey', s: ['recherche · G0 → G3', 'research · G0 → G3'], p: () => onSen('bambey', S.senH + 2.6), scenes: ['field'], cls: 'green' },
    { t: 'Dakar', s: 'toussaint.dev', p: () => { const v = toSphere(14.69, -17.45, R * 1.02); return v.applyMatrix4(globe.matrixWorld); }, scenes: ['hero', 'about', 'vision'], cls: 'main' }
  ];
  const labelsEl = $('#labels');
  const tx = v => Array.isArray(v) ? I18N.t(v[0], v[1]) : v;
  const paint = d => { const t = tx(d.t), s = tx(d.s); const inner = `<b>${t}${s ? '<small>' + s + '</small>' : ''}</b>`; d.el.innerHTML = (d.cls || '').includes('below') ? `<span class="pin"></span>${inner}` : `${inner}<span class="pin"></span>`; };
  labelDefs.forEach(d => { const e = document.createElement('div'); e.className = 'lbl ' + (d.cls || ''); e.style.opacity = 0; labelsEl.appendChild(e); d.el = e; d.o = 0; paint(d); });
  I18N.onChange(() => labelDefs.forEach(paint));

  /* ---------- SCENE KEYFRAMES ---------- */
  const orbit = (look, dist, tilt, az) => { const t = tilt * DEG, a = az * DEG; return look.clone().add(new THREE.Vector3(Math.sin(a) * Math.cos(t), Math.sin(t), Math.cos(a) * Math.cos(t)).multiplyScalar(dist)); };
  function key(name, time) {
    const asp = innerWidth / innerHeight, side = clamp((asp - 0.9) / 0.9, 0, 1); // 0 portrait → 1 wide
    const mob = 1 - side;
    const L = (x, y, z) => new THREE.Vector3(x, y, z);
    let look, pos, f = { globe: 0, map: 1, senH: 0.6, oth: 1, journey: 0, network: 0, city: 0, emb: 0, arcs: 0, fine: 0, campus: 0, field: 0 };
    switch (name) {
      case 'hero': look = L(-24 * side, -9 * mob, 0); pos = orbit(look, 92 + 40 * mob, 6, 0); f = { ...f, globe: 1, map: 0 }; break;
      case 'about': look = L(-20 * side, -10 * mob, 0); pos = orbit(look, 70 + 45 * mob, 14, -10); f = { ...f, globe: 1, map: 0 }; break;
      case 'africa': look = L(-27 * side, 0, 3 + 14 * mob); pos = orbit(look, 100 + 70 * mob, 50, 14); f = { ...f, senH: 4.2 }; break;
      case 'senegal': look = L(-32.2 - 3.2 * side, 0.4, -12.6 + 3 * mob); pos = orbit(look, 13.5 + 10 * mob, 44, 12); f = { ...f, senH: 0.6, oth: 0.22 }; break;
      case 'emblems': look = L(-32.25 - 1.9 * side, 0.85, -12.55 + 0.9 * mob); pos = orbit(look, 7.2 + 7 * mob, 13 + 8 * mob, 10); f = { ...f, senH: 0.3, oth: 0.15, emb: 1 }; break;
      case 'journey': look = L(-33.2 - 2.6 * side, 0.6, -11.9 + 2.5 * mob); pos = orbit(look, 10.5 + 8 * mob, 50, -8); f = { ...f, senH: 0.45, oth: 0.18, journey: 1 }; break;
      case 'uadb': look = L(-33.48 - 0.24 * side, 0.12, -12.71 + 0.12 * mob); pos = orbit(look, 0.7 + 0.5 * mob, 20, 14 + Math.sin(time * 0.2) * 6); f = { ...f, senH: 0.02, oth: 0.08, campus: 1 }; break;
      case 'field': look = L(-31.4 - 3.4 * side, 0.3, -12.9 + 2.5 * mob); pos = orbit(look, 11.5 + 9 * mob, 50, -6 + Math.sin(time * 0.15) * 5); f = { ...f, senH: 0.25, oth: 0.15, field: 1 }; break;
      case 'dakar': look = L(-34.33 - 0.3 * side, 0.03, -12.73 + 0.15 * mob); pos = orbit(look, 0.95 + 0.7 * mob, 36, 28); f = { ...f, senH: 0.03, oth: 0.1, city: 1, fine: 1 }; break;
      case 'project': look = L(-32.6, 0.3, -12.8); pos = orbit(look, 15 + 8 * mob, 58, -12 + time * 2); f = { ...f, senH: 0.35, oth: 0.18, network: 1 }; break;
      case 'projects': case 'stack': case 'terminal': case 'parcours':
        look = L(-6, 0, 0); pos = orbit(look, 120, 48, time * 3); f = { ...f, senH: 2.4 }; break;
      case 'vision': look = L(-24 * side, -9 * mob, 0); pos = orbit(look, 88 + 40 * mob, 18, 0); f = { ...f, globe: 1, map: 0, arcs: 1 }; break;
      case 'contact': look = L(-34.36 - 0.12 * side, 0.03, -12.72 + 0.1 * mob); pos = orbit(look, 0.85 + 0.6 * mob, 26, -38); f = { ...f, senH: 0.03, oth: 0.1, city: 1, fine: 1 }; break;
      default: look = L(0, 0, 0); pos = L(0, 60, 80);
    }
    return { look, pos, f };
  }

  /* ---------- STATE & LOOP ---------- */
  const S = { globe: 1, map: 0, senH: 0.6, oth: 1, journey: 0, network: 0, city: 0, emb: 0, arcs: 0, fine: 0, campus: 0, field: 0 };
  let active = 'hero', since = 0;
  const camPos = new THREE.Vector3(-17, 8, 74), camLook = new THREE.Vector3(-17, 0, 0);
  const mouse = new THREE.Vector2();
  addEventListener('pointermove', e => { mouse.set(e.clientX / innerWidth - 0.5, e.clientY / innerHeight - 0.5); }, { passive: true });
  const clock = new THREE.Clock(); let T = 0;
  const pointScale = () => innerHeight * renderer.getPixelRatio() / (2 * Math.tan(20 * DEG));

  function setOpacity(mats, v) { mats.forEach(([m, base]) => { m.opacity = base * v; }); }
  function setGroupOpacity(g, v) { g.traverse(o => { if (o.material) { const ms = Array.isArray(o.material) ? o.material : [o.material]; ms.forEach(m => { if (m.uniforms && m.uniforms.uOp) m.uniforms.uOp.value = v; else { if (m.userData.base === undefined) m.userData.base = m.opacity; m.transparent = true; m.opacity = m.userData.base * v; } }); } }); g.visible = v > 0.01; }

  function frame() {
    const dt = Math.min(clock.getDelta(), 0.05); T += dt; since += dt;
    const k = key(active, T);
    const ease = SNAP ? 1 : 1 - Math.exp(-dt * (REDUCED ? 20 : 1.9));
    // flags
    for (const n in S) S[n] = SNAP ? k.f[n] : lerp(S[n], k.f[n], 1 - Math.exp(-dt * (n === 'senH' ? 1.6 : 2.4)));
    // camera
    const par = REDUCED ? new THREE.Vector3() : new THREE.Vector3(mouse.x, -mouse.y, 0).multiplyScalar(k.pos.distanceTo(k.look) * 0.025);
    camPos.lerp(k.pos.clone().add(par), ease); camLook.lerp(k.look, ease);
    camera.position.copy(camPos); camera.lookAt(camLook);
    { const dd = camPos.distanceTo(camLook); camera.near = clamp(dd * 0.004, 0.002, 1); camera.far = clamp(dd * 40, 60, 2000); } camera.updateProjectionMatrix();

    // globe
    globe.visible = S.globe > 0.01;
    if (globe.visible) {
      const target = active === 'vision' ? Math.sin(T * 0.12) * 0.9 : Math.sin(T * 0.18) * 0.35;
      globe.rotation.y = lerp(globe.rotation.y, target, 0.02); globe.rotation.x = 0.12;
      const sc = 1 + (1 - S.globe) * 0.9; globe.scale.setScalar(sc);
      globe.userData.dotMat.uniforms.uOp.value = S.globe; globe.userData.dotMat.uniforms.uTime.value = T; globe.userData.dotMat.uniforms.uScale.value = pointScale() * 0.35;
      globe.userData.core.material.opacity = S.globe; globe.userData.atm.material.uniforms.uOp.value = S.globe;
      const rs = 1 + (T * 0.8 % 1) * 2.2; globe.userData.ring.scale.setScalar(rs); globe.userData.ring.material.opacity = (1 - (rs - 1) / 2.2) * S.globe;
      globe.userData.beam.material.opacity = 0.8 * S.globe;
      setGroupOpacity(globe.userData.arcs, S.arcs * S.globe);
    }
    // map
    map.visible = S.map > 0.01; ocean.material.uniforms.uOp.value = 0.25 + 0.75 * S.map;
    if (map.visible) {
      setOpacity(mapMats, S.map);
      senegal.scale.y = Math.max(0.02, S.senH);
      countryMeshes.forEach(g => { g.scale.y = Math.max(0.02, g.userData.h * S.oth + Math.sin(T * 0.8 + g.userData.h * 9) * 0.02 * S.oth); });
      senSide.emissiveIntensity = 0.35 + 0.25 * Math.sin(T * 2);
      // journey
      setGroupOpacity(journey, S.journey * S.map);
      if (journey.visible) {
        jMats.forEach((m, i) => { m.uniforms.uProg.value = clamp((since - 0.5 - i * 0.9) / 1.1, 0, 1) * (active === 'journey' ? 1 : 0) + (active === 'journey' ? 0 : 1); });
        jNodes.forEach((n, i) => { n.position.copy(onSen(n.userData.k, S.senH + 0.05)); n.scale.setScalar(1 + 0.3 * Math.sin(T * 3 + i)); });
        journey.children.forEach(c => { if (c.userData.curve) c.position.y = S.senH; });
      }
      // network
      setGroupOpacity(network, S.network * S.map);
      if (network.visible) { network.position.y = S.senH + 0.01; network.children.forEach(c => { if (c.userData.k) c.position.copy(onSen(c.userData.k, 0.01)); }); hub.position.copy(onSen('bambey', 0)); }
      // city
      setGroupOpacity(city, S.city);
      city.position.y = S.senH;
      if (city.visible) city.userData.pivot.rotation.y = T * 0.9;
      // campus
      setGroupOpacity(campus, S.campus); campus.position.y = S.senH;
      if (campus.visible) { const u = campus.userData; u.plate.quaternion.copy(camera.quaternion); u.book.position.y = 0.06 + Math.sin(T * 1.3) * 0.006; u.book.rotation.y = Math.sin(T * 0.5) * 0.4; u.knot.scale.setScalar(1 + 0.3 * Math.sin(T * 4)); u.ring.rotation.z = T * 0.3; }
      // field
      setGroupOpacity(field, S.field); field.position.y = S.senH;
      if (field.visible) updateSeeds(T);
      // emblems
      setGroupOpacity(emblems, S.emb);
      emblems.position.y = S.senH;
      if (emblems.visible) {
        const cr = baobab.userData.crown; cr.rotation.z = Math.sin(T * 0.7) * 0.012; cr.rotation.x = Math.sin(T * 0.53) * 0.01;
        cr.traverse(o => { if (o.userData.ph !== undefined) { o.rotation.z = Math.sin(T * 1.1 + o.userData.ph) * 0.015 * (o.userData.d + 1); } });
        baobab.userData.leaves.rotation.y = Math.sin(T * 0.6) * 0.01;
        const lm = lion.userData.mat; lm.uniforms.uTime.value = T; lm.uniforms.uScale.value = pointScale(); lm.uniforms.uOp.value = S.emb;
        lion.userData.rings[0].rotation.z = T * 0.4; lion.userData.rings[1].rotation.z = -T * 0.6; lion.userData.cone.material.uniforms.uOp.value = S.emb;
        lion.rotation.y = lion.userData.baseRot + Math.sin(T * 0.25) * 0.12;
      }
      // shadows follow the emblems scene
      if (S.emb > 0.05) { sun.target.position.copy(BAO).setY(0); sun.position.copy(BAO).add(new THREE.Vector3(-6, 9, 5)); const sc = sun.shadow.camera; sc.left = -3; sc.right = 3; sc.top = 3; sc.bottom = -3; sc.near = 1; sc.far = 30; sc.updateProjectionMatrix(); }
      else { sun.position.set(-60, 80, 50); sun.target.position.set(0, 0, 0); }
    }
    senTop.color.setScalar(1 - 0.78 * S.city - 0.45 * S.campus); senTop.emissiveIntensity = 0.12 * (1 - S.city);
    sun.intensity = 1.5 * (1 - 0.8 * S.city); hemi.intensity = 0.5 * (1 - 0.6 * S.city); rim.intensity = 0.55 + 0.6 * S.city;
    flowMats.forEach(m => m.uniforms.uTime.value = T);
    oceanMat.uniforms.uTime.value = T; oceanMat.uniforms.uFine.value = S.fine;

    renderer.render(scene, camera);
    updateLabels();
    requestAnimationFrame(frame);
  }

  const tmp = new THREE.Vector3();
  function updateLabels() {
    const w = innerWidth, h = innerHeight;
    labelDefs.forEach(d => {
      const want = d.scenes.includes(active) && !(MOBILE && (active === 'hero' || active === 'about')) ? 1 : 0;
      d.o = SNAP ? want : lerp(d.o, want, 0.08);
      if (d.o < 0.02) { if (d.el.style.opacity !== '0') d.el.style.opacity = 0; return; }
      tmp.copy(d.p()).project(camera);
      if (tmp.z > 1 || tmp.z < -1) { d.el.style.opacity = 0; return; }
      const x = (tmp.x * 0.5 + 0.5) * w, y = (-tmp.y * 0.5 + 0.5) * h;
      d.el.style.transform = `translate(${x}px,${y}px) translate(-50%,${(d.cls || '').includes('below') ? '0' : '-100%'})`;
      d.el.style.opacity = d.o.toFixed(2);
    });
  }

  addEventListener('resize', () => { camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); });
  requestAnimationFrame(frame);
  return { setActive(n) { if (n !== active) { active = n; since = 0; } }, get active() { return active; } };
}

/* =========================================================
   SCROLL → SCENE
   ========================================================= */
const scenes = $$('[data-scene]');
const navLinks = $$('#nav nav a');
let currentScene = 'hero';
function onScroll() {
  const mid = innerHeight * 0.5;
  let best = scenes[0];
  for (const s of scenes) { const r = s.getBoundingClientRect(); if (r.top <= mid && r.bottom > mid) { best = s; break; } }
  const name = best.dataset.scene;
  if (name !== currentScene) { currentScene = name; world && world.setActive(name); guideSay(name); }
  const max = document.documentElement.scrollHeight - innerHeight;
  $('#progress i').style.width = (scrollY / max * 100) + '%';
  const sec = best.closest('section[id]') || best; const id = best.id || (best.closest('#voyage') ? 'voyage' : '');
  navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + (id || sec.id)));
}
addEventListener('scroll', onScroll, { passive: true });

/* reveal + counters */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; e.target.classList.add('in');
  $$('[data-count]', e.target).forEach(b => { const to = +b.dataset.count; let v = 0; const t0 = performance.now(); (function step(now) { v = Math.round(to * Math.min(1, (now - t0) / 1200)); b.textContent = v; if (v < to) requestAnimationFrame(step); })(t0); });
  io.unobserve(e.target);
}), { threshold: 0.18 });
$$('.reveal').forEach(el => io.observe(el));
$$('.pl-stages li').forEach((li, i) => li.style.setProperty('--i', i));

/* 3D tilt cards */
if (!REDUCED && matchMedia('(hover:hover)').matches) $$('.tilt').forEach(c => {
  c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; c.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateZ(6px)`; });
  c.addEventListener('pointerleave', () => { c.style.transform = ''; });
});

/* copy buttons */
function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('on'), 2200); }
$$('[data-copy]').forEach(b => b.addEventListener('click', async () => { try { await navigator.clipboard.writeText(b.dataset.copy); toast(T('Copié : ', 'Copied: ') + b.dataset.copy); } catch (e) { toast(b.dataset.copy); } }));

/* =========================================================
   GUIDE JIWU — personnage 3D
   ========================================================= */
const linesFR = {
  hero: "Nanga def ! Je suis Jiwu, votre guide. Faites défiler : on part de l'Afrique pour atterrir à Dakar.",
  about: "Toussaint conçoit des solutions complètes : du besoin métier jusqu'au déploiement sécurisé.",
  africa: "Voici l'Afrique en relief. Regardez à l'extrême ouest : un pays s'élève plus haut que les autres…",
  senegal: "Dalal ak jàmm ! Bienvenue au Sénégal, le pays de la Teranga.",
  emblems: "Le lion et le baobab : les emblèmes des armoiries du Sénégal. Le baobab bouge avec le vent, approchez-vous.",
  journey: "Kasumay ! Tout commence à Bignona, en Casamance. Suivez la trajectoire jusqu'à Dakar.",
  uadb: "Jàng — apprendre. L'UADB, à Bambey : la Licence D2A et le Master SI y ont fusionné comme deux branches Git.",
  field: "De la recherche au champ : suivez les graines, du vert de la recherche (G0) à l'or de la semence certifiée (R2).",
  dakar: "Dakar, presqu'île du Cap-Vert. La Pointe des Almadies est le point le plus à l'ouest de l'Afrique.",
  project: "Sen Jiwu veut dire « Votre Semence » en wolof. Chaque lot est suivi de G0 à R2.",
  projects: "Une pipeline Jenkins où la sécurité intervient à chaque étape : c'est le shift left.",
  stack: "Les badges « Sen Jiwu » signalent les technologies utilisées de bout en bout sur le projet.",
  terminal: "Essayez la commande help. Petit indice : sudo hire toussaint 😉",
  parcours: "Un parcours versionné comme du code : chaque étape est un commit.",
  vision: "Ëllëg — demain. Des lignes partent de Dakar vers le reste du monde.",
  contact: "Jërëjëf pour la visite ! Les boutons « Copier » sont là pour vous."
};
const linesEN = {
  hero: "Nanga def! I'm Jiwu, your guide. Scroll down: we start from Africa and land in Dakar.",
  about: "Toussaint builds complete solutions: from the business need all the way to secure deployment.",
  africa: "Here is Africa in relief. Look far to the west: one country rises higher than the rest…",
  senegal: "Dalal ak jàmm! Welcome to Senegal, the land of Teranga — hospitality.",
  emblems: "The lion and the baobab: the emblems on Senegal's coat of arms. Watch the baobab sway in the wind.",
  journey: "Kasumay! It all starts in Bignona, in Casamance. Follow the path all the way to Dakar.",
  uadb: "Jàng — learning. UADB in Bambey: the D2A Bachelor's and the IS Master's merged here like two Git branches.",
  field: "From research to the field: follow the seeds, from research green (G0) to certified-seed gold (R2).",
  dakar: "Dakar, on the Cap-Vert peninsula. Pointe des Almadies is the westernmost point of mainland Africa.",
  project: "Sen Jiwu means “Your Seed” in Wolof. Every seed lot is traced from G0 to R2.",
  projects: "A Jenkins pipeline where security steps in at every stage: that's shift left.",
  stack: "The “Sen Jiwu” badges flag the technologies used end to end on that project.",
  terminal: "Try the help command. Little hint: sudo hire toussaint 😉",
  parcours: "A career versioned like code: every milestone is a commit.",
  vision: "Ëllëg — tomorrow. Lines leave Dakar for the rest of the world.",
  contact: "Jërëjëf for visiting! The “Copy” buttons are there for you."
};
let guideMuted = false, typing = null;
function guideSay(name) {
  guideSay.cur = name; const t = (I18N.lang === 'en' ? linesEN : linesFR)[name]; if (!t) return; const p = $('#bubbleText'); const b = $('#bubble');
  if (guideMuted) return;
  if (COMPACT() && name !== 'hero') { b.classList.add('hide'); guide && guide.wave(); return; }
  b.classList.remove('hide'); clearInterval(typing); p.textContent = ''; let i = 0;
  clearTimeout(guideSay._h); typing = setInterval(() => { p.textContent = t.slice(0, ++i); if (i >= t.length) { clearInterval(typing); guideSay._h = setTimeout(() => b.classList.add('hide'), COMPACT() ? 6000 : name === 'hero' ? 14000 : 7000); } }, REDUCED ? 1 : 18);
  guide && guide.wave();
}
$('#muteGuide').addEventListener('click', () => { guideMuted = true; $('#bubble').classList.add('hide'); });
$('#guideCanvas').addEventListener('click', () => { guideMuted = false; $('#chat').hidden ? openChat() : null; });
$('#guideCanvas').addEventListener('pointerenter', () => { if (!guideMuted) { $('#bubble').classList.remove('hide'); clearTimeout(guideSay._h); } });
$('#openChat').addEventListener('click', openChat);

let guide = null;
if (hasGL) { try { guide = buildGuide(); } catch (e) { console.error('guide', e); } }
function buildGuide() {
  const cv = $('#guideCanvas');
  const r = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true });
  r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.setSize(cv.clientWidth, cv.clientHeight, false);
  r.outputEncoding = THREE.sRGBEncoding; r.toneMapping = THREE.ACESFilmicToneMapping;
  const sc = new THREE.Scene(); const cam = new THREE.PerspectiveCamera(30, cv.clientWidth / cv.clientHeight, 0.1, 50); cam.position.set(0, 0.35, 6.2);
  sc.add(new THREE.HemisphereLight(0xbcd0ff, 0x221a10, 0.9));
  const key = new THREE.DirectionalLight(0xffe2b8, 1.6); key.position.set(2, 3, 4); sc.add(key);
  const rimL = new THREE.PointLight(0x5CE1E6, 2.2, 8); rimL.position.set(-2.2, 1.2, -1.5); sc.add(rimL);
  const rimR = new THREE.PointLight(0xFFC83D, 1.6, 8); rimR.position.set(2.2, -0.5, -1); sc.add(rimR);

  const shell = new THREE.MeshStandardMaterial({ color: 0xf2ede4, roughness: 0.28, metalness: 0.1 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x0b0e1c, roughness: 0.15, metalness: 0.6 });
  const glowC = new THREE.MeshBasicMaterial({ color: 0x5CE1E6 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xFFC83D, emissive: 0xFFB020, emissiveIntensity: 0.6, roughness: 0.3, metalness: 0.5 });
  const green = new THREE.MeshStandardMaterial({ color: 0x00D68F, emissive: 0x00A86B, emissiveIntensity: 0.5, roughness: 0.4 });

  const bot = new THREE.Group(); sc.add(bot);
  // body (lathe)
  const bodyG = new THREE.LatheGeometry([[0, -0.75], [0.42, -0.7], [0.58, -0.45], [0.62, -0.1], [0.55, 0.2], [0.38, 0.38], [0, 0.42]].map(([x, y]) => new THREE.Vector2(x, y)), 48);
  const body = new THREE.Mesh(bodyG, shell); bot.add(body);
  // chest screen with Senegal star
  const chest = new THREE.Mesh(new THREE.CircleGeometry(0.2, 32), dark); chest.position.set(0, -0.12, 0.6); chest.rotation.x = -0.12; bot.add(chest);
  const starShape = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? 0.045 : 0.11; i ? starShape.lineTo(Math.cos(a) * rr, -Math.sin(a) * rr) : starShape.moveTo(Math.cos(a) * rr, -Math.sin(a) * rr); }
  const star = new THREE.Mesh(new THREE.ShapeGeometry(starShape), new THREE.MeshBasicMaterial({ color: 0x00D68F })); star.position.set(0, -0.12, 0.612); star.rotation.x = -0.12; bot.add(star);
  // scarf — woven pattern
  const scarfTex = (() => { const c = document.createElement('canvas'); c.width = 256; c.height = 32; const x = c.getContext('2d'); const cols = ['#00853F', '#FDEF42', '#E31B23', '#1b1208']; for (let i = 0; i < 16; i++) { x.fillStyle = cols[i % 4]; x.fillRect(i * 16, 0, 16, 32); x.fillStyle = 'rgba(0,0,0,.35)'; x.beginPath(); x.moveTo(i * 16, 32); x.lineTo(i * 16 + 8, 16); x.lineTo(i * 16 + 16, 32); x.fill(); } const t = new THREE.CanvasTexture(c); t.wrapS = THREE.RepeatWrapping; t.repeat.set(2, 1); t.encoding = THREE.sRGBEncoding; return t; })();
  const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.075, 16, 64), new THREE.MeshStandardMaterial({ map: scarfTex, roughness: 0.9 })); scarf.rotation.x = Math.PI / 2; scarf.position.y = 0.36; bot.add(scarf);
  // head
  const head = new THREE.Group(); head.position.y = 0.92; bot.add(head);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.56, 48, 48), shell); skull.scale.set(1.05, 0.88, 0.95); head.add(skull);
  const visor = new THREE.Mesh(new THREE.SphereGeometry(0.5, 48, 32, Math.PI * 0.08, Math.PI * 0.84, Math.PI * 0.3, Math.PI * 0.36), dark); visor.scale.set(1.06, 0.92, 1.0); visor.position.z = 0.04; visor.rotation.y = 0; head.add(visor);
  const eyes = new THREE.Group(); head.add(eyes);
  const eyeG = new THREE.SphereGeometry(0.065, 16, 16);
  const eL = new THREE.Mesh(eyeG, glowC), eR = new THREE.Mesh(eyeG, glowC); eL.position.set(-0.17, 0.04, 0.555); eR.position.set(0.17, 0.04, 0.555); eL.scale.y = eR.scale.y = 1.4; eyes.add(eL, eR);
  const mouth = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.012, 8, 24, Math.PI), glowC); mouth.position.set(0, -0.11, 0.54); mouth.rotation.z = Math.PI; head.add(mouth);
  const earL = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.08, 32), green); earL.rotation.z = Math.PI / 2; earL.position.set(-0.58, 0, 0); head.add(earL);
  const earR = earL.clone(); earR.position.x = 0.58; head.add(earR);
  const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.3, 8), dark); ant.position.set(0, 0.6, 0); head.add(ant);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 16), gold); bulb.position.set(0, 0.77, 0); head.add(bulb);
  // arms
  const mkArm = s => { const g = new THREE.Group(); g.position.set(0.66 * s, -0.05, 0); const hand = new THREE.Mesh(new THREE.SphereGeometry(0.15, 24, 24), shell); hand.position.y = -0.25; g.add(hand); const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.025, 8, 24), gold); cuff.rotation.x = Math.PI / 2; cuff.position.y = -0.14; g.add(cuff); bot.add(g); return g; };
  const armL = mkArm(-1), armR = mkArm(1);
  // hover ring
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.03, 12, 64), gold); ring.rotation.x = Math.PI / 2; ring.position.y = -0.95; sc.add(ring);
  const ring2 = new THREE.Mesh(new THREE.RingGeometry(0.2, 0.5, 48), new THREE.MeshBasicMaterial({ color: 0xFFC83D, transparent: true, opacity: 0.25, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })); ring2.rotation.x = -Math.PI / 2; ring2.position.y = -1.0; sc.add(ring2);

  let wave = 0, blink = 0, mx = 0, my = 0; const clk = new THREE.Clock(); let t = 0;
  addEventListener('pointermove', e => { const r0 = cv.getBoundingClientRect(); mx = clamp((e.clientX - (r0.left + r0.width / 2)) / innerWidth * 2, -1, 1); my = clamp((e.clientY - (r0.top + r0.height / 3)) / innerHeight * 2, -1, 1); }, { passive: true });
  function loop() {
    const dt = Math.min(clk.getDelta(), 0.05); t += dt;
    bot.position.y = Math.sin(t * 1.8) * 0.08; bot.rotation.y = Math.sin(t * 0.5) * 0.15;
    head.rotation.y = lerp(head.rotation.y, mx * 0.7, 0.08); head.rotation.x = lerp(head.rotation.x, my * 0.35, 0.08);
    ring.scale.setScalar(1 + Math.sin(t * 3) * 0.05); ring2.material.opacity = 0.18 + Math.sin(t * 3) * 0.08;
    blink -= dt; if (blink < 0) { blink = 2.5 + Math.random() * 3; }
    const bl = blink < 0.12 ? 0.15 : 1.4; eL.scale.y = eR.scale.y = bl;
    if (wave > 0) { wave -= dt; armR.rotation.z = lerp(armR.rotation.z, 2.4 + Math.sin(t * 14) * 0.35, 0.25); } else armR.rotation.z = lerp(armR.rotation.z, Math.sin(t * 1.8) * 0.08, 0.1);
    armL.rotation.z = Math.sin(t * 1.8 + 1) * 0.08;
    bulb.material.emissiveIntensity = 0.5 + 0.5 * Math.sin(t * 4);
    r.render(sc, cam); requestAnimationFrame(loop);
  }
  loop();
  return { wave() { wave = 1.6; } };
}

/* =========================================================
   CHAT — Jiwu (IA si disponible, sinon base de connaissances locale)
   ========================================================= */
let sampleFn = null, ttsFn = null, aiOff = false, chatBusy = false;
const chatTurns = [];
function updateMode() { $('#chatMode').textContent = sampleFn && !aiOff ? T('assistant IA · répond à partir du profil vérifié', 'AI assistant · answers from the verified profile') : T('assistant du portfolio · connaît tout le parcours de Toussaint', 'portfolio assistant · knows Toussaint’s whole story'); }
(async () => {
  try { if (window.claude && claude.use) { const [s, t] = await Promise.all([claude.use('sample'), claude.use('tts')]); sampleFn = s; ttsFn = t; } } catch (e) { /* page hors viewer Claude */ }
  updateMode();
})();
updateMode();
const chipsFR = ['Qui est Toussaint ?', 'Pourquoi le recruter ?', 'Sen Jiwu', 'Architecture', 'Compétences', 'Diplômes', 'DevSecOps', 'Vision', 'Contact'];
const chipsEN = ['Who is Toussaint?', 'Why hire him?', 'Sen Jiwu', 'Architecture', 'Skills', 'Degrees', 'DevSecOps', 'Vision', 'Contact'];
function addMsg(t, who) {
  const d = document.createElement('div'); d.className = 'msg ' + who;
  const sp = document.createElement('span'); sp.textContent = t; d.appendChild(sp);
  $('#chatBody').appendChild(d); $('#chatBody').scrollTop = 1e6; return sp;
}
function addSpeak(sp, text, lang) {
  if (!ttsFn) return;
  const b = document.createElement('button'); b.type = 'button'; b.className = 'speak'; b.textContent = T('🔊 Écouter', '🔊 Listen');
  b.onclick = async () => { try { await ttsFn.speak(text.replace(/•/g, '').slice(0, 1900), lang ? { language: lang } : undefined); } catch (e) { if (e && e.code === 'not_granted') { ttsFn = null; $$('.speak').forEach(x => x.remove()); } } };
  sp.parentNode.appendChild(b);
}
function openChat() {
  $('#chat').hidden = false; $('#bubble').classList.add('hide');
  if (!$('#chatBody').children.length) addMsg(T("Nanga def ! Je suis Jiwu. Je connais le parcours de Toussaint : son profil, Sen Jiwu, ses compétences, ses diplômes, ses projets et ses coordonnées. Posez-moi votre question, ou choisissez un sujet.", "Nanga def! I'm Jiwu. I know Toussaint's story: his profile, Sen Jiwu, his skills, degrees, projects and contact details. Ask me anything, or pick a topic."), 'bot');
  $('#chatInput').focus();
}
$('#closeChat').addEventListener('click', () => { $('#chat').hidden = true; });
function localReply(q, sp) {
  const text = JIWU.answerLocal(q, I18N.lang); sp.textContent = ''; chatBusy = false;
  let i = 0; const step = Math.max(2, Math.round(text.length / 60));
  const iv = setInterval(() => { i += step; sp.textContent = text.slice(0, i); $('#chatBody').scrollTop = 1e6; if (i >= text.length) { clearInterval(iv); sp.textContent = text; addSpeak(sp, text, 'fr'); } }, REDUCED ? 1 : 16);
  chatTurns.push({ role: 'assistant', content: text });
}
async function answer(q) {
  if (chatBusy) return; chatBusy = true;
  addMsg(q, 'me'); guide && guide.wave();
  chatTurns.push({ role: 'user', content: q });
  const sp = addMsg('…', 'bot'); sp.parentNode.classList.add('typing');
  if (sampleFn && !aiOff) {
    sp.textContent = T('Jiwu réfléchit…', 'Jiwu is thinking…');
    let turns = chatTurns.slice(-9); while (turns.length && turns[0].role !== 'user') turns.shift();
    try {
      const { text } = await sampleFn([{ role: 'user', content: JIWU.RULES + (I18N.lang === 'en' ? '\n\nLe visiteur a choisi l’anglais : réponds en anglais (tu peux garder un mot de wolof traduit).' : '') }, ...turns], {
        modelTier: 'quick', cache: false,
        onText: ({ text }) => { sp.textContent = text; $('#chatBody').scrollTop = 1e6; }
      });
      sp.textContent = text; chatTurns.push({ role: 'assistant', content: text }); addSpeak(sp, text);
      sp.parentNode.classList.remove('typing'); chatBusy = false; return;
    } catch (e) {
      const code = e && e.code;
      if (['not_granted', 'sampling_disabled', 'not_declared', 'capability_disabled', 'capability_removed'].includes(code)) { aiOff = true; updateMode(); }
      chatTurns.pop(); chatTurns.push({ role: 'user', content: q });
    }
  }
  sp.parentNode.classList.remove('typing');
  localReply(q, sp);
}
function paintChips() { const box = $('#chatChips'); box.innerHTML = ''; (I18N.lang === 'en' ? chipsEN : chipsFR).forEach(c => { const b = document.createElement('button'); b.textContent = c; b.type = 'button'; b.onclick = () => answer(c); box.appendChild(b); }); }
paintChips();
$('#chatForm').addEventListener('submit', e => { e.preventDefault(); const v = $('#chatInput').value.trim(); if (v && !chatBusy) { answer(v); $('#chatInput').value = ''; } });

/* =========================================================
   TERMINAL
   ========================================================= */
const tb = $('#termBody'), ti = $('#termInput');
const out = h => { tb.insertAdjacentHTML('beforeend', h + '\n'); tb.scrollTop = 1e6; };
const CMDS = {
  help: () => out(T(`<span class="y">Commandes disponibles</span>
  <span class="c">whoami</span>          qui suis-je
  <span class="c">ls projets</span>      liste des projets
  <span class="c">cat sen-jiwu</span>    le projet phare
  <span class="c">stack</span>           technologies
  <span class="c">pipeline</span>        lancer la pipeline DevSecOps
  <span class="c">diplomes</span>        formation
  <span class="c">contact</span>         me joindre
  <span class="c">github</span>          mon code
  <span class="c">lang en</span>         passer en anglais
  <span class="c">nanga-def</span>       en wolof
  <span class="c">clear</span>           effacer`, `<span class="y">Available commands</span>
  <span class="c">whoami</span>          who am I
  <span class="c">ls projects</span>     list projects
  <span class="c">cat sen-jiwu</span>    flagship project
  <span class="c">stack</span>           technologies
  <span class="c">pipeline</span>        run the DevSecOps pipeline
  <span class="c">degrees</span>         education
  <span class="c">contact</span>         reach me
  <span class="c">github</span>          my code
  <span class="c">lang fr</span>         switch to French
  <span class="c">nanga-def</span>       in Wolof
  <span class="c">clear</span>           clear screen`)),
  whoami: () => out(T('Toussaint GOMIS — Ingénieur en Systèmes d\'Information\nDéveloppeur full-stack (web & mobile) · DevSecOps · Data Analyst', 'Toussaint GOMIS — Information Systems Engineer\nFull-stack developer (web & mobile) · DevSecOps · Data Analyst') + '\n<span class="m">Bignona → Bambey → Dakar</span>'),
  'ls projets': () => out(T('<span class="h">sen-jiwu/</span>  <span class="h">pipeline-devsecops/</span>  <span class="h">prix-voiture-ia/</span>\n<span class="h">arrosage-iot/</span>  <span class="h">odoo-sante/</span>  <span class="h">tp-virtuels-3d/</span>  <span class="h">infra-cloud-voip/</span>', '<span class="h">sen-jiwu/</span>  <span class="h">devsecops-pipeline/</span>  <span class="h">car-price-ai/</span>\n<span class="h">smart-irrigation-iot/</span>  <span class="h">odoo-health/</span>  <span class="h">virtual-labs-3d/</span>  <span class="h">cloud-infra-voip/</span>')),
  'cat sen-jiwu': () => out(T('<span class="y"># Sen Jiwu — « Votre Semence »</span>\nGestion et traçabilité des semences · ISRA/CNRA de Bambey\n- React 18 + TypeScript · Spring Boot 3.3 / Java 21\n- PostgreSQL 16 · Kafka · Keycloak (OIDC/PKCE)\n- 4 microservices DDD · 11 conteneurs Docker\n- filiation G0 → G1 → G2 → G3 → G4 → R1 → R2', '<span class="y"># Sen Jiwu — “Your Seed”</span>\nSeed management and traceability · ISRA/CNRA Bambey\n- React 18 + TypeScript · Spring Boot 3.3 / Java 21\n- PostgreSQL 16 · Kafka · Keycloak (OIDC/PKCE)\n- 4 DDD microservices · 11 Docker containers\n- lineage G0 → G1 → G2 → G3 → G4 → R1 → R2')),
  stack: () => out('frontend  <span class="c">React · TypeScript · Angular · Flutter</span>\nbackend   <span class="c">Java 21 · Spring Boot · Laravel</span>\ndata      <span class="c">PostgreSQL · Oracle · MySQL · MongoDB · Power BI</span>\nia        <span class="c">ML · Deep Learning · NLP</span>\ndevsecops <span class="c">Docker · Kafka · Keycloak · Jenkins · Kubernetes</span>'),
  diplomes: () => out(T('2024–2026  Master Systèmes d\'Information · UADB\n2026       DevOps & DevSecOps · DevNest Academy (12 sem.)\n2021–2024  Licence D2A · UADB · mention Assez-Bien\n2020       Bac série S · Guédiawaye', '2024–2026  Master\'s in Information Systems · UADB\n2026       DevOps & DevSecOps · DevNest Academy (12 wks)\n2021–2024  Bachelor\'s D2A · UADB · “Assez-Bien” distinction\n2020       Science baccalaureate · Guédiawaye')),
  contact: () => out('email  <span class="y">toussaint.gomis@uadb.edu.sn</span>\ntél.   <span class="y">+221 77 758 28 71</span>  ·  <span class="y">+221 76 184 89 48</span>\ngithub <a class="h" href="https://github.com/toussaint432">github.com/toussaint432</a>\nlinked <a class="h" href="https://www.linkedin.com/in/toussaint-gomis-068097318">in/toussaint-gomis</a>\n' + T('lieu   Dakar, Sénégal', 'place  Dakar, Senegal')),
  github: () => out('<a class="h" href="https://github.com/toussaint432">github.com/toussaint432</a> <span class="m">' + T('— ouvrez le lien pour voir le code', '— open the link to see the code') + '</span>'),
  'nanga-def': () => out('<span class="y">Maa ngi fi rekk !</span> <span class="m">' + T('(Je vais bien !)', '(I\'m doing well!)') + '</span> Dalal ak jàmm ci sama portfolio.'),
  kasumay: () => out('<span class="c">Kasumay !</span> <span class="m">' + T('— salutation diola, de Casamance.', '— a Jola greeting from Casamance.') + '</span>'),
  clear: () => { tb.innerHTML = ''; },
  pipeline: () => { const st = ['checkout', 'gitleaks', 'build & tests', 'sonarqube', 'trivy', 'docker build', 'vault', 'owasp zap']; let i = 0; out('<span class="m">$ jenkins run gestion-employe</span>'); const iv = setInterval(() => { out(`[<span class="c">✓</span>] stage ${String(i + 1).padStart(2, '0')}  ${st[i]}`); if (++i >= st.length) { clearInterval(iv); out('<span class="c">PIPELINE SUCCESS</span> — ' + T('aucune vulnérabilité bloquante.', 'no blocking vulnerability.')); } }, 280); },
  linkedin: () => out('<a class="h" href="https://www.linkedin.com/in/toussaint-gomis-068097318">linkedin.com/in/toussaint-gomis</a>'),
  'sudo hire toussaint': () => { out(T('[sudo] mot de passe pour recruteur : ********\n<span class="c">✓ Autorisation accordée.</span>\n→ Prochaine étape : toussaint.gomis@uadb.edu.sn', '[sudo] password for recruiter: ********\n<span class="c">✓ Access granted.</span>\n→ Next step: toussaint.gomis@uadb.edu.sn')); toast(T('Excellent choix 😉', 'Excellent choice 😉')); },
  sudo: () => out('<span class="r">usage :</span> sudo hire toussaint'),
  ls: () => CMDS['ls projets'](),
  'ls projects': () => CMDS['ls projets'](), degrees: () => CMDS.diplomes(),
  'lang en': () => { I18N.set('en'); out('<span class="c">✓</span> Language: English'); }, 'lang fr': () => { I18N.set('fr'); out('<span class="c">✓</span> Langue : français'); },
};
function run(c) { out(`<span class="c">toussaint@dakar:~$</span> ${c.replace(/</g, '&lt;')}`); const k = c.trim().toLowerCase().replace(/\s+/g, ' '); if (!k) return; (CMDS[k] || (() => out(`<span class="r">${T('commande introuvable :', 'command not found:')}</span> ${k.replace(/</g, '&lt;')} — ${T('tapez', 'type')} <span class="y">help</span>`)))(); }
out(T('<span class="y">Dalal ak jàmm !</span> Bienvenue sur le terminal de Toussaint.\nTapez <span class="c">help</span> pour commencer.\n', '<span class="y">Dalal ak jàmm!</span> Welcome to Toussaint\'s terminal.\nType <span class="c">help</span> to get started.\n'));
$('#termForm').addEventListener('submit', e => { e.preventDefault(); run(ti.value); ti.value = ''; });
$('#term').addEventListener('click', () => ti.focus({ preventScroll: true }));

I18N.onChange(() => {
  updateMode(); paintChips(); startTypewriter();
  if (guideSay.cur && !$('#bubble').classList.contains('hide')) guideSay(guideSay.cur);
});

/* go */
bootStep();
onScroll();
})();
