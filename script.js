// Edit this list to change the projects. Order = order on the page.
const PROJECTS = [
  { id: 'opdpass', name: 'Opdpass', short: 'Opdpass', kind: 'Healthcare App · Mediso Healthtech LLP', group: 'Software', year: 'In development', color: '#14b8a6',
    desc: 'Token queue application for clinic out-patients: patients get a token and follow their turn live instead of waiting in line.',
    points: ['Find a clinic and book a token', 'Live queue updates over WebSockets', 'Separate consoles for doctors and front-desk staff', 'One Flutter codebase for web, Android and iOS'],
    tags: ['Flutter', 'Django', 'PostgreSQL', 'Redis', 'WebSockets'] },
  { id: 'pomo', name: 'POMO E-commerce Application', short: 'POMO', kind: 'E-commerce Platform', group: 'Software', year: '', color: '#ff7a3d',
    desc: 'Multi-vendor e-commerce platform with a web storefront, a mobile app and a shared backend API.',
    points: ['Managed the whole application, frontend and backend', 'Vendor stores, categories, cart and wishlist', 'Orders, delivery, wallet and online payments', 'Vendor subscription plans and admin panel', 'Real-time chat and push notifications'],
    tags: ['React', 'React Native', 'Node.js', 'MongoDB', 'Socket.io'] },
  { id: 'home', name: 'Home Price Prediction', short: 'Home Price', kind: 'Machine Learning', group: 'ML', year: '2026', color: '#5b7cff',
    desc: 'Regression model that predicts residential property prices from location, area, rooms and amenities.',
    points: ['End-to-end EDA and feature engineering', 'Evaluated with RMSE and R² score', 'Price trends and correlations visualized for real estate stakeholders'],
    tags: ['Python', 'Scikit-learn', 'Pandas', 'Matplotlib', 'Seaborn'] },
  { id: 'credit', name: 'Credit Card Financial Report', short: 'Credit Card BI', kind: 'Power BI Dashboard', group: 'Analytics', year: '2025', color: '#9b6bff',
    desc: 'Interactive dashboard tracking credit card revenue, transaction amount and interest earned.',
    points: ['Revenue by card category, education and job type', 'Breakdown by expenditure type and chip usage', 'Quarterly view of performance'],
    tags: ['Power BI'] },
  { id: 'mental', name: 'Mental Health Analysis', short: 'Mental Health', kind: 'Data Analytics', group: 'Analytics', year: '2026', color: '#1fbfa5',
    desc: 'Survey analysis of the factors influencing mental well-being among working professionals.',
    points: ['Data cleaning and statistical analysis', 'Sentiment classification of responses', 'Power BI dashboards for awareness and support decisions'],
    tags: ['Python', 'Power BI', 'Sentiment analysis'] },
  { id: 'gold', name: 'Gold Price Analysis & Forecasting', short: 'Gold Forecast', kind: 'Time Series', group: 'ML', year: '2025', color: '#e6a91f',
    desc: 'Analysis of historical gold prices with models that forecast future price trends.',
    points: ['Explored historical price movements', 'Built forecasting models in Python', 'Visualized trends and patterns'],
    tags: ['Python', 'Forecasting', 'Matplotlib', 'Seaborn'] },
  { id: 'loan', name: 'Loan Prediction', short: 'Loan ML', kind: 'Machine Learning', group: 'ML', year: '2025', color: '#f26d5b',
    desc: 'Model that predicts loan approval and repayment likelihood from borrower characteristics and credit data.',
    points: ['Borrower and credit features', 'Approval and repayment prediction'],
    tags: ['Python', 'Machine Learning'] },
  { id: 'cyber', name: 'CyberSentinel', short: 'CyberSentinel', kind: 'Security Dashboard', group: 'Software', year: '', color: '#22b8e6',
    desc: 'A React-based cybersecurity dashboard demonstrating practical security application development.',
    points: ['Phishing detector using the Google Gemini API', 'Live traffic simulation built with Recharts', 'Client-side SHA-256 file integrity checker', 'AES-256 encrypted password vault'],
    tags: ['React', 'Gemini API', 'Recharts', 'AES-256'] },
  { id: 'jarvis', name: 'Jarvis-Style Voice Assistant', short: 'Jarvis', kind: 'AI Assistant', group: 'Software', year: '2024', color: '#3d9bff',
    desc: 'Voice assistant that handles natural language commands and retrieves real-time data through APIs.',
    points: ['Voice command processing', 'API integration for live information', 'Task automation'],
    tags: ['Python', 'APIs'] }
];

