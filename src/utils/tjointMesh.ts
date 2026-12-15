export type MeshDensity = 'coarse' | 'medium' | 'fine';

export interface Point2D {
  x: number;
  y: number;
}

export interface MeshElement {
  id: string;
  points: Point2D[];
  pointsAttr: string;
  cx: number;
  cy: number;
  filletStress: number; // 0..1 normalized stress intensity near curved fillets
}

export interface TJointMeshData {
  density: MeshDensity;
  meshSizeLabel: '7.0 mm' | '5.0 mm' | '3.0 mm';
  elements: MeshElement[];
  elementCount: number;
  outlinePath: string;
  leftFilletCenter: Point2D;
  rightFilletCenter: Point2D;
}

interface MeshResolutionConfig {
  label: '7.0 mm' | '5.0 mm' | '3.0 mm';
  nxStem: number;
  nyStem: number;
  nyJunction: number;
  nyBase: number;
  nxWing: number;
  nxFillet: number;
}

const MESH_CONFIGS: Record<MeshDensity, MeshResolutionConfig> = {
  coarse: {
    label: '7.0 mm',
    nxStem: 3,
    nyStem: 6,
    nyJunction: 2,
    nyBase: 2,
    nxWing: 5,
    nxFillet: 2,
  },
  medium: {
    label: '5.0 mm',
    nxStem: 4,
    nyStem: 9,
    nyJunction: 3,
    nyBase: 3,
    nxWing: 8,
    nxFillet: 3,
  },
  fine: {
    label: '3.0 mm',
    nxStem: 6,
    nyStem: 14,
    nyJunction: 5,
    nyBase: 5,
    nxWing: 12,
    nxFillet: 5,
  },
};

const GEOM = {
  baseLeft: 60,
  baseRight: 540,
  baseTop: 290,
  baseBottom: 362,
  stemLeft: 264,
  stemRight: 336,
  stemTop: 58,
  filletRadius: 54,
};

const LEFT_ARC_CENTER: Point2D = {
  x: GEOM.stemLeft - GEOM.filletRadius, // 210
  y: GEOM.baseTop - GEOM.filletRadius, // 236
};

const RIGHT_ARC_CENTER: Point2D = {
  x: GEOM.stemRight + GEOM.filletRadius, // 390
  y: GEOM.baseTop - GEOM.filletRadius, // 236
};

// Visual centers right on the curved fillet surface where stress concentrates
const LEFT_FILLET_HOTSPOT: Point2D = {
  x: LEFT_ARC_CENTER.x + GEOM.filletRadius * Math.SQRT1_2,
  y: LEFT_ARC_CENTER.y + GEOM.filletRadius * Math.SQRT1_2,
};

const RIGHT_FILLET_HOTSPOT: Point2D = {
  x: RIGHT_ARC_CENTER.x - GEOM.filletRadius * Math.SQRT1_2,
  y: RIGHT_ARC_CENTER.y + GEOM.filletRadius * Math.SQRT1_2,
};

export const TJOINT_OUTLINE_PATH = [
  `M ${GEOM.stemLeft} ${GEOM.stemTop}`,
  `L ${GEOM.stemRight} ${GEOM.stemTop}`,
  `L ${GEOM.stemRight} ${RIGHT_ARC_CENTER.y}`,
  `A ${GEOM.filletRadius} ${GEOM.filletRadius} 0 0 0 ${RIGHT_ARC_CENTER.x} ${GEOM.baseTop}`,
  `L ${GEOM.baseRight} ${GEOM.baseTop}`,
  `L ${GEOM.baseRight} ${GEOM.baseBottom}`,
  `L ${GEOM.baseLeft} ${GEOM.baseBottom}`,
  `L ${GEOM.baseLeft} ${GEOM.baseTop}`,
  `L ${LEFT_ARC_CENTER.x} ${GEOM.baseTop}`,
  `A ${GEOM.filletRadius} ${GEOM.filletRadius} 0 0 0 ${GEOM.stemLeft} ${LEFT_ARC_CENTER.y}`,
  'Z',
].join(' ');

