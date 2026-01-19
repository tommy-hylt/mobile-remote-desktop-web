import { describe, it, expect } from 'vitest';
import { mapClientToServer } from './layer-utils';
import type { Transform } from './types';
import type { Rect } from '../core/types';

describe('screen/layer-utils', () => {
    // container is 0,0 1000x1000
    const container: Rect = { x: 0, y: 0, width: 1000, height: 1000 };

    it('maps client point at identity transform', () => {
        const transform: Transform = { x: 0, y: 0, scale: 1 };
        // Click at 50,50
        const pt = mapClientToServer({ x: 50, y: 50 }, transform, container);
        expect(pt).toEqual({ x: 50, y: 50 });
    });

    it('maps client point with zoom', () => {
        // Zoomed 2x, no pan
        // Visual 100px from left = 50px server
        const transform: Transform = { x: 0, y: 0, scale: 2 };
        const pt = mapClientToServer({ x: 100, y: 100 }, transform, container);
        expect(pt).toEqual({ x: 50, y: 50 });
    });

    it('maps client point with pan', () => {
        // Panned -100px (user looked right, so content moved left)
        // Click at 0,0 relative to container
        // Server X = (VisualX - TranslateX) / Scale
        // Server X = (0 - (-100)) / 1 = 100
        const transform: Transform = { x: -100, y: 0, scale: 1 };
        const pt = mapClientToServer({ x: 0, y: 0 }, transform, container);
        expect(pt).toEqual({ x: 100, y: 0 });
    });

    it('maps client point with pan and zoom', () => {
        // Panned -100px, Scaled 2x
        // Click at 50px visual
        // ServerX = (50 - (-100)) / 2 = 150 / 2 = 75
        const transform: Transform = { x: -100, y: 0, scale: 2 };
        const pt = mapClientToServer({ x: 50, y: 0 }, transform, container);
        expect(pt).toEqual({ x: 75, y: 0 });
    });
});