const $ = s => document.querySelector(s);
const el = (tag, text, parent) => { const n = document.createElement(tag); if (text) n.textContent = text; parent?.append(n); return n; };
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- page basics ---------- */
$('#year').textContent = new Date().getFullYear();
const nav = $('nav'), menu = $('#menu');
menu.onclick = () => menu.setAttribute('aria-expanded', nav.classList.toggle('open'));
nav.onclick = () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded', false); };

if (!calm && matchMedia('(hover:hover)').matches) {
  document.querySelectorAll('.tilt').forEach(card => {
    card.onpointermove = e => {
      const r = card.getBoundingClientRect();
      card.style.transform = `perspective(800px) rotateY(${((e.clientX - r.left) / r.width - .5) * 10}deg) rotateX(${-((e.clientY - r.top) / r.height - .5) * 10}deg)`;
    };
    card.onpointerleave = () => card.style.transform = '';
  });
}

/* ---------- skills globe (reads the lists in index.html) ---------- */
{
  const sphere = $('#sphere');
  const tags = [];
  document.querySelectorAll('#skill-lists ul').forEach(list => {
    const { group, color } = list.dataset;
    const key = el('span', '', $('.legend'));
    el('i', '', key).style.background = color;
    key.append(group);
    list.querySelectorAll('li').forEach(li => tags.push([li.textContent, color]));
  });
  const points = tags.map(([name, color], i) => {       // spread evenly over a ball
    const y = 1 - (i + .5) / tags.length * 2, r = Math.sqrt(1 - y * y), t = i * 2.39996;
    const node = el('span', name, sphere);
    node.style.color = color;
    return { node, x: Math.cos(t) * r, y, z: Math.sin(t) * r };
  });
  const idle = calm ? 0 : .004;
  let ry = 0, rx = -.25, speed = idle, held = null, seen = true;
  sphere.onpointerdown = e => { held = [e.clientX, e.clientY]; sphere.setPointerCapture(e.pointerId); };
  sphere.onpointermove = e => {
    if (!held) return;
    speed = (e.clientX - held[0]) * .005;
    ry += speed;
    rx -= (e.clientY - held[1]) * .004;
    held = [e.clientX, e.clientY];
  };
  sphere.onpointerup = sphere.onpointercancel = () => held = null;
  new IntersectionObserver(([e]) => seen = e.isIntersecting).observe(sphere);
  const spin = () => {
    requestAnimationFrame(spin);
    if (!seen) return;
    if (!held) { ry += speed; speed += (idle - speed) * .02; }
    const R = Math.min(215, sphere.clientWidth * (sphere.clientWidth < 500 ? .29 : .34));   // keep tags inside on phones
    for (const p of points) {
      const x = p.x * Math.cos(ry) + p.z * Math.sin(ry), z = p.z * Math.cos(ry) - p.x * Math.sin(ry);
      const y = p.y * Math.cos(rx) - z * Math.sin(rx), depth = p.y * Math.sin(rx) + z * Math.cos(rx);
      p.node.style.transform = `translate(-50%,-50%) translate(${x * R * 1.25}px,${y * Math.max(R, 195)}px) scale(${.7 + (depth + 1) * .22})`;
      p.node.style.opacity = .25 + (depth + 1) * .375;
      p.node.style.zIndex = Math.round((depth + 1) * 100);
    }
  };
  spin();
}

