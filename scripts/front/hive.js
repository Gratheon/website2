// One hive that carries both devices: the scale under it and the Entrance Observer on its front.
// Source of content/triangle/home/hive.js, see scripts/generate-front.py for the build command.
// start(canvas) resolves to show(view): the camera eases there and rendering stops when it arrives.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mix = (a, b, t) => a + (b - a) * t;

// scale / observer: 0 assembled, 1 taken apart. hive: opacity. Lengths are metres, angles degrees.
const VIEWS = {
  whole: { scale: 0, observer: 0, hive: 1, yaw: 34, pitch: 10, dist: 2.75, y: 0.42, z: 0.08 },
  scale: { scale: 1, observer: 0, hive: 0.14, yaw: 48, pitch: 20, dist: 2.7, y: 0.32, z: 0.06 },
  observer: { scale: 0, observer: 1, hive: 0.25, yaw: -30, pitch: 12, dist: 2.35, y: 0.4, z: 0.25 },
};
const now = { ...VIEWS.whole };
let goal = { ...VIEWS.whole };
let render = null;
let queued = false;
function queue() { if (render && !queued) { queued = true; requestAnimationFrame(render); } }

function show(view) {
  goal = { ...VIEWS[view] };
  queue();
}

export async function start(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  const scene = new THREE.Scene();
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.75;
  const sun = new THREE.DirectionalLight(0xffffff, 2.4);
  sun.position.set(3, 5, 4);
  scene.add(sun);
  const camera = new THREE.PerspectiveCamera(28, 1, 0.01, 50);

  const loader = new GLTFLoader();
  const [scale, observer] = await Promise.all(['beehive-scale', 'entrance-observer'].map((n) => loader.loadAsync(`/assets/models/${n}.glb`)));
  scale.scene.getObjectByName('fieldCables').visible = false;
  for (const name of ['hive', 'stand', 'fieldCables']) observer.scene.getObjectByName(name).visible = false;
  // WHY: both files use the same hive. It starts at 0.200 m on the stand and 0.137 m on the scale.
  observer.scene.position.y = -0.063;
  scene.add(scale.scene, observer.scene);

  const clip = (gltf) => {
    const mixer = new THREE.AnimationMixer(gltf.scene);
    const a = gltf.animations.find((c) => c.name === 'explode');
    const action = mixer.clipAction(a);
    action.play();
    action.paused = true;
    // the clip runs assembled, apart, assembled: half of it is the full way out
    return (t) => { action.time = t * a.duration / 2; mixer.update(0); };
  };
  const openScale = clip(scale), openObserver = clip(observer);

  // returns a function that fades every mesh under a node to the given share of its opacity
  const fader = (node) => {
    const list = [];
    node.traverse((o) => {
      if (!o.isMesh) return;
      o.material = o.material.clone(); // shared with parts that stay solid
      list.push([o.material, o.material.opacity, o.material.transparent]);
    });
    return (share) => {
      const solid = share > 0.985;
      node.visible = share > 0.02;
      for (const [m, opacity, transparent] of list) {
        if (m.transparent !== (transparent || !solid)) m.needsUpdate = true;
        m.transparent = transparent || !solid;
        m.depthWrite = solid;
        m.opacity = opacity * (solid ? 1 : share);
      }
    };
  };
  const fadeHive = fader(scale.scene.getObjectByName('hive'));
  const fadeObserver = fader(observer.scene);

  function layout() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // moves the picture sideways to leave room for the text on wide screens
    const shift = w > 900 ? (document.dir === 'rtl' ? -0.2 : 0.2) : 0;
    camera.setViewOffset(w, h, -w * shift, 0, w, h);
    camera.updateProjectionMatrix();
    queue();
  }

  render = () => {
    queued = false;
    let moving = false;
    for (const k in now) {
      const d = goal[k] - now[k];
      if (calm || Math.abs(d) < 0.0005) now[k] = goal[k];
      else { now[k] += d * 0.11; moving = true; }
    }
    openScale(now.scale);
    openObserver(now.observer);
    // the Observer steps forward and fades, so it never covers the opened scale or the text
    observer.scene.position.z = now.scale * 0.25;
    fadeObserver(Math.max(0, 1 - now.scale * 2.2));
    fadeHive(now.hive);
    const yaw = THREE.MathUtils.degToRad(now.yaw), pitch = THREE.MathUtils.degToRad(now.pitch);
    const dist = now.dist * Math.max(1, 0.95 / camera.aspect);
    camera.position.set(Math.sin(yaw) * Math.cos(pitch) * dist, now.y + Math.sin(pitch) * dist, now.z + Math.cos(yaw) * Math.cos(pitch) * dist);
    camera.lookAt(0, now.y, now.z);
    renderer.render(scene, camera);
    if (moving) queue();
  };
  Object.assign(now, goal);
  new ResizeObserver(layout).observe(canvas);
  layout();
  return show;
}
