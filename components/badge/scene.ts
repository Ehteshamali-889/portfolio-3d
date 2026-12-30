import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { drawBack, drawFront, drawStrap } from "./textures";

const W = 3.55,
  H = (W * 1500) / 1024; // card size in world units
const VIEW = 11; // world units visible from top to bottom
const SEGMENTS = 12;

export type Badge = { flip: () => void; destroy: () => void };

function roundedShape(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  const x = -w / 2,
    y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

// Give the browser a turn between heavy steps so the page stays responsive.
const breathe = () => new Promise<void>((done) => setTimeout(done, 0));

/** A lanyard badge with rope physics. `onYank` fires when it is pulled hard and released. */
export async function createBadge(stage: HTMLElement, onYank: () => void, calm: boolean): Promise<Badge> {
  await document.fonts.ready;
  const front = await drawFront();
  await breathe();
  const back = await drawBack();
  await breathe();

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 800 ? 1.5 : 2));
  renderer.toneMapping = THREE.NeutralToneMapping;
  stage.appendChild(renderer.domElement);
  await breathe();

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  await breathe();
  scene.environmentIntensity = 0.55;
  const sun = new THREE.DirectionalLight(0xffffff, 1.1);
  sun.position.set(3, 4, 8);
  scene.add(sun, new THREE.AmbientLight(0xffffff, 0.55));
  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 100);
  camera.position.z = VIEW / 2 / Math.tan(THREE.MathUtils.degToRad(13));

  const texture = (c: HTMLCanvasElement) => {
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = renderer.capabilities.getMaxAnisotropy();
    return t;
  };

  // ---- card
  const card = new THREE.Group();
  const shape = roundedShape(W, H, 0.17);
  const body = new THREE.Mesh(
    new THREE.ExtrudeGeometry(shape, { depth: 0.07, bevelEnabled: false, curveSegments: 10 }),
    new THREE.MeshStandardMaterial({ color: 0xdfe3f5, metalness: 0.35, roughness: 0.3 }),
  );
  body.position.z = -0.035;
  const faceGeometry = new THREE.ShapeGeometry(shape, 10);
  const uv = faceGeometry.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / W + 0.5, uv.getY(i) / H + 0.5);
  const face = (c: HTMLCanvasElement) => {
    const map = texture(c);
    return new THREE.Mesh(
      faceGeometry,
      new THREE.MeshPhysicalMaterial({
        map,
        emissiveMap: map,
        emissive: 0xffffff,
        emissiveIntensity: 0.32,
        color: 0xb4b4b4,
        roughness: 0.34,
        clearcoat: 1,
        clearcoatRoughness: 0.12,
      }),
    );
  };
  const frontFace = face(front);
  const backFace = face(back);
  frontFace.position.z = 0.037;
  backFace.position.z = -0.037;
  backFace.rotation.y = Math.PI;
  card.add(body, frontFace, backFace);

  const metal = new THREE.MeshStandardMaterial({ color: 0xd5d8e2, metalness: 1, roughness: 0.22 });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.045, 14, 40), metal);
  ring.position.y = H / 2 - 0.08;
  ring.rotation.y = 0.5;
  const clasp = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.27, 0.15), metal);
  clasp.position.y = H / 2 + 0.2;
  card.add(ring, clasp);
  scene.add(card);
  const hang = H / 2 + 0.3; // distance from the strap's end to the card's centre

  // ---- strap
  const strapMap = texture(drawStrap());
  strapMap.wrapS = THREE.RepeatWrapping;
  const STEPS = 60;
  const strapGeometry = new THREE.BufferGeometry();
  const positions = new Float32Array((STEPS + 1) * 6);
  const uvs = new Float32Array((STEPS + 1) * 4);
  const index: number[] = [];
  for (let i = 0; i < STEPS; i++) index.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
  strapGeometry.setIndex(index);
  strapGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  strapGeometry.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
  const strap = new THREE.Mesh(
    strapGeometry,
    new THREE.MeshBasicMaterial({ map: strapMap, side: THREE.DoubleSide, toneMapped: false }),
  );
  strap.frustumCulled = false;
  scene.add(strap);

  // ---- sparks for the yank
  const sparkCount = 90;
  const sparkPos = new Float32Array(sparkCount * 3);
  const sparkVel = Array.from({ length: sparkCount }, () => new THREE.Vector3());
  const sparkGeometry = new THREE.BufferGeometry();
  sparkGeometry.setAttribute("position", new THREE.BufferAttribute(sparkPos, 3));
  const sparkMaterial = new THREE.PointsMaterial({
    color: 0xffc53d,
    size: 0.14,
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const sparks = new THREE.Points(sparkGeometry, sparkMaterial);
  sparks.frustumCulled = false;
  scene.add(sparks);

  // ---- physics state
  const anchor = new THREE.Vector3(0, VIEW / 2 + 1.2, 0);
  const rope = 4.9,
    seg = rope / SEGMENTS;
  const points = Array.from(
    { length: SEGMENTS + 1 },
    (_, i) => new THREE.Vector3(calm ? 0 : i * 0.3, anchor.y + (calm ? -i * seg : i * 0.02), 0),
  );
  const prev = points.map((p) => p.clone());
  const end = points[SEGMENTS];
  const tail = end.clone().add(new THREE.Vector3(0, -hang, 0)); // card centre
  const tailPrev = tail.clone();
  let yaw = calm ? 0 : -Math.PI * 6,
    spin = 0,
    restAngle = 0,
    idle = 0;
  let intro = calm ? 0 : 2.6;
  let dragging = false,
    moved = 0,
    downAt = 0,
    lastX = 0;
  const target = new THREE.Vector3(),
    grab = new THREE.Vector3();

  // Sizes come from the observer, so nothing here makes the browser lay the page out again.
  let sized = false;
  const resize = (w: number, h: number) => {
    if (!w || !h) return;
    sized = true;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    // On narrow stages pull the camera back so the card always fits.
    camera.position.z =
      (VIEW / 2 / Math.tan(THREE.MathUtils.degToRad(13))) * Math.max(1, 0.62 / camera.aspect);
  };
  const sizes = new ResizeObserver(([entry]) => resize(entry.contentRect.width, entry.contentRect.height));
  sizes.observe(stage);

  // ---- pointer
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
  const cast = (x: number, y: number) => {
    const r = renderer.domElement.getBoundingClientRect();
    ndc.set(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
  };
  const hits = (x: number, y: number) => {
    cast(x, y);
    card.updateMatrixWorld();
    return ray.intersectObjects([body, frontFace, backFace, clasp], false).length > 0;
  };
  const world = (x: number, y: number) => {
    cast(x, y);
    return ray.ray.intersectPlane(plane, new THREE.Vector3()) ?? new THREE.Vector3();
  };
  const overControl = (e: Event) => (e.target as Element | null)?.closest?.("a,button,input,textarea");

  const down = (e: PointerEvent) => {
    if (e.button !== 0 || overControl(e) || !hits(e.clientX, e.clientY)) return;
    e.preventDefault();
    dragging = true;
    intro = 0;
    moved = 0;
    downAt = performance.now();
    lastX = e.clientX;
    grab.copy(end).sub(world(e.clientX, e.clientY));
    target.copy(end);
    document.body.style.cursor = "grabbing";
  };
  const move = (e: PointerEvent) => {
    if (!dragging) {
      if (e.pointerType === "mouse")
        document.body.style.cursor = !overControl(e) && hits(e.clientX, e.clientY) ? "grab" : "";
      return;
    }
    const dx = e.clientX - lastX;
    lastX = e.clientX;
    moved += Math.abs(dx) + Math.abs(e.movementY);
    spin += dx * 0.05;
    target.copy(world(e.clientX, e.clientY)).add(grab);
  };
  const flip = () => {
    restAngle += Math.PI;
    intro = 0;
    idle = 0;
  };
  const up = () => {
    if (!dragging) return;
    dragging = false;
    idle = 0;
    document.body.style.cursor = "";
    if (moved < 8 && performance.now() - downAt < 350) return flip();
    restAngle = Math.round((yaw + spin * 0.25) / Math.PI) * Math.PI;
    if (end.distanceTo(anchor) > rope * 1.12) {
      for (let i = 0; i < sparkCount; i++) {
        sparkPos.set([end.x, end.y, 0.2], i * 3);
        const a = Math.random() * Math.PI * 2,
          s = 2 + Math.random() * 7;
        sparkVel[i].set(Math.cos(a) * s, Math.sin(a) * s + 2, (Math.random() - 0.5) * 3);
      }
      sparkMaterial.opacity = 1;
      onYank();
    }
  };
  // Stop the page from scrolling only when a finger lands on the card.
  const touch = (e: TouchEvent) => {
    const t = e.touches[0];
    if (t && !overControl(e) && hits(t.clientX, t.clientY)) e.preventDefault();
  };
  window.addEventListener("pointerdown", down);
  window.addEventListener("pointermove", move);
  window.addEventListener("pointerup", up);
  window.addEventListener("pointercancel", up);
  window.addEventListener("touchstart", touch, { passive: false });

  // ---- simulation
  const tmp = new THREE.Vector3(),
    dir = new THREE.Vector3();
  const integrate = (p: THREE.Vector3, q: THREE.Vector3, dt: number) => {
    tmp.copy(p).sub(q).multiplyScalar(0.985).clampLength(0, 0.24);
    q.copy(p);
    p.add(tmp);
    p.y -= 28 * dt * dt;
    p.z *= 0.96;
  };
  const keep = (a: THREE.Vector3, c: THREE.Vector3, length: number, wa: number, wc: number) => {
    dir.copy(c).sub(a);
    const d = dir.length() || 1e-6;
    dir.multiplyScalar((d - length) / d / (wa + wc));
    a.addScaledVector(dir, wa);
    c.addScaledVector(dir, -wc);
  };

  const step = (dt: number, time: number) => {
    for (let i = 1; i <= SEGMENTS; i++) integrate(points[i], prev[i], dt);
    integrate(tail, tailPrev, dt);
    if (dragging) {
      // Elastic strap: it stretches a little when pulled.
      dir.copy(target).sub(anchor);
      if (dir.length() > rope * 1.3) target.copy(anchor).addScaledVector(dir.normalize(), rope * 1.3);
      end.lerp(target, 0.45);
    } else if (!calm) {
      end.x += Math.sin(time * 0.9) * 0.0012;
    }
    const stretch = dragging ? Math.max(1, end.distanceTo(anchor) / rope) : 1;
    for (let n = 0; n < 24; n++) {
      points[0].copy(anchor);
      for (let i = 0; i < SEGMENTS; i++)
        keep(
          points[i],
          points[i + 1],
          seg * stretch,
          i === 0 ? 0 : 1,
          i + 1 === SEGMENTS && dragging ? 0 : 1,
        );
      keep(end, tail, hang, dragging ? 0 : 0.35, 1);
    }

    // Turning: intro spins, then settles on a face and sways.
    if (intro > 0) {
      intro -= dt;
      yaw += (0 - yaw) * Math.min(1, dt * 1.7);
      restAngle = 0;
    } else if (dragging) {
      yaw += spin * dt;
      spin *= Math.pow(0.04, dt);
    } else {
      idle += dt;
      const rest = restAngle + (calm ? 0 : Math.sin(idle * 0.8) * 0.42);
      spin += (rest - yaw) * 22 * dt;
      spin *= Math.pow(0.05, dt);
      yaw += spin * dt;
    }
  };

  const curve = new THREE.CatmullRomCurve3(points);
  const side = new THREE.Vector3(),
    at = new THREE.Vector3(),
    tangent = new THREE.Vector3();
  const render = (dt: number) => {
    dir.copy(tail).sub(end).normalize();
    const roll = Math.atan2(dir.x, -dir.y);
    card.position.copy(end).addScaledVector(dir, hang);
    card.rotation.set(THREE.MathUtils.clamp((end.y - prev[SEGMENTS].y) * 0.8, -0.3, 0.3), yaw, roll, "ZYX");

    const length = curve.getLength();
    for (let i = 0; i <= STEPS; i++) {
      const t = i / STEPS;
      curve.getPointAt(t, at);
      curve.getTangentAt(t, tangent);
      side.set(-tangent.y, tangent.x, 0).normalize().multiplyScalar(0.23);
      positions.set(
        [at.x - side.x, at.y - side.y, at.z - 0.06, at.x + side.x, at.y + side.y, at.z - 0.06],
        i * 6,
      );
      const u = (t * length) / 4.6;
      uvs.set([u, 0, u, 1], i * 4);
    }
    strapGeometry.attributes.position.needsUpdate = true;
    strapGeometry.attributes.uv.needsUpdate = true;

    if (sparkMaterial.opacity > 0) {
      sparkMaterial.opacity = Math.max(0, sparkMaterial.opacity - dt * 0.8);
      for (let i = 0; i < sparkCount; i++) {
        sparkVel[i].y -= 9 * dt;
        sparkPos[i * 3] += sparkVel[i].x * dt;
        sparkPos[i * 3 + 1] += sparkVel[i].y * dt;
        sparkPos[i * 3 + 2] += sparkVel[i].z * dt;
      }
      sparkGeometry.attributes.position.needsUpdate = true;
    }
    if (sized) renderer.render(scene, camera);
  };

  // Fixed time step, paused while the badge is off screen.
  const STEP = 1 / 60;
  let raf = 0,
    last = 0,
    acc = 0,
    time = 0;
  const loop = (now: number) => {
    raf = requestAnimationFrame(loop);
    const dt = Math.min(0.1, (now - (last || now)) / 1000);
    last = now;
    acc += dt;
    while (acc >= STEP) {
      time += STEP;
      step(STEP, time);
      acc -= STEP;
    }
    render(dt);
  };
  const visible = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(raf);
    last = 0;
    if (entry.isIntersecting) raf = requestAnimationFrame(loop);
  });
  visible.observe(stage);

  return {
    flip,
    destroy() {
      cancelAnimationFrame(raf);
      visible.disconnect();
      sizes.disconnect();
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      window.removeEventListener("touchstart", touch);
      document.body.style.cursor = "";
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
