import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

import { createKeyboard } from './keyboard';
import { addMesh as add, roundedBox as box } from './mesh';
import { createScreenTexture, type DeskScreen, drawScreen } from './screen';
import { createTower } from './tower';

export interface DeskScene {
  setScreen: (screen: DeskScreen) => void;
  pressKey: (id: string) => void;
  setActive: (active: boolean) => void;
  dispose: () => void;
}

interface DeskOptions {
  isDark: boolean;
  reduceMotion: boolean;
  onKeyClick: (id: string) => void;
}

export const createDeskScene = (
  container: HTMLElement,
  { isDark, reduceMotion, onKeyClick }: DeskOptions,
): DeskScene => {
  // Throws when WebGL is unavailable; the caller shows a fallback.
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const canvas = renderer.domElement;
  canvas.style.display = 'block';
  container.appendChild(canvas);

  const accent = new THREE.Color(
    getComputedStyle(container).getPropertyValue('--color-accent').trim(),
  );
  const accentCss = `#${accent.getHexString()}`;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = pmrem.fromScene(room, 0.04);
  room.dispose();
  scene.environment = environment.texture;
  scene.environmentIntensity = isDark ? 0.35 : 0.7;

  const sun = new THREE.DirectionalLight('#ffffff', isDark ? 1.4 : 2.2);
  sun.position.set(-3, 6, 4);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.left = -4;
  sun.shadow.camera.right = 4;
  sun.shadow.camera.top = 4;
  sun.shadow.camera.bottom = -4;
  sun.shadow.radius = 5;
  scene.add(sun);

  const glow = new THREE.PointLight(accent, isDark ? 5 : 1.5, 5);
  glow.position.set(0, 1.4, -0.4);
  scene.add(glow);

  const textures: Array<THREE.Texture> = [];
  const standard = (color: string, roughness: number, metalness = 0) =>
    new THREE.MeshStandardMaterial({ color, roughness, metalness });
  const shell = standard(isDark ? '#2b313d' : '#d9dce3', 0.45, 0.25);
  const trim = standard(isDark ? '#151922' : '#2b303b', 0.5, 0.3);
  const keycap = standard(isDark ? '#3a4150' : '#f7f7f9', 0.6);
  const accentCap = standard(accentCss, 0.5);
  const pressedCap = standard(accentCss, 0.4);
  pressedCap.emissive.copy(accent);
  pressedCap.emissiveIntensity = 0.7;
  const neon = new THREE.MeshBasicMaterial({
    color: accent,
    toneMapped: false,
  });

  // Desk: only the shadows are drawn, so the page background shows through.
  const desk = add(
    scene,
    new THREE.PlaneGeometry(30, 30),
    new THREE.ShadowMaterial({ opacity: isDark ? 0.5 : 0.2 }),
    [0, 0, 0],
  );
  desk.rotation.x = -Math.PI / 2;
  desk.castShadow = false;

  // Monitor
  const monitor = new THREE.Group();
  monitor.position.set(-0.15, 0, -1.2);
  scene.add(monitor);
  add(monitor, box(3.7, 2.2, 0.14, 0.06), trim, [0, 1.8, 0]);
  add(monitor, box(0.36, 1, 0.12, 0.04), shell, [0, 0.55, -0.14]);
  add(monitor, box(1.3, 0.06, 0.8, 0.03), shell, [0, 0.03, -0.05]);

  const { ctx: screenCtx, texture: screenTexture } = createScreenTexture();
  textures.push(screenTexture);
  const panel = add(
    monitor,
    new THREE.PlaneGeometry(3.52, 2.035),
    new THREE.MeshBasicMaterial({ map: screenTexture, toneMapped: false }),
    [0, 1.8, 0.072],
  );
  panel.castShadow = false;

  // PC tower
  const { group: tower, fans } = createTower(shell, trim, neon);
  scene.add(tower);

  // Mouse
  const mouse = add(
    scene,
    new THREE.SphereGeometry(0.2, 32, 20),
    keycap,
    [1.85, 0.07, 0.95],
  );
  mouse.scale.set(0.8, 0.55, 1.25);
  add(scene, box(0.03, 0.05, 0.1, 0.012), accentCap, [1.85, 0.17, 0.84]);

  // Keyboard
  const keyboard = createKeyboard({
    trim,
    keycap,
    accentCap,
    pressedCap,
    legendColor: isDark ? '#f1f5f9' : '#2b303b',
  });
  scene.add(keyboard.group);
  textures.push(keyboard.legendTexture);

  let screen: DeskScreen = { text: '', history: [] };
  let caretOn = true;

  const updateScreen = () => {
    drawScreen(screenCtx, screen, accentCss, caretOn);
    screenTexture.needsUpdate = true;
  };

  const pointer = new THREE.Vector2();
  const eased = new THREE.Vector2();
  const lookAt = new THREE.Vector3(0.5, 1.02, -0.2);
  let distance = 7.6;
  const placeCamera = () => {
    camera.position.set(
      lookAt.x + eased.x * 0.9 - 0.35,
      lookAt.y + distance * 0.34 - eased.y * 0.35,
      lookAt.z + distance * 0.94,
    );
    camera.lookAt(lookAt);
  };

  const render = () => {
    placeCamera();
    renderer.render(scene, camera);
  };

  let frame = 0;
  let active = false;
  let last = 0;
  const loop = (now: number) => {
    frame = requestAnimationFrame(loop);
    const delta = Math.min((now - last) / 1000, 0.05);
    last = now;
    const ease = 1 - Math.exp(-delta * 5);
    eased.lerp(pointer, ease);
    fans.forEach((fan) => {
      fan.rotation.z -= delta * 5;
    });
    keyboard.animate(now, delta);
    const blink = Math.floor(now / 530) % 2 === 0;
    if (blink !== caretOn) {
      caretOn = blink;
      updateScreen();
    }
    render();
  };

  const resize = () => {
    const { clientWidth: width, clientHeight: height } = container;
    if (!width || !height) return;
    renderer.setSize(width, height);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    // Step back on narrow screens so the tower stays in frame.
    distance = 7.6 * Math.max(1, 1.5 / camera.aspect);
    render();
  };

  const raycaster = new THREE.Raycaster();
  const point = new THREE.Vector2();
  const keyAt = (event: MouseEvent): string | undefined => {
    const bounds = canvas.getBoundingClientRect();
    point.set(
      ((event.clientX - bounds.left) / bounds.width) * 2 - 1,
      1 - ((event.clientY - bounds.top) / bounds.height) * 2,
    );
    raycaster.setFromCamera(point, camera);
    const hit = raycaster.intersectObjects(keyboard.keyMeshes, false).at(0);
    return hit?.object.userData.id as string | undefined;
  };
  const onPointerMove = (event: PointerEvent) => {
    canvas.style.cursor = keyAt(event) === undefined ? '' : 'pointer';
    if (event.pointerType === 'mouse') pointer.copy(point);
  };
  const onPointerLeave = () => pointer.set(0, 0);
  const onClick = (event: MouseEvent) => {
    const id = keyAt(event);
    if (id !== undefined) onKeyClick(id);
  };
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerleave', onPointerLeave);
  canvas.addEventListener('click', onClick);

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);
  updateScreen();
  resize();

  return {
    setScreen: (next) => {
      screen = next;
      updateScreen();
      if (reduceMotion) render();
    },
    pressKey: keyboard.press,
    setActive: (next) => {
      if (reduceMotion || next === active) return;
      active = next;
      cancelAnimationFrame(frame);
      if (active) {
        last = performance.now();
        frame = requestAnimationFrame(loop);
      }
    },
    dispose: () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      canvas.removeEventListener('click', onClick);
      const materials = new Set<THREE.Material>([
        shell,
        trim,
        keycap,
        accentCap,
        pressedCap,
      ]);
      scene.traverse((object) => {
        if (!(object instanceof THREE.Mesh)) return;
        (object.geometry as THREE.BufferGeometry).dispose();
        materials.add(object.material as THREE.Material);
      });
      materials.forEach((material) => material.dispose());
      textures.forEach((texture) => texture.dispose());
      sun.dispose();
      environment.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    },
  };
};
