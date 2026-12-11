'use client';

import { useEffect, useState } from 'react';

/**
 * Generates an edge-only Rounded-Rect SDF displacement map on an offscreen canvas.
 * Adapted from rdev/liquid-glass-react (MIT License, Max Rovensky).
 * Runs once on client mount (100% SSR-safe) and disposes the canvas immediately.
 */
function generateRoundedRectDisplacementMap(width = 256, height = 128): string {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const smoothStep = (a: number, b: number, t: number) => {
    const clamped = Math.max(0, Math.min(1, (t - a) / (b - a)));
    return clamped * clamped * (3 - 2 * clamped);
  };

  const roundedRectSDF = (x: number, y: number, w: number, h: number, r: number) => {
    const qx = Math.abs(x) - w + r;
    const qy = Math.abs(y) - h + r;
    return Math.min(Math.max(qx, qy), 0) + Math.sqrt(Math.max(qx, 0) ** 2 + Math.max(qy, 0) ** 2) - r;
  };

  let maxScale = 0;
  const rawValues = new Float32Array(width * height * 2);
  let idx = 0;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const ix = x / width - 0.5;
      const iy = y / height - 0.5;
      const distToEdge = roundedRectSDF(ix, iy, 0.34, 0.24, 0.55);
      const disp = smoothStep(0.75, 0, distToEdge - 0.14);
      const scaled = smoothStep(0, 1, disp);

      const targetX = (ix * scaled + 0.5) * width;
      const targetY = (iy * scaled + 0.5) * height;
      const dx = targetX - x;
      const dy = targetY - y;

      const absDx = Math.abs(dx);
      const absDy = Math.abs(dy);
      if (absDx > maxScale) maxScale = absDx;
      if (absDy > maxScale) maxScale = absDy;

      rawValues[idx++] = dx;
      rawValues[idx++] = dy;
    }
  }

  maxScale = Math.max(maxScale, 1);

  const imageData = ctx.createImageData(width, height);
  const data = imageData.data;
  let rIdx = 0;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const dx = rawValues[rIdx++];
      const dy = rawValues[rIdx++];

      const edgeDistance = Math.min(x, y, width - x - 1, height - y - 1);
      const edgeFactor = Math.min(1, edgeDistance / 3);

      const r = (dx * edgeFactor) / maxScale + 0.5;
      const g = (dy * edgeFactor) / maxScale + 0.5;

      const pIdx = (y * width + x) * 4;
      data[pIdx] = Math.max(0, Math.min(255, r * 255));
      data[pIdx + 1] = Math.max(0, Math.min(255, g * 255));
      data[pIdx + 2] = Math.max(0, Math.min(255, g * 255));
      data[pIdx + 3] = 255;
    }
  }

  ctx.putImageData(imageData, 0, 0);
  const dataUrl = canvas.toDataURL('image/png');
  canvas.width = 0;
  canvas.height = 0;
  return dataUrl;
}

export default function LiquidGlassFilters() {
  const [mapUrl, setMapUrl] = useState<string>('');

  useEffect(() => {
    const url = generateRoundedRectDisplacementMap(256, 128);
    if (url) setMapUrl(url);
  }, []);

  // Subtle optical parameters: crisp edge refraction + restrained chromatic aberration (anti-slop)
  const displacementScale = 22;
  const aberrationStep = 1.4;

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none fixed h-0 w-0 overflow-hidden"
      style={{ position: 'absolute', width: 0, height: 0 }}
    >
      <defs>
        <filter
          id="liquid-glass-refraction"
          x="-20%"
          y="-20%"
          width="140%"
          height="140%"
          colorInterpolationFilters="sRGB"
        >
          {mapUrl ? (
            <>
              <feImage
                x="0"
                y="0"
                width="100%"
                height="100%"
                result="DISPLACEMENT_MAP"
                href={mapUrl}
                preserveAspectRatio="none"
              />

              {/* Edge intensity mask: keeps center razor-sharp while edges refract */}
              <feColorMatrix
                in="DISPLACEMENT_MAP"
                type="matrix"
                values="0.33 0.33 0.33 0 0
                        0.33 0.33 0.33 0 0
                        0.33 0.33 0.33 0 0
                        0    0    0    1 0"
                result="EDGE_INTENSITY"
              />
              <feComponentTransfer in="EDGE_INTENSITY" result="EDGE_MASK">
                <feFuncA type="discrete" tableValues="0 0.08 1" />
              </feComponentTransfer>

              {/* Original sharp center */}
              <feOffset in="SourceGraphic" dx="0" dy="0" result="CENTER_ORIGINAL" />

              {/* Red channel displacement */}
              <feDisplacementMap
                in="SourceGraphic"
                in2="DISPLACEMENT_MAP"
                scale={displacementScale}
                xChannelSelector="R"
                yChannelSelector="B"
                result="RED_DISPLACED"
              />
              <feColorMatrix
                in="RED_DISPLACED"
                type="matrix"
                values="1 0 0 0 0
                        0 0 0 0 0
                        0 0 0 0 0
                        0 0 0 1 0"
                result="RED_CHANNEL"
              />

              {/* Green channel displacement */}
              <feDisplacementMap
                in="SourceGraphic"
                in2="DISPLACEMENT_MAP"
                scale={displacementScale - aberrationStep}
                xChannelSelector="R"
                yChannelSelector="B"
                result="GREEN_DISPLACED"
              />
              <feColorMatrix
                in="GREEN_DISPLACED"
                type="matrix"
                values="0 0 0 0 0
                        0 1 0 0 0
                        0 0 0 0 0
                        0 0 0 1 0"
                result="GREEN_CHANNEL"
              />

              {/* Blue channel displacement */}
              <feDisplacementMap
                in="SourceGraphic"
                in2="DISPLACEMENT_MAP"
                scale={displacementScale - aberrationStep * 2}
                xChannelSelector="R"
                yChannelSelector="B"
                result="BLUE_DISPLACED"
              />
              <feColorMatrix
                in="BLUE_DISPLACED"
                type="matrix"
                values="0 0 0 0 0
                        0 0 0 0 0
                        0 0 1 0 0
                        0 0 0 1 0"
                result="BLUE_CHANNEL"
              />

              {/* Recombine RGB channels */}
              <feBlend in="GREEN_CHANNEL" in2="BLUE_CHANNEL" mode="screen" result="GB_COMBINED" />
              <feBlend in="RED_CHANNEL" in2="GB_COMBINED" mode="screen" result="RGB_COMBINED" />
              <feGaussianBlur in="RGB_COMBINED" stdDeviation="0.25" result="ABERRATED_SOFT" />

              {/* Composite edge refraction over clean center */}
              <feComposite in="ABERRATED_SOFT" in2="EDGE_MASK" operator="in" result="EDGE_ABERRATION" />
              <feComponentTransfer in="EDGE_MASK" result="INVERTED_MASK">
                <feFuncA type="table" tableValues="1 0" />
              </feComponentTransfer>
              <feComposite in="CENTER_ORIGINAL" in2="INVERTED_MASK" operator="in" result="CENTER_CLEAN" />
              <feComposite in="EDGE_ABERRATION" in2="CENTER_CLEAN" operator="over" />
            </>
          ) : (
            <feOffset in="SourceGraphic" dx="0" dy="0" />
          )}
        </filter>
      </defs>
    </svg>
  );
}
