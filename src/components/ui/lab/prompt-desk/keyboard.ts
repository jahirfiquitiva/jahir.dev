import * as THREE from 'three';

import { addMesh, roundedBox } from './mesh';
import { MONO } from './screen';

interface Key {
  mesh: THREE.Mesh;
  pressedUntil: number;
}

const KEY_Y = 0.105;
const KEY_UNIT = 0.2;
const KEY_TRAVEL = 0.045;
const PRESS_MS = 110;

// [key id, width in key units]. Every row adds up to 15 units.
type RowKey = [id: string, width: number];
const single = (keys: string) => keys.split('').map((k): RowKey => [k, 1]);
const ROWS: Array<Array<RowKey>> = [
  [...single('`1234567890-='), ['Backspace', 2]],
  [['Tab', 1.5], ...single('qwertyuiop[]'), ['\\', 1.5]],
  [['Caps', 1.75], ...single("asdfghjkl;'"), ['Enter', 2.25]],
  [['Shift', 2.25], ...single('zxcvbnm,./'), ['ShiftRight', 2.75]],
  [
    ['Ctrl', 1.25],
    ['Alt', 1.25],
    ['Cmd', 1.25],
    [' ', 6.25],
    ['CmdRight', 1.25],
    ['AltRight', 1.25],
    ['Fn', 1.25],
    ['CtrlRight', 1.25],
  ],
];

const LEGENDS: Record<string, string> = {
  Backspace: '⌫',
  Tab: '⇥',
  Caps: '⇪',
  Enter: '⏎',
  Shift: '⇧',
  ShiftRight: '⇧',
  Ctrl: '⌃',
  CtrlRight: '⌃',
  Alt: '⌥',
  AltRight: '⌥',
  Cmd: '⌘',
  CmdRight: '⌘',
  Fn: 'fn',
  ' ': '',
};

const SHIFTED = '~!@#$%^&*()_+{}|:"<>?';
const UNSHIFTED = "`1234567890-=[]\\;',./";

const keysFor = (id: string): Array<string> => {
  const shifted = SHIFTED.indexOf(id);
  if (id.length === 1 && shifted >= 0) return ['Shift', UNSHIFTED[shifted]];
  if (/^[A-Z]$/.test(id)) return ['Shift', id.toLowerCase()];
  return [id];
};

interface KeyboardMaterials {
  trim: THREE.Material;
  keycap: THREE.Material;
  accentCap: THREE.Material;
  pressedCap: THREE.Material;
  legendColor: string;
}

export const createKeyboard = ({
  trim,
  keycap,
  accentCap,
  pressedCap,
  legendColor,
}: KeyboardMaterials) => {
  const keyboard = new THREE.Group();
  keyboard.position.set(-0.15, 0.1, 0.9);
  keyboard.rotation.x = 0.09;
  addMesh(
    keyboard,
    roundedBox(15 * KEY_UNIT + 0.14, 0.12, 5 * KEY_UNIT + 0.14, 0.05),
    trim,
    [0, 0, 0],
  );

  // All legends share one texture, drawn as a grid of 128px cells.
  const GRID = 8;
  const CELL = 128;
  const legendCanvas = document.createElement('canvas');
  legendCanvas.width = GRID * CELL;
  legendCanvas.height = GRID * CELL;
  const legendCtx = legendCanvas.getContext('2d')!;
  legendCtx.fillStyle = '#ffffff';
  legendCtx.textAlign = 'center';
  legendCtx.textBaseline = 'middle';
  legendCtx.font = `600 64px ${MONO}`;
  const legendTexture = new THREE.CanvasTexture(legendCanvas);
  legendTexture.anisotropy = 8;
  const legendMaterial = new THREE.MeshBasicMaterial({
    map: legendTexture,
    color: legendColor,
    transparent: true,
  });

  const keys = new Map<string, Key>();
  const keyMeshes: Array<THREE.Mesh> = [];
  const capFor = (id: string) => (id === 'Enter' ? accentCap : keycap);
  let cell = 0;
  ROWS.forEach((row, rowIndex) => {
    let left = -7.5;
    row.forEach(([id, width]) => {
      const mesh = addMesh(
        keyboard,
        roundedBox(width * KEY_UNIT - 0.022, 0.1, KEY_UNIT - 0.022, 0.022),
        capFor(id),
        [(left + width / 2) * KEY_UNIT, KEY_Y, (rowIndex - 2) * KEY_UNIT],
      );
      mesh.userData.id = id;
      left += width;

      const label = LEGENDS[id] ?? id.toUpperCase();
      if (label) {
        const col = cell % GRID;
        const line = Math.floor(cell / GRID);
        cell += 1;
        legendCtx.fillText(label, (col + 0.5) * CELL, (line + 0.5) * CELL);
        const geometry = new THREE.PlaneGeometry(0.16, 0.16);
        const uv = geometry.attributes.uv;
        for (let i = 0; i < uv.count; i++) {
          uv.setXY(
            i,
            (col + uv.getX(i)) / GRID,
            1 - (line + 1 - uv.getY(i)) / GRID,
          );
        }
        const legend = addMesh(mesh, geometry, legendMaterial, [0, 0.0515, 0]);
        legend.rotation.x = -Math.PI / 2;
        legend.castShadow = false;
        legend.receiveShadow = false;
      }
      keys.set(id, { mesh, pressedUntil: 0 });
      keyMeshes.push(mesh);
    });
  });

  return {
    group: keyboard,
    keyMeshes,
    legendTexture,
    press: (id: string) => {
      keysFor(id).forEach((keyId) => {
        const key = keys.get(keyId);
        if (key) key.pressedUntil = performance.now() + PRESS_MS;
      });
    },
    animate: (now: number, delta: number) => {
      keys.forEach(({ mesh, pressedUntil }, id) => {
        const down = now < pressedUntil;
        mesh.material = down ? pressedCap : capFor(id);
        const y = down ? KEY_Y - KEY_TRAVEL : KEY_Y;
        mesh.position.y += (y - mesh.position.y) * (1 - Math.exp(-delta * 40));
      });
    },
  };
};
