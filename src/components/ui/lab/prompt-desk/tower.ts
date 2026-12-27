import * as THREE from 'three';

import { addMesh, roundedBox } from './mesh';

export const createTower = (
  shell: THREE.Material,
  trim: THREE.Material,
  neon: THREE.Material,
) => {
  const tower = new THREE.Group();
  tower.position.set(2.6, 0, -1.05);
  tower.rotation.y = -0.18;
  addMesh(tower, roundedBox(1, 2.2, 1.7, 0.07), shell, [0, 1.14, 0]);
  addMesh(tower, roundedBox(0.86, 2.02, 0.04, 0.02), trim, [0, 1.14, 0.85]);
  addMesh(
    tower,
    new THREE.CircleGeometry(0.035, 24),
    neon,
    [0.33, 2.05, 0.872],
  );
  const bladeGeometry = new THREE.BoxGeometry(0.09, 0.25, 0.012);
  bladeGeometry.translate(0, 0.17, 0);
  const fans = [0.62, 1.42].map((y) => {
    addMesh(tower, new THREE.TorusGeometry(0.34, 0.018, 12, 64), neon, [
      0,
      y,
      0.88,
    ]);
    const fan = new THREE.Group();
    fan.position.set(0, y, 0.885);
    for (let i = 0; i < 7; i++) {
      const blade = addMesh(fan, bladeGeometry, shell, [0, 0, 0]);
      blade.rotation.z = (i / 7) * Math.PI * 2;
    }
    const hub = addMesh(
      fan,
      new THREE.CylinderGeometry(0.07, 0.07, 0.03, 24),
      shell,
      [0, 0, 0.005],
    );
    hub.rotation.x = Math.PI / 2;
    tower.add(fan);
    return fan;
  });

  return { group: tower, fans };
};