function leftFilletTopY(x: number): number {
  const dx = x - LEFT_ARC_CENTER.x;
  const underRoot = Math.max(0, GEOM.filletRadius * GEOM.filletRadius - dx * dx);
  return LEFT_ARC_CENTER.y + Math.sqrt(underRoot);
}

function rightFilletTopY(x: number): number {
  const dx = x - RIGHT_ARC_CENTER.x;
  const underRoot = Math.max(0, GEOM.filletRadius * GEOM.filletRadius - dx * dx);
  return RIGHT_ARC_CENTER.y + Math.sqrt(underRoot);
}

function computeFilletStress(cx: number, cy: number): number {
  const dLeft = Math.hypot(cx - LEFT_FILLET_HOTSPOT.x, cy - LEFT_FILLET_HOTSPOT.y);
  const dRight = Math.hypot(cx - RIGHT_FILLET_HOTSPOT.x, cy - RIGHT_FILLET_HOTSPOT.y);
  const minDist = Math.min(dLeft, dRight);
  const radius = 64;
  if (minDist >= radius) return 0;
  const normalized = 1 - minDist / radius;
  return Number((normalized * normalized).toFixed(3));
}

function makeElement(id: string, rawPoints: Point2D[]): MeshElement {
  // Deduplicate consecutive identical points (e.g. collapsed triangle vertex at fillet toe)
  const points: Point2D[] = [];
  for (const pt of rawPoints) {
    const prev = points[points.length - 1];
    if (!prev || Math.abs(prev.x - pt.x) > 0.01 || Math.abs(prev.y - pt.y) > 0.01) {
      points.push({ x: Number(pt.x.toFixed(2)), y: Number(pt.y.toFixed(2)) });
    }
  }
  if (points.length > 2) {
    const first = points[0];
    const last = points[points.length - 1];
    if (Math.abs(first.x - last.x) < 0.01 && Math.abs(first.y - last.y) < 0.01) {
      points.pop();
    }
  }

  const cx = points.reduce((sum, p) => sum + p.x, 0) / points.length;
  const cy = points.reduce((sum, p) => sum + p.y, 0) / points.length;

  return {
    id,
    points,
    pointsAttr: points.map((p) => `${p.x},${p.y}`).join(' '),
    cx: Number(cx.toFixed(2)),
    cy: Number(cy.toFixed(2)),
    filletStress: computeFilletStress(cx, cy),
  };
}

function buildGrid(
  prefix: string,
  x0: number,
  x1: number,
  y0: number,
  y1: number,
  cols: number,
  rows: number
): MeshElement[] {
  const elements: MeshElement[] = [];
  const dx = (x1 - x0) / cols;
  const dy = (y1 - y0) / rows;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const px0 = x0 + c * dx;
      const px1 = x0 + (c + 1) * dx;
      const py0 = y0 + r * dy;
      const py1 = y0 + (r + 1) * dy;
      elements.push(
        makeElement(`${prefix}-${r}-${c}`, [
          { x: px0, y: py0 },
          { x: px1, y: py0 },
          { x: px1, y: py1 },
          { x: px0, y: py1 },
        ])
      );
    }
  }
  return elements;
}

