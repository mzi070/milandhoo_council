'use client';

import dynamic from 'next/dynamic';
import { useMemo } from 'react';

// Leaflet must be loaded client-side only
const MapWithNoSSR = dynamic(() => import('./LeafletMap'), { ssr: false });

export function IslandMap() {
  return (
    <div className="w-full h-80 rounded-2xl overflow-hidden border border-[--border] shadow-md">
      <MapWithNoSSR />
    </div>
  );
}
