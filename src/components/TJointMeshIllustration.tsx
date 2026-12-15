import React, { useEffect, useMemo, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  generateTJointMesh,
  getElementCursorHighlight,
  MeshDensity,
  Point2D,
} from '../utils/tjointMesh';

export const TJointMeshIllustration: React.FC = () => {
  const [density, setDensity] = useState<MeshDensity>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return 'fine';
    }
    return 'coarse';
  });
  const [hotspotVisible, setHotspotVisible] = useState<boolean>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return true;
    }
    return false;
  });
  const [cursorPt, setCursorPt] = useState<Point2D | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDensity('fine');
      setHotspotVisible(true);
      return;
    }

    const t1 = window.setTimeout(() => setDensity('medium'), 550);
    const t2 = window.setTimeout(() => {
      setDensity('fine');
      setHotspotVisible(true);
    }, 1150);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  const mesh = useMemo(() => generateTJointMesh(density), [density]);

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = ((e.clientX - rect.left) / rect.width) * 600;
    const y = ((e.clientY - rect.top) / rect.height) * 410;
    setCursorPt({ x, y });
  };

  const handleReplayRefinement = () => {
    setHotspotVisible(false);
    setDensity('coarse');
    window.setTimeout(() => setDensity('medium'), 450);
    window.setTimeout(() => {
      setDensity('fine');
      setHotspotVisible(true);
    }, 950);
  };

  return (
    <figure className="rounded-xl border border-slate-800 bg-slate-900 overflow-hidden shadow-lg">
      {/* Dark CAD Viewport Header */}
      <div className="px-4 py-3 border-b border-slate-800 bg-slate-950/60 flex items-center justify-between gap-3 text-xs font-mono text-slate-400">
        <span className="whitespace-nowrap">illustration · CFRP T-Joint</span>
        <span className="text-orange-400 font-medium tabular-nums whitespace-nowrap shrink-0">
          Mesh: {mesh.meshSizeLabel}
        </span>
      </div>

      {/* Dark CAD/ANSYS Simulation Viewport */}
      <div className="relative p-3 sm:p-4 bg-slate-900">
        <svg
          ref={svgRef}
          viewBox="0 0 600 410"
          role="img"
          aria-label={`Finite-element mesh illustration of a structural T-joint refined to ${mesh.meshSizeLabel} with stress hotspots at the two curved fillets`}
          onPointerMove={handlePointerMove}
          onPointerLeave={() => setCursorPt(null)}
          className="w-full h-auto block select-none cursor-crosshair"
        >
          <defs>
            <pattern id="cad-grid" width="30" height="30" patternUnits="userSpaceOnUse">
              <path
                d="M 30 0 L 0 0 0 30"
                fill="none"
                stroke="#334155"
                strokeWidth="0.6"
                strokeOpacity="0.45"
              />
            </pattern>

            <radialGradient id="fillet-hotspot-left" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FF4D00" stopOpacity="0.65" />
              <stop offset="50%" stopColor="#FF4D00" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#FF4D00" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="fillet-hotspot-right" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FF4D00" stopOpacity="0.65" />
              <stop offset="50%" stopColor="#FF4D00" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#FF4D00" stopOpacity="0" />
            </radialGradient>

            <clipPath id="tjoint-clip">
              <path d={mesh.outlinePath} />
            </clipPath>
          </defs>

          <rect x="0" y="0" width="600" height="410" fill="url(#cad-grid)" />

          {/* Datum centerlines */}
          <line
            x1="300"
            y1="24"
            x2="300"
            y2="386"
            stroke="#475569"
            strokeWidth="0.75"
            strokeDasharray="6 4 1.5 4"
          />
          <line
            x1="30"
            y1="326"
            x2="570"
            y2="326"
            stroke="#475569"
            strokeWidth="0.75"
            strokeDasharray="6 4 1.5 4"
          />

          {/* Structural steel/composite body */}
          <path d={mesh.outlinePath} fill="#1E293B" />

          {/* Soft signal orange stress hotspots at curved fillets */}
          <g
            clipPath="url(#tjoint-clip)"
            style={{
              opacity: hotspotVisible ? 1 : 0,
              transition: 'opacity 600ms ease-out',
            }}
          >
            <circle
              cx={mesh.leftFilletCenter.x}
              cy={mesh.leftFilletCenter.y}
              r="60"
              fill="url(#fillet-hotspot-left)"
            />
            <circle
              cx={mesh.rightFilletCenter.x}
              cy={mesh.rightFilletCenter.y}
              r="60"
              fill="url(#fillet-hotspot-right)"
            />
          </g>

          {/* Finite-element mesh polygons */}
          <g>
            {mesh.elements.map((el) => {
              const cursorStrength = getElementCursorHighlight(el, cursorPt, 74);
              const isHighlighted = cursorStrength > 0.08;
              const filletTint = hotspotVisible ? el.filletStress * 0.28 : 0;
              const fillOpacity = Math.min(0.45, filletTint + cursorStrength * 0.3);

              return (
                <polygon
                  key={el.id}
                  points={el.pointsAttr}
                  fill={fillOpacity > 0.01 ? '#FF4D00' : 'transparent'}
                  fillOpacity={fillOpacity > 0.01 ? fillOpacity : 0}
                  stroke={isHighlighted ? '#FB923C' : '#64748B'}
                  strokeWidth={isHighlighted ? 1.1 : 0.65}
                  strokeOpacity={isHighlighted ? 0.95 : 0.65}
                />
              );
            })}
          </g>

          {/* Crisp T-joint perimeter */}
          <path
            d={mesh.outlinePath}
            fill="none"
            stroke="#E2E8F0"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />

          {/* Fixed base constraints */}
          <g stroke="#94A3B8" strokeWidth="1" fill="none">
            <polygon points="78,362 71,375 85,375" />
            <line x1="66" y1="375" x2="90" y2="375" />
            <polygon points="522,362 515,375 529,375" />
            <line x1="510" y1="375" x2="534" y2="375" />
          </g>

          {/* Applied load vector */}
          <g stroke="#FF4D00" strokeWidth="1.5" fill="#FF4D00">
            <line x1="300" y1="20" x2="300" y2="48" />
            <polygon points="300,53 296,44 304,44" />
          </g>

          {/* Technical callouts */}
          <g className="font-mono" fontSize="10" fill="#94A3B8">
            <text x="311" y="34" fill="#F8FAFC">
              LOAD F
            </text>
            <text x="86" y="253" fill="#CBD5E1">
              FILLET STRESS
            </text>
            <line
              x1="171"
              y1="250"
              x2={mesh.leftFilletCenter.x - 6}
              y2={mesh.leftFilletCenter.y - 2}
              stroke="#FF4D00"
              strokeWidth="0.9"
            />
          </g>
        </svg>
      </div>

      {/* Viewport Footer */}
      <figcaption className="px-4 py-2.5 border-t border-slate-800 bg-slate-950/60 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-400">
        <span className="tabular-nums">
          Elements: {mesh.elementCount} · Convergence: 7.0 mm → 3.0 mm
        </span>
        <button
          type="button"
          onClick={handleReplayRefinement}
          className="inline-flex items-center gap-1.5 text-slate-200 hover:text-orange-400 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-orange-500 rounded-sm"
        >
          <RotateCcw className="w-3 h-3" aria-hidden="true" />
          <span>Replay mesh</span>
        </button>
      </figcaption>
    </figure>
  );
};