/* ---------- experience ring ---------- */
{
  const ring = $('#ring'), wrap = $('.ring-wrap'), cards = [...ring.children], n = cards.length;
  let at = 0, start = null;
  const turn = (d = 0) => {
    at += d;
    const R = ring.offsetWidth / 2 / Math.tan(Math.PI / n) + 40, angle = 360 / n;
    const front = ((at % n) + n) % n;
    ring.style.transform = `translateZ(${-R}px) rotateY(${-at * angle}deg)`;
    cards.forEach((card, i) => {
      const gap = Math.min(Math.abs(i - front), n - Math.abs(i - front));
      card.style.transform = `rotateY(${i * angle}deg) translateZ(${R}px)`;
      card.style.opacity = gap === 0 ? 1 : gap === 1 ? .55 : .15;
    });
    $('#ring-count').textContent = `${front + 1} / ${n}`;
  };
  document.querySelectorAll('[data-turn]').forEach(b => b.onclick = () => turn(+b.dataset.turn));
  wrap.onpointerdown = e => start = e.clientX;
  addEventListener('pointerup', e => {
    if (start === null) return;
    const moved = e.clientX - start;
    start = null;
    if (Math.abs(moved) > 40) return turn(moved < 0 ? 1 : -1);
    const r = wrap.getBoundingClientRect(), off = e.clientX - (r.left + r.width / 2);   // tap beside the front card
    if (wrap.contains(e.target) && Math.abs(off) > ring.offsetWidth / 2) turn(off > 0 ? 1 : -1);
  });
  addEventListener('pointercancel', () => start = null);
  wrap.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') turn(1);
    if (e.key === 'ArrowLeft') turn(-1);
  });
  addEventListener('resize', () => turn());
  turn();
}

/* ---------- projects ---------- */
let current = 0;
let group = 'All';
let onSelect = () => {};           // the 3D laptop hooks in here
const screens = PROJECTS.map(p => {
  const canvas = drawScreen(p);
  if (p.shot) {                    // real screenshot replaces the drawing
    const img = new Image();
    img.onload = () => { canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height); refresh(); };
    img.src = p.shot;
  }
  return canvas;
});

const thumbs = PROJECTS.map((p, i) => {
  const b = el('button', '', $('#rail'));
  b.style.setProperty('--c', p.color);
  const t = el('canvas', '', b);
  t.width = 400; t.height = 250;
  el('span', p.short, b);
  b.onclick = () => select(i);
  return b;
});
const paintThumbs = () => thumbs.forEach((b, i) => b.firstChild.getContext('2d').drawImage(screens[i], 0, 0, 400, 250));

const visible = () => PROJECTS.map((_, i) => i).filter(i => group === 'All' || PROJECTS[i].group === group);

function select(i) {
  current = i;
  const p = PROJECTS[i], list = visible(), detail = $('.detail');
  detail.style.setProperty('--c', p.color);
  $('#d-num').textContent = String(i + 1).padStart(2, '0');
  $('#d-kind').textContent = [p.kind, p.year].filter(Boolean).join(' · ');
  $('#d-name').textContent = p.name;
  $('#d-desc').textContent = p.desc;
  for (const [id, items] of [['#d-points', p.points], ['#d-tags', p.tags]]) {
    $(id).textContent = '';
    items.forEach(s => el('li', s, $(id)));
  }
  $('#count').textContent = `${list.indexOf(i) + 1} / ${list.length}`;
  thumbs.forEach((b, n) => b.setAttribute('aria-current', n === i));
  const rail = $('#rail'), b = thumbs[i];
  rail.scrollTo({ left: b.offsetLeft - (rail.clientWidth - b.offsetWidth) / 2, behavior: calm ? 'auto' : 'smooth' });
  detail.classList.remove('swap'); void detail.offsetWidth; detail.classList.add('swap');
  onSelect(i);
}
function step(d) { const list = visible(); select(list[(list.indexOf(current) + d + list.length) % list.length]); }
function refresh() { paintThumbs(); onSelect(current, true); }

