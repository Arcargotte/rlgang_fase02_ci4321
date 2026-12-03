import { TreeNode } from './treenode';

export interface AABB {
  minX: number; maxX: number;
  minY: number; maxY: number;
  minZ: number; maxZ: number;
}

export function checkAABBCollision(a: AABB, b: AABB): boolean {
  return (
    a.minX <= b.maxX && a.maxX >= b.minX &&
    a.minY <= b.maxY && a.maxY >= b.minY &&
    a.minZ <= b.maxZ && a.maxZ >= b.minZ
  );
}

// Calcula la caja envolvente (AABB) del tanque ajustada dinámicamente según su ángulo de rotación en Y
export function getTankRotatedAABB(
  x: number,
  y: number,
  z: number,
  angleY: number,
  baseHalf: [number, number, number] = [0.75, 0.35, 0.5] // Semidimensiones del tanque (1.5 ancho con orugas, 0.7 alto, 1.0 largo)
): AABB {
  const c = Math.abs(Math.cos(angleY));
  const s = Math.abs(Math.sin(angleY));

  const dynamicHalfX = baseHalf[0] * c + baseHalf[2] * s;
  const dynamicHalfY = baseHalf[1];
  const dynamicHalfZ = baseHalf[0] * s + baseHalf[2] * c;

  return {
    minX: x - dynamicHalfX, maxX: x + dynamicHalfX,
    minY: y - dynamicHalfY, maxY: y + dynamicHalfY,
    minZ: z - dynamicHalfZ, maxZ: z + dynamicHalfZ,
  };
}

// Comprueba si el AABB del tanque interseca con alguna de las cajas de obstáculos
export function collidesWithAnyBox(tankAABB: AABB, obstacles: TreeNode[]): boolean {
  for (const obstacle of obstacles) {
    const c = Math.abs(Math.cos(obstacle.data.rotation[1]));
    const s = Math.abs(Math.sin(obstacle.data.rotation[1]));

    const rawHx = (obstacle.data.dimensions[0] * obstacle.data.scale[0]) / 2;
    const rawHy = (obstacle.data.dimensions[1] * obstacle.data.scale[1]) / 2;
    const rawHz = (obstacle.data.dimensions[2] * obstacle.data.scale[2]) / 2;

    const obsAABB: AABB = {
      minX: obstacle.data.translation[0] - (rawHx * c + rawHz * s),
      maxX: obstacle.data.translation[0] + (rawHx * c + rawHz * s),
      minY: obstacle.data.translation[1] - rawHy,
      maxY: obstacle.data.translation[1] + rawHy,
      minZ: obstacle.data.translation[2] - (rawHx * s + rawHz * c),
      maxZ: obstacle.data.translation[2] + (rawHx * s + rawHz * c),
    };

    if (checkAABBCollision(tankAABB, obsAABB)) {
      return true;
    }
  }
  return false;
}