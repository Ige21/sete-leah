import * as THREE from 'three';

// A 3D ring of curved, rounded photo panels. Drag to spin (with inertia + snapping),
// auto-advances when idle, panels flex with speed, click a panel to select it.

const vertexShader = /* glsl */ `
  uniform float uBend;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec3 p = position;
    p.y += sin(uv.x * 3.14159) * uBend * 0.28;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform sampler2D uMap;
  uniform vec2 uImg;
  uniform vec2 uPanel;
  uniform vec3 uPaper;
  uniform float uLoaded;
  uniform float uHover;
  varying vec2 vUv;

  float roundedBox(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  }

  void main() {
    vec2 p = (vUv - 0.5) * uPanel;
    if (roundedBox(p, uPanel * 0.5, 0.12) > 0.0) discard;

    float rp = uPanel.x / uPanel.y;
    float ri = uImg.x / uImg.y;
    vec2 s = rp > ri ? vec2(1.0, ri / rp) : vec2(rp / ri, 1.0);
    vec2 uv = (vUv - 0.5) * s / (1.0 + uHover * 0.07) + 0.5;

    vec3 col = mix(uPaper, texture2D(uMap, uv).rgb, uLoaded);
    if (!gl_FrontFacing) col = mix(col, uPaper, 0.86);
    gl_FragColor = vec4(col, 1.0);
  }
`;

const PAPER = [0xf4 / 255, 0xef / 255, 0xe6 / 255];

export class CarRing {
  constructor(container, { photos, onChange, onSelect, onHover, paper = PAPER }) {
    this.paper = paper; // colour the back of the panels fades to (match the section background)
    this.container = container;
    this.onChange = onChange;
    this.onSelect = onSelect;
    this.onHover = onHover;
    this.count = photos.length;
    this.step = (Math.PI * 2) / this.count;
    this.R = 3.6;
    this.W = 2.7;
    this.H = 1.8;

    this.rot = 0;
    this.target = 0;
    this.prevRot = 0;
    this.scrollOffset = 0;
    this.index = 0;
    this.idle = 0;
    this.drag = null;
    this.hovered = -1;
    this.visible = true;

    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:pan-y';
    container.appendChild(canvas);
    this.canvas = canvas;
    try {
      this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    } catch (err) {
      canvas.remove();
      throw err;
    }
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
    this.group = new THREE.Group();
    this.group.rotation.x = 0.06;
    this.scene.add(this.group);

    this.meshes = photos.map((src, i) => this.makePanel(src, i));

    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2(9, 9); // off-screen until the mouse enters
    this.bind();

    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(container);
    this.io = new IntersectionObserver(([e]) => (this.visible = e.isIntersecting));
    this.io.observe(container);
    this.resize();

    this.clock = new THREE.Clock();
    this.tick = this.tick.bind(this);
    this.raf = requestAnimationFrame(this.tick);
  }

  makePanel(src, i) {
    const geo = new THREE.PlaneGeometry(this.W, this.H, 48, 1);
    const pos = geo.attributes.position;
    for (let v = 0; v < pos.count; v++) {
      const x = pos.getX(v);
      const a = x / this.R;
      pos.setXYZ(v, Math.sin(a) * this.R, pos.getY(v), Math.cos(a) * this.R);
    }
    geo.computeVertexNormals();

    const uniforms = {
      uMap: { value: null },
      uImg: { value: new THREE.Vector2(1, 1) },
      uPanel: { value: new THREE.Vector2(this.W, this.H) },
      uPaper: { value: new THREE.Vector3(...this.paper) },
      uLoaded: { value: 0 },
      uHover: { value: 0 },
      uBend: { value: 0 },
    };
    const mat = new THREE.ShaderMaterial({ vertexShader, fragmentShader, uniforms, side: THREE.DoubleSide, transparent: false });
    new THREE.TextureLoader().load(src, (tex) => {
      tex.minFilter = THREE.LinearFilter;
      tex.generateMipmaps = false;
      uniforms.uMap.value = tex;
      uniforms.uImg.value.set(tex.image.width, tex.image.height);
      this.fadeIn = this.fadeIn || [];
      this.fadeIn.push(uniforms);
    });

    const mesh = new THREE.Mesh(geo, mat);
    mesh.rotation.y = i * this.step;
    mesh.userData.index = i;
    this.group.add(mesh);
    return mesh;
  }

