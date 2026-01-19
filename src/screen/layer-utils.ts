import type { Rect } from './Rect';
import type { Point } from './Point';
import type { Layer, Transform } from './types';

export const MAX_LAYERS = 4;

export function mapClientToServer(
    clientPt: Point,
    transform: Transform,
    containerBounds: Rect
): Point {
    const relX = clientPt.x - containerBounds.x;
    const relY = clientPt.y - containerBounds.y;

    return {
        x: Math.round((relX - transform.x) / transform.scale),
        y: Math.round((relY - transform.y) / transform.scale)
    };
}

export function manageLayers(currentLayers: Layer[], newLayer: Layer): Layer[] {
    const layers = [...currentLayers, newLayer];

    layers.sort((a, b) => b.timestamp - a.timestamp);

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

    const kept = new Set<string>();
    kept.add(layers[0].id);
    kept.add(layers[largestIdx].id);

    const result: Layer[] = [];
    result.push(layers[0]);
    if (layers[largestIdx].id !== layers[0].id) {
        result.push(layers[largestIdx]);
    }

    for (let i = 1; i < layers.length && result.length < MAX_LAYERS; i++) {
        if (!kept.has(layers[i].id)) {
            result.push(layers[i]);
            kept.add(layers[i].id);
        }
    }

    return result;
}
