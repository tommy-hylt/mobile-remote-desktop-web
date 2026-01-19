import { useState, useEffect, useRef } from 'react';
import { api } from '../core/api';
import type { Layer } from './types';
import { manageLayers } from './layer-utils';
import type { Rect } from '../core/types';

export function useScreenLayers(
    serverSize: { width: number, height: number }
) {
    const [layers, setLayers] = useState<Layer[]>([]);
    const [loading, setLoading] = useState(false);
    const mounted = useRef(true);

    // Initial Full Screen Load
    useEffect(() => {
        if (serverSize.width > 0) {
            fetchLayer(null); // Full screen
        }
        return () => { mounted.current = false; };
    }, [serverSize.width]);

    const fetchLayer = async (targetArea: Rect | null) => {
        if (loading) return; // Simple throttle
        setLoading(true);

        try {
            const areaStr = targetArea
                ? `${targetArea.x},${targetArea.y},${targetArea.width},${targetArea.height}`
                : undefined;

            // as the area changes, so hash won't match anyway.
            const { blob } = await api.getCapture(areaStr);

            if (blob) {
                const url = URL.createObjectURL(blob);
                const newLayer: Layer = {
                    id: Math.random().toString(36).slice(2),
                    blobUrl: url,
                    area: targetArea || { x: 0, y: 0, width: serverSize.width, height: serverSize.height },
                    timestamp: Date.now(),
                    isFresh: true
                };

                setLayers(prev => {
                    // Cleanup old layers logic (revoke URLs) handled by side effect or manually?
                    // For now, let's just use the utils. 
                    // Ideally we capture the "to be deleted" ones.
                    const next = manageLayers(prev, newLayer);

                    // Revoke URLs of layers not in 'next'
                    const nextIds = new Set(next.map(l => l.id));
                    prev.forEach(l => {
                        if (!nextIds.has(l.id)) URL.revokeObjectURL(l.blobUrl);
                    });

                    return next;
                });
            }
        } catch (e) {
            console.error("Fetch capture failed", e);
        } finally {
            if (mounted.current) setLoading(false);
        }
    };

    return { layers, fetchLayer, loading };
}