  bind() {
    const el = this.canvas;
    this.onDown = (e) => {
      this.drag = { x: e.clientX, moved: 0 };
      el.setPointerCapture(e.pointerId);
    };
    this.onMove = (e) => {
      const r = el.getBoundingClientRect();
      this.pointer.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      if (!this.drag) return;
      const dx = e.clientX - this.drag.x;
      this.drag.x = e.clientX;
      this.drag.moved += Math.abs(dx);
      this.drag.vel = dx * 0.006;
      this.rot += dx * 0.006;
      this.target = this.rot;
      this.idle = 0;
    };
    this.onUp = () => {
      if (!this.drag) return;
      const { moved, vel = 0 } = this.drag;
      this.drag = null;
      if (moved < 6) {
        const hit = this.pick();
        if (hit >= 0) {
          if (hit === this.index) this.onSelect?.(hit);
          else this.goTo(hit);
        }
        return;
      }
      // project inertia, then snap to the nearest car
      this.target = Math.round((this.rot + vel * 14) / this.step) * this.step;
    };
    this.onLeave = () => {
      this.pointer.set(9, 9);
    };
    el.addEventListener('pointerdown', this.onDown);
    el.addEventListener('pointermove', this.onMove);
    el.addEventListener('pointerup', this.onUp);
    el.addEventListener('pointercancel', this.onUp);
    el.addEventListener('pointerleave', this.onLeave);
  }

  pick() {
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const hits = this.raycaster.intersectObjects(this.meshes, false);
    const front = hits.find((h) => h.face && h.face.normal.clone().transformDirection(h.object.matrixWorld).z > -0.2);
    return front ? front.object.userData.index : -1;
  }

  // rotate the shortest way so car i is at the front
  goTo(i) {
    const current = this.index;
    let diff = (((i - current) % this.count) + this.count) % this.count;
    if (diff > this.count / 2) diff -= this.count;
    this.target -= diff * this.step;
    this.idle = 0;
  }

  next() {
    this.target -= this.step;
  }

  setScroll(v) {
    this.scrollOffset = v;
  }

  resize() {
    const w = this.container.clientWidth;
    const h = this.container.clientHeight;
    if (!w || !h) return;
    this.renderer.setSize(w, h, false);
    const aspect = w / h;
    this.camera.aspect = aspect;
    const t = Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2));
    const fit = aspect < 1 ? 0.7 : 0.42; // share of the width the front car takes
    const dW = this.W / (fit * 2 * t * aspect);
    const dH = this.H / (0.62 * 2 * t);
    const d = Math.max(dW, dH);
    this.camera.position.set(0, d * 0.16, this.R + d);
    this.camera.lookAt(0, 0, this.R * 0.35);
    this.camera.updateProjectionMatrix();
  }

  tick() {
    this.raf = requestAnimationFrame(this.tick);
    const dt = Math.min(this.clock.getDelta(), 0.05);
    if (!this.visible) return;

    if (!this.drag) {
      this.idle += dt;
      if (this.idle > 3.4) {
        this.next();
        this.idle = 0;
      }
      this.rot += (this.target - this.rot) * Math.min(1, dt * 5);
    }

    const shown = this.rot + this.scrollOffset;
    const speed = (shown - this.prevRot) / Math.max(dt, 0.001);
    this.prevRot = shown;
    this.group.rotation.y = shown;

    const idx = ((Math.round(-this.target / this.step) % this.count) + this.count) % this.count;
    if (idx !== this.index) {
      this.index = idx;
      this.onChange?.(idx);
    }

    const hovered = this.drag ? -1 : this.pick();
    if (hovered !== this.hovered) {
      this.hovered = hovered;
      this.onHover?.(hovered);
    }

    const bend = THREE.MathUtils.clamp(speed * 0.18, -1, 1);
    this.meshes.forEach((m, i) => {
      const u = m.material.uniforms;
      u.uBend.value += (bend - u.uBend.value) * 0.15;
      u.uHover.value += ((i === hovered ? 1 : 0) - u.uHover.value) * 0.12;
    });
    if (this.fadeIn) {
      this.fadeIn.forEach((u) => (u.uLoaded.value = Math.min(1, u.uLoaded.value + dt * 2)));
      this.fadeIn = this.fadeIn.filter((u) => u.uLoaded.value < 1);
    }

    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    cancelAnimationFrame(this.raf);
    const el = this.canvas;
    el.removeEventListener('pointerdown', this.onDown);
    el.removeEventListener('pointermove', this.onMove);
    el.removeEventListener('pointerup', this.onUp);
    el.removeEventListener('pointercancel', this.onUp);
    el.removeEventListener('pointerleave', this.onLeave);
    this.ro.disconnect();
    this.io.disconnect();
    this.meshes.forEach((m) => {
      m.geometry.dispose();
      m.material.uniforms.uMap.value?.dispose();
      m.material.dispose();
    });
    this.renderer.dispose();
    this.renderer.forceContextLoss();
    el.remove();
  }
}
