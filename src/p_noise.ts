// ---------------------------------------------------------------------------
// Implementación autocontenida de Perlin Noise 2D
// ---------------------------------------------------------------------------
class PerlinNoise2D {
  private perm: Uint8Array;

  constructor(seed = 42) {
    this.perm = new Uint8Array(512);
    const p = new Uint8Array(256);
    for (let i = 0; i < 256; i++) p[i] = i;

    // Barajar con semilla determinista (LCG)
    let s = seed >>> 0;
    for (let i = 255; i > 0; i--) {
      s = (Math.imul(1664525, s) + 1013904223) >>> 0;
      const j = s % (i + 1);
      [p[i], p[j]] = [p[j], p[i]];
    }

    for (let i = 0; i < 512; i++) {
      this.perm[i] = p[i & 255];
    }
  }

  private fade(t: number): number {
    return t * t * t * (t * (t * 6 - 15) + 10);
  }

  private lerp(t: number, a: number, b: number): number {
    return a + t * (b - a);
  }

  private grad(hash: number, x: number, y: number): number {
    switch (hash & 7) {
      case 0: return  x + y;
      case 1: return -x + y;
      case 2: return  x - y;
      case 3: return -x - y;
      case 4: return  x;
      case 5: return -x;
      case 6: return  y;
      default: return -y;
    }
  }

  /** Devuelve un valor suave en el rango aproximado [0, 1] */
  public noise(x: number, y: number): number {
    const X = Math.floor(x) & 255;
    const Y = Math.floor(y) & 255;

    const xf = x - Math.floor(x);
    const yf = y - Math.floor(y);

    const u = this.fade(xf);
    const v = this.fade(yf);

    const aa = this.perm[this.perm[X] + Y];
    const ab = this.perm[this.perm[X] + Y + 1];
    const ba = this.perm[this.perm[X + 1] + Y];
    const bb = this.perm[this.perm[X + 1] + Y + 1];

    const x1 = this.lerp(u, this.grad(aa, xf, yf), this.grad(ba, xf - 1, yf));
    const x2 = this.lerp(u, this.grad(ab, xf, yf - 1), this.grad(bb, xf - 1, yf - 1));

    // Normalizar de [-1, 1] a [0, 1]
    return (this.lerp(v, x1, x2) + 1) * 0.5;
  }
}

// ---------------------------------------------------------------------------
// Generador de N coordenadas (x, z) usando Perlin Noise
// ---------------------------------------------------------------------------
export interface CoordXZ {
  x: number;
  z: number;
  density: number; // Valor del ruido [0..1], útil para escalar el tamaño del arbusto
}

export function generatePerlinCoords(
  n: number,
  x1: number,
  x2: number,
  z1: number,
  z2: number,
  options: {
    scale?: number;      // Frecuencia del ruido (menor = grupos más grandes, mayor = más disperso)
    threshold?: number;  // Umbral mínimo [0..1] para aceptar una coordenada (ej. 0.55)
    seed?: number;       // Semilla para reproducibilidad
    minDistance?: number;// Distancia mínima opcional entre objetos para que no se solapen
  } = {}
): CoordXZ[] {
  const {
    scale = 0.15,
    threshold = 0.52,
    seed = 1337,
    minDistance = 0.8,
  } = options;

  const perlin = new PerlinNoise2D(seed);
  const coords: CoordXZ[] = [];

  // PRNG determinista para los candidatos
  let rngState = (seed ^ 0x9e3779b9) >>> 0;
  const nextRand = () => {
    rngState = (Math.imul(1664525, rngState) + 1013904223) >>> 0;
    return rngState / 4294967296;
  };

  const maxAttempts = n * 200; // Evita bucles infinitos si el threshold es muy alto
  let attempts = 0;

  while (coords.length < n && attempts < maxAttempts) {
    attempts++;

    const x = x1 + nextRand() * (x2 - x1);
    const z = z1 + nextRand() * (z2 - z1);
    const density = perlin.noise(x * scale, z * scale);

    if (density >= threshold) {
      // Comprobar distancia mínima respecto a las coordenadas ya aceptadas
      const tooClose = coords.some(
        (c) => Math.hypot(c.x - x, c.z - z) < minDistance
      );

      if (!tooClose) {
        coords.push({ x, z, density });
      }
    }
  }

  return coords;
}