['All', 'Software', 'Analytics', 'ML'].forEach(name => {
  const b = el('button', name, $('.filters'));
  b.setAttribute('aria-pressed', name === group);
  b.onclick = () => {
    group = name;
    document.querySelectorAll('.filters button').forEach(x => x.setAttribute('aria-pressed', x === b));
    thumbs.forEach((t, i) => t.hidden = !visible().includes(i));
    select(visible()[0]);
  };
});
$('#prev').onclick = () => step(-1);
$('#next').onclick = () => step(1);
$('#laptop').addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') step(1);
  if (e.key === 'ArrowLeft') step(-1);
});
paintThumbs();
select(0);
document.fonts.ready.then(() => { PROJECTS.forEach((p, i) => { if (!p.shot) screens[i].getContext('2d').drawImage(drawScreen(p), 0, 0); }); refresh(); });

/* ---------- 3D ---------- */
(async () => {
  let THREE, RoundedBoxGeometry, RoomEnvironment;
  try {
    THREE = await import('three');
    ({ RoundedBoxGeometry } = await import('three/addons/geometries/RoundedBoxGeometry.js'));
    ({ RoomEnvironment } = await import('three/addons/environments/RoomEnvironment.js'));
    const probe = document.createElement('canvas');
    if (!probe.getContext('webgl2')) throw new Error('WebGL unavailable');
  } catch (err) {
    console.warn('3D disabled:', err);
    const flat = el('canvas', '', $('#laptop'));
    flat.className = 'fallback'; flat.width = 1280; flat.height = 800;
    onSelect = i => flat.getContext('2d').drawImage(screens[i], 0, 0);
    onSelect(current);
    return;
  }

  // one renderer per host element; draws only while on screen
  function stage(host, fov, frame) {
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    host.prepend(renderer.domElement);
    const scene = new THREE.Scene();
    scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), .04).texture;
    const camera = new THREE.PerspectiveCamera(fov, 1, .1, 100);
    let seen = false, tick;
    new IntersectionObserver(([e]) => seen = e.isIntersecting).observe(host);
    const size = () => {
      const { clientWidth: w, clientHeight: h } = host;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      frame(camera);
    };
    new ResizeObserver(size).observe(host);
    size();
    renderer.setAnimationLoop(t => { if (seen && tick) { tick(t / 1000); renderer.render(scene, camera); } });
    return { scene, camera, renderer, loop: f => tick = f };
  }
  // distance needed so an object of this half-width / half-height fits
  const fit = (cam, halfW, halfH) => Math.max(halfH, halfW / cam.aspect) / Math.tan(cam.fov * Math.PI / 360);
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, metalness: .8, roughness: .35, ...o });
  const mesh = (geo, material, x, y, z, parent) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); parent.add(m); return m; };
  const soft = (color) => { // round glow / shadow sprite texture
    const c = document.createElement('canvas'); c.width = c.height = 256;
    const g = c.getContext('2d'), grad = g.createRadialGradient(128, 128, 10, 128, 128, 128);
    grad.addColorStop(0, color); grad.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grad; g.fillRect(0, 0, 256, 256);
    return new THREE.CanvasTexture(c);
  };
  const floor = (tex, w, d, y, parent) => {
    const m = mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }), 0, y, 0, parent);
    m.rotation.x = -Math.PI / 2;
    return m;
  };

  /* hero photo: breaks into particles while touched, rebuilds when released */
  if (!calm) {
    const host = $('#me'), hero = $('.hero'), img = host.querySelector('img');
    await img.decode().catch(() => {});
    const renderer = new THREE.WebGLRenderer({ alpha: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    host.append(renderer.domElement);
    const scene = new THREE.Scene(), camera = new THREE.OrthographicCamera();
    const map = new THREE.Texture(img); map.needsUpdate = true;
    const material = new THREE.ShaderMaterial({
      transparent: true, depthTest: false,
      uniforms: { map: { value: map }, area: { value: new THREE.Vector2() }, fade: { value: new THREE.Vector2() }, p: { value: 0 }, time: { value: 0 }, size: { value: 1 }, touch: { value: new THREE.Vector2() } },
      vertexShader: `
        attribute vec2 tuv; attribute vec3 seed;
        uniform float p, time, size; uniform vec2 touch, area, fade;
        varying vec2 vUv; varying float vFade, vEdge;
        void main() {
          vUv = tuv;
          vEdge = clamp(position.x / (area.x * fade.x), 0., 1.) * clamp(position.y / (area.y * fade.y), 0., 1.);  // same soft edges as the <img>
          vec2 away = position.xy - touch;
          float near = 1. / (1. + length(away) / 220.);
          float angle = seed.x * 6.2832;
          vec2 burst = vec2(cos(angle), sin(angle)) * (15. + seed.y * 90.)
                     + normalize(away + .001) * near * 130.;
          vec2 drift = vec2(sin(time * .9 + seed.x * 40.), cos(time * .7 + seed.y * 40.)) * 7.;
          float k = clamp(p * 1.5 - seed.z * .2 - (1. - near) * .3, 0., 1.);   // ripples out from the touch
          k = k * k * k * (k * (k * 6. - 15.) + 10.);                          // gentle start and stop
          vec3 pos = position;
          pos.xy += (burst + drift) * k;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.);
          gl_PointSize = size * mix(1.08, .5 + seed.y * .7, k);
          vFade = k;
        }`,
      fragmentShader: `
        uniform sampler2D map; uniform float p;
        varying vec2 vUv; varying float vFade, vEdge;
        void main() {
          vec2 d = gl_PointCoord - .5;
          float dot_ = mix(1., 1. - smoothstep(.36, .5, length(d)), smoothstep(0., .4, vFade));   // square while joined, soft round in flight
          vec2 uv = vUv + d * vec2(.0036, -.0064) * (1. - vFade);
          vec3 c = texture2D(map, uv).rgb;
          gl_FragColor = vec4(c + vFade * vec3(.02, .09, .16), vEdge * dot_ * (1. - vFade * .15));
        }`
    });
    const points = new THREE.Points(new THREE.BufferGeometry(), material);
    points.frustumCulled = false;
    scene.add(points);
    let box = { w: 0, h: 0, scale: 1, dx: 0, dy: 0 };

    const build = () => {
      const w = host.clientWidth, h = host.clientHeight;
      const step = w < 700 ? 3 : 4;
      const pad = 180;                       // room around the photo for flying particles
      const css = getComputedStyle(host), pct = name => parseFloat(css.getPropertyValue(name)) / 100;
      material.uniforms.area.value.set(w, h);
      material.uniforms.fade.value.set(pct('--fade-x'), pct('--fade-y'));
      const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
      const [px, py] = getComputedStyle(img).objectPosition.split(' ').map(v => parseFloat(v) / 100);
      const iw = img.naturalWidth * scale, ih = img.naturalHeight * scale, dx = (w - iw) * px, dy = (h - ih) * py;
      box = { w, h, scale, dx, dy };
      const pos = [], uv = [], seed = [];
      for (let y = step / 2; y < h; y += step)
        for (let x = step / 2; x < w; x += step) {
          pos.push(x, h - y, 0);
          uv.push((x - dx) / iw, 1 - (y - dy) / ih);
          seed.push(Math.random(), Math.random(), Math.random());
        }
      const geo = points.geometry;
      geo.dispose();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      geo.setAttribute('tuv', new THREE.Float32BufferAttribute(uv, 2));
      geo.setAttribute('seed', new THREE.Float32BufferAttribute(seed, 3));
      renderer.setSize(w + pad * 2, h + pad * 2);
      Object.assign(renderer.domElement.style, { left: `${-pad}px`, top: `${-pad}px` });
      Object.assign(camera, { left: -pad, right: w + pad, top: h + pad, bottom: -pad, near: -1, far: 1 });
      camera.updateProjectionMatrix();
      material.uniforms.size.value = step * renderer.getPixelRatio();
    };
    new ResizeObserver(build).observe(host);
    build();

    let goal = 0, p = 0, running = false, last = 0;
    const aim = new THREE.Vector2();         // the pointer; the burst centre glides toward it
    const frame = t => {
      const dt = Math.min(Math.max(t - last, 0) / 1000, 1);       // same speed on any screen
      last = t;
      p = goal ? Math.min(1, p + dt / 1.1) : Math.max(0, p - dt / 1.3);   // seconds to break / rebuild
      material.uniforms.touch.value.lerp(aim, 1 - Math.exp(-dt * 8));
      material.uniforms.p.value = p;
      material.uniforms.time.value = t / 1000;
      renderer.render(scene, camera);
      if (!goal && !p) { running = false; host.classList.remove('broken'); return; }
      requestAnimationFrame(frame);
    };
    const set = on => {
      goal = on ? 1 : 0;
      if (on && !running) {
        running = true;
        last = performance.now();
        material.uniforms.touch.value.copy(aim);
        material.uniforms.p.value = p;
        renderer.render(scene, camera);          // draw the joined picture before hiding the <img>
        host.classList.add('broken');
        requestAnimationFrame(frame);
      }
    };
    // only the person breaks the picture, not the wall or the text
    const touch = e => {
      const r = host.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      const ix = (x - box.dx) / box.scale, iy = (y - box.dy) / box.scale;     // position in photo pixels
      aim.set(x, box.h - y);
      set(ix > 790 && ix < 1385 && iy > 60 && iy < 900 && !e.target.closest('a,button'));
    };
    hero.addEventListener('pointermove', touch);
    hero.addEventListener('pointerdown', touch);
    hero.addEventListener('pointerleave', () => set(false));
    for (const type of ['pointerup', 'pointercancel']) hero.addEventListener(type, e => { if (e.pointerType !== 'mouse') set(false); });
    addEventListener('scroll', () => set(false), { passive: true });
  }

  /* laptop */
  {
    const host = $('#laptop');
    const s = stage(host, 32, cam => {
      const d = fit(cam, 3, 1.95);
      cam.position.set(0, d * .27, d * .963);
      cam.lookAt(0, .75, 0);
    });
    const rig = new THREE.Group(); s.scene.add(rig);
    const body = mat('#8d93a3'), dark = mat('#14161d', { metalness: .3, roughness: .6 });

    mesh(new RoundedBoxGeometry(4.6, .18, 3.1, 4, .08), body, 0, 0, 0, rig);
    mesh(new THREE.BoxGeometry(4.1, .01, 1.55), dark, 0, .092, -.4, rig);
    const keyGeo = new RoundedBoxGeometry(.24, .05, .2, 2, .02), keyMat = mat('#23262f', { metalness: .2, roughness: .5 });
    for (let row = 0; row < 6; row++)
      for (let col = 0; col < 14; col++) {
        if (row === 5 && col > 3 && col < 10) continue;
        mesh(keyGeo, keyMat, -1.885 + col * .29, .11, -1.04 + row * .256, rig);
      }
    mesh(new RoundedBoxGeometry(1.68, .05, .2, 2, .02), keyMat, -.001, .11, .24, rig);   // space bar
    mesh(new RoundedBoxGeometry(1.5, .012, .85, 2, .005), mat('#7d8394', { roughness: .25 }), 0, .092, .95, rig);

    const hinge = new THREE.Group(); hinge.position.set(0, .1, -1.5); rig.add(hinge);
    mesh(new RoundedBoxGeometry(4.6, 3.02, .1, 4, .045), body, 0, 1.51, -.02, hinge);
    mesh(new THREE.PlaneGeometry(4.48, 2.9), new THREE.MeshBasicMaterial({ color: '#05060a' }), 0, 1.51, .031, hinge);
    const display = new THREE.MeshBasicMaterial({ toneMapped: false });
    mesh(new THREE.PlaneGeometry(4.32, 2.7), display, 0, 1.53, .033, hinge);
    mesh(new THREE.CircleGeometry(.025, 16), dark, 0, 2.93, .034, hinge);

    const textures = screens.map(c => {
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = s.renderer.capabilities.getMaxAnisotropy();
      return t;
    });

    floor(soft('rgba(0,0,0,.85)'), 7, 5, -.32, s.scene);
    const glow = floor(soft('rgba(255,255,255,.45)'), 9, 7, -.34, s.scene);
    const lamp = new THREE.PointLight('#fff', 8, 8); lamp.position.set(0, 1.2, .6); rig.add(lamp);
    const key = new THREE.DirectionalLight('#fff', 1.4); key.position.set(3, 5, 4); s.scene.add(key);

    let yaw = -.32, target = -.32, open = calm ? 1 : 0, drag = null, idleSince = 0, next = current;
    onSelect = (i, redraw) => {
      next = i;
      if (redraw) textures.forEach(t => t.needsUpdate = true);
      else if (!calm && display.map && display.map !== textures[i]) open = .55;   // quick dip of the lid
      display.map = textures[i]; display.needsUpdate = true;
      glow.material.color.set(PROJECTS[i].color);
      lamp.color.set(PROJECTS[i].color);
    };
    onSelect(current);

    const dom = s.renderer.domElement;
    dom.onpointerdown = e => { drag = e.clientX; dom.setPointerCapture(e.pointerId); };
    dom.onpointermove = e => { if (drag !== null) { target += (e.clientX - drag) * .01; drag = e.clientX; } };
    dom.onpointerup = dom.onpointercancel = () => { drag = null; idleSince = performance.now() / 1000; };

    s.loop(t => {
      if (drag === null && t - idleSince > 3) {                       // drift back to the front
        const rest = Math.round((target) / (Math.PI * 2)) * Math.PI * 2;
        target += (rest + (calm ? -.25 : Math.sin(t * .5) * .28) - target) * .03;
      }
      yaw += (target - yaw) * .1;
      open += (1 - open) * .06;
      rig.rotation.y = yaw;
      rig.position.y = calm ? 0 : Math.sin(t * 1.1) * .05;
      hinge.rotation.x = Math.PI / 2 - open * (Math.PI / 2 + .2);    // 0 = closed, 1 = open
    });
  }

  /* about: floating 3D analytics board */
  {
    const host = $('#hero3d');
    let mx = 0, my = 0;
    addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });
    const s = stage(host, 32, cam => {
      const d = fit(cam, 3.9, 3.1);
      cam.position.set(0, d * .42, d * .91);
      cam.lookAt(0, .7, 0);
    });
    const world = new THREE.Group(); s.scene.add(world);
    mesh(new RoundedBoxGeometry(5.6, .22, 4, 4, .1), mat('#161d38', { roughness: .25 }), 0, -.11, 0, world);
    const grid = new THREE.GridHelper(5, 10, '#38478a', '#27315f'); grid.scale.z = .7; grid.position.y = .012; world.add(grid);

    const palette = ['#4f6dff', '#6a5cff', '#8a4dff', '#35e0c2', '#22b8e6'];
    const bars = [];
    [[.9, 1.4, 1.1, 1.9, 2.5], [.6, .8, 1.3, 1.2, 1.7], [.4, .5, .7, .9, 1.1]].forEach((row, z) =>
      row.forEach((h, x) => {
        const geo = new RoundedBoxGeometry(.48, 1, .48, 3, .06); geo.translate(0, .5, 0);
        const m = mesh(geo, mat(palette[x], { metalness: .45, roughness: .22, emissive: palette[x], emissiveIntensity: .12 }), -1.7 + x * .85, 0, -1 + z * .9, world);
        bars.push({ m, h, delay: x * .12 + z * .08 });
      }));

    const trend = new THREE.CatmullRomCurve3([1.7, 2, 1.9, 2.7, 3.4].map((y, i) => new THREE.Vector3(-1.7 + i * .85, y, -1)));
    const glowMat = color => mat(color, { emissive: color, emissiveIntensity: 1.2, metalness: 0 });
    mesh(new THREE.TubeGeometry(trend, 80, .035, 10), glowMat('#35e0c2'), 0, 0, 0, world);
    trend.points.forEach(p => mesh(new THREE.SphereGeometry(.1, 20, 20), glowMat('#ffffff'), p.x, p.y, p.z, world));

    const donut = new THREE.Group(); donut.position.set(-2.5, 2.4, .4); world.add(donut);
    let a = 0;
    [[.5, '#4f6dff'], [.3, '#35e0c2'], [.2, '#ff7a9a']].forEach(([v, color]) => {
      const m = mesh(new THREE.TorusGeometry(.55, .16, 20, 60, v * Math.PI * 2 - .1), mat(color, { metalness: .4, roughness: .2 }), 0, 0, 0, donut);
      m.rotation.z = a; a += v * Math.PI * 2;
    });

    const code = document.createElement('canvas'); code.width = 560; code.height = 320;
    const g = code.getContext('2d');
    g.fillStyle = 'rgba(14,20,42,.92)'; g.beginPath(); g.roundRect(0, 0, 560, 320, 28); g.fill();
    ['#ff6b6b', '#ffd23f', '#35e0c2'].forEach((col, i) => { g.fillStyle = col; g.beginPath(); g.arc(34 + i * 30, 34, 9, 0, 7); g.fill(); });
    g.font = '26px Consolas, monospace';
    [['#c49bff', 'import pandas as pd'], ['#9fb0e0', ''], ['#e8edff', "df = pd.read_csv('sales.csv')"], ['#e8edff', 'df = df.dropna()'], ['#35e0c2', "df.groupby('region')"], ['#35e0c2', "  .revenue.sum()"]]
      .forEach(([col, line], i) => { g.fillStyle = col; g.fillText(line, 30, 90 + i * 40); });
    const codeTex = new THREE.CanvasTexture(code); codeTex.colorSpace = THREE.SRGBColorSpace;
    const panel = mesh(new THREE.PlaneGeometry(1.9, 1.09), new THREE.MeshBasicMaterial({ map: codeTex, transparent: true, toneMapped: false, side: THREE.DoubleSide }), 2.4, 3.1, -.4, world);
    panel.rotation.y = -.35;

    const dots = new Float32Array(600);
    for (let i = 0; i < 600; i += 3) dots.set([(Math.random() - .5) * 11, Math.random() * 6 - 1, (Math.random() - .5) * 7], i);
    const cloud = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(dots, 3)),
      new THREE.PointsMaterial({ color: '#8fa8ff', size: .035, transparent: true, opacity: .8 }));
    world.add(cloud);
    floor(soft('rgba(79,109,255,.4)'), 11, 8, -.6, world);
    const key = new THREE.DirectionalLight('#fff', 1.2); key.position.set(-3, 6, 4); s.scene.add(key);

    let start = null;
    s.loop(t => {
      start ??= t;
      bars.forEach(({ m, h, delay }, i) => {
        const k = calm ? 1 : Math.min(1, Math.max(0, (t - start - delay) / 1.1));
        m.scale.y = Math.max(.01, h * (1 - (1 - k) ** 3) * (calm ? 1 : 1 + Math.sin(t * 1.4 + i) * .035));
      });
      world.rotation.y += ((calm ? -.35 : -.35 + Math.sin(t * .25) * .2 + mx * .5) - world.rotation.y) * .05;
      world.rotation.x += ((calm ? 0 : my * .12) - world.rotation.x) * .05;
      donut.rotation.set(Math.sin(t * .7) * .25, Math.sin(t * .5) * .5, calm ? 0 : t * .3);
      panel.position.y = 3.1 + (calm ? 0 : Math.sin(t * 1.2) * .12);
      cloud.rotation.y = calm ? 0 : t * .03;
    });
  }
})();