export function generateTJointMesh(density: MeshDensity): TJointMeshData {
  const cfg = MESH_CONFIGS[density];
  const elements: MeshElement[] = [];

  // 1. Upper vertical stem
  elements.push(
    ...buildGrid(
      'stem-upper',
      GEOM.stemLeft,
      GEOM.stemRight,
      GEOM.stemTop,
      LEFT_ARC_CENTER.y,
      cfg.nxStem,
      cfg.nyStem
    )
  );

  // 2. Junction stem core (between fillet arc start and base top)
  elements.push(
    ...buildGrid(
      'stem-junction',
      GEOM.stemLeft,
      GEOM.stemRight,
      LEFT_ARC_CENTER.y,
      GEOM.baseTop,
      cfg.nxStem,
      cfg.nyJunction
    )
  );

  // 3. Base center under stem
  elements.push(
    ...buildGrid(
      'base-center',
      GEOM.stemLeft,
      GEOM.stemRight,
      GEOM.baseTop,
      GEOM.baseBottom,
      cfg.nxStem,
      cfg.nyBase
    )
  );

  // 4. Base left wing
  elements.push(
    ...buildGrid(
      'base-left-wing',
      GEOM.baseLeft,
      LEFT_ARC_CENTER.x,
      GEOM.baseTop,
      GEOM.baseBottom,
      cfg.nxWing,
      cfg.nyBase
    )
  );

  // 5. Base under left fillet
  elements.push(
    ...buildGrid(
      'base-left-fillet',
      LEFT_ARC_CENTER.x,
      GEOM.stemLeft,
      GEOM.baseTop,
      GEOM.baseBottom,
      cfg.nxFillet,
      cfg.nyBase
    )
  );

  // 6. Base under right fillet
  elements.push(
    ...buildGrid(
      'base-right-fillet',
      GEOM.stemRight,
      RIGHT_ARC_CENTER.x,
      GEOM.baseTop,
      GEOM.baseBottom,
      cfg.nxFillet,
      cfg.nyBase
    )
  );

  // 7. Base right wing
  elements.push(
    ...buildGrid(
      'base-right-wing',
      RIGHT_ARC_CENTER.x,
      GEOM.baseRight,
      GEOM.baseTop,
      GEOM.baseBottom,
      cfg.nxWing,
      cfg.nyBase
    )
  );

  // 8. Left curved fillet zone (conformal quads/triangles between arc and y = baseTop)
  for (let c = 0; c < cfg.nxFillet; c++) {
    const x0 = LEFT_ARC_CENTER.x + (c / cfg.nxFillet) * GEOM.filletRadius;
    const x1 = LEFT_ARC_CENTER.x + ((c + 1) / cfg.nxFillet) * GEOM.filletRadius;
    const top0 = leftFilletTopY(x0);
    const top1 = leftFilletTopY(x1);
    for (let r = 0; r < cfg.nyJunction; r++) {
      const t0 = r / cfg.nyJunction;
      const t1 = (r + 1) / cfg.nyJunction;
      elements.push(
        makeElement(`left-fillet-${r}-${c}`, [
          { x: x0, y: top0 + t0 * (GEOM.baseTop - top0) },
          { x: x1, y: top1 + t0 * (GEOM.baseTop - top1) },
          { x: x1, y: top1 + t1 * (GEOM.baseTop - top1) },
          { x: x0, y: top0 + t1 * (GEOM.baseTop - top0) },
        ])
      );
    }
  }

  // 9. Right curved fillet zone
  for (let c = 0; c < cfg.nxFillet; c++) {
    const x0 = GEOM.stemRight + (c / cfg.nxFillet) * GEOM.filletRadius;
    const x1 = GEOM.stemRight + ((c + 1) / cfg.nxFillet) * GEOM.filletRadius;
    const top0 = rightFilletTopY(x0);
    const top1 = rightFilletTopY(x1);
    for (let r = 0; r < cfg.nyJunction; r++) {
      const t0 = r / cfg.nyJunction;
      const t1 = (r + 1) / cfg.nyJunction;
      elements.push(
        makeElement(`right-fillet-${r}-${c}`, [
          { x: x0, y: top0 + t0 * (GEOM.baseTop - top0) },
          { x: x1, y: top1 + t0 * (GEOM.baseTop - top1) },
          { x: x1, y: top1 + t1 * (GEOM.baseTop - top1) },
          { x: x0, y: top0 + t1 * (GEOM.baseTop - top0) },
        ])
      );
    }
  }

  return {
    density,
    meshSizeLabel: cfg.label,
    elements,
    elementCount: elements.length,
    outlinePath: TJOINT_OUTLINE_PATH,
    leftFilletCenter: LEFT_FILLET_HOTSPOT,
    rightFilletCenter: RIGHT_FILLET_HOTSPOT,
  };
}

/**
 * Compute normalized cursor proximity (0..1) for highlighting nearby mesh elements.
 */
export function getElementCursorHighlight(
  el: Pick<MeshElement, 'cx' | 'cy'>,
  cursor: Point2D | null,
  influenceRadius = 72
): number {
  if (!cursor) return 0;
  const dist = Math.hypot(el.cx - cursor.x, el.cy - cursor.y);
  if (dist >= influenceRadius) return 0;
  return Number((1 - dist / influenceRadius).toFixed(3));
}
