import type { Rect } from '../core/types';

export interface Layer {
    id: string;
    blobUrl: string;
    area: Rect;      // The area of the server screen this image represents
    timestamp: number;
    isFresh: boolean; // True if it's the latest requested
}

export interface Viewport extends Rect {
    scale: number; // Current visual scale, though Rect width/height implies 1:1 server units usually
}

export interface Transform {
    x: number;
    y: number;
    scale: number;
}
