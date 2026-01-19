import type { Rect, Point } from '../core/types';
import type { Layer, Transform } from './types';

export const MAX_LAYERS = 4;

export function mapClientToServer(
    clientPt: Point,
    transform: Transform,
    containerBounds: Rect
): Point {
    // Client (Screen px) -> Relative to Container -> Remove Pan/Zoom -> Server Coords
    // The container displays a "window" into the server space.
    // VisualX = (ServerX - ViewportX) * Scale
    // => ServerX = ViewportX + (VisualX / Scale)

    // Actually, 'transform' usually represents the CSS translate/scale.
    // If we assume the container is looking at (0,0) initially, then:
    // VisualX = ServerX * Scale + TranslateX
    // => ServerX = (VisualX - TranslateX) / Scale

    // Adjust for container offset on page
    const relX = clientPt.x - containerBounds.x;
    const relY = clientPt.y - containerBounds.y;

    return {
        x: Math.round((relX - transform.x) / transform.scale),
        y: Math.round((relY - transform.y) / transform.scale)
    };
}

export function manageLayers(currentLayers: Layer[], newLayer: Layer): Layer[] {
    // 1. Add new layer
    const layers = [...currentLayers, newLayer];

    // 2. Sort/Filter logic could go here, but prompt asked for simple management
    // Strategy: Keep newest, keep broadest.

    // Sort by timestamp desc
    layers.sort((a, b) => b.timestamp - a.timestamp);

    // Always keep the largest area layer (as fallback)
    // Find index of largest area
    let largestIdx = 0;
    let maxArea = 0;
    layers.forEach((l, i) => {
        const area = l.area.width * l.area.height;
        if (area > maxArea) {
            maxArea = area;
            largestIdx = i;
        }
    });

    if (layers.length <= MAX_LAYERS) return layers;

    // Evict logic:
    // Keep indices: [0] (newest), [largestIdx] (fallback)
    // Remove others from end
    const kept = new Set<string>();
    kept.add(layers[0].id);
    kept.add(layers[largestIdx].id);

    // Fill rest with next newest
    const result: Layer[] = [];
    // Add priority ones first
    result.push(layers[0]);
    if (layers[largestIdx].id !== layers[0].id) {
        result.push(layers[largestIdx]);
    }

    // Fill until MAX
    for (let i = 1; i < layers.length && result.length < MAX_LAYERS; i++) {
        if (!kept.has(layers[i].id)) {
            result.push(layers[i]);
            kept.add(layers[i].id);
        }
    }

    // Revoke URLs for evicted layers? 
    // Caller handles revocation by diffing, or we return { nextLayers, evictedIds }
    // For simplicity, React state usually handles this via useEffect or we rely on Garbage Collection (though Blob URLs need explicit revoke)
    return result;
}
