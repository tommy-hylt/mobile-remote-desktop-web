import React from 'react';
import type { Layer } from './types';

interface Props {
    layer: Layer;
    zIndex: number;
}

export const LayerRenderer: React.FC<Props> = ({ layer, zIndex }) => {
    // We need to positions the layer relative to the CURRENT viewport.
    // The layer has a fixed area on the server.
    // The viewport is what the user *sees*.
    // But wait, the "transform" applies to the container or the layers?
    // Strategy: The container stays fixed. The layers move.

    // Actually, 'transform' from useGesture is usually delta from initial.
    // Simpler: transform is the *total* offsets.
    // But each layer needs its own position relative to that.

    // Let's assume 'transform' is applied to a parent <div className="world">.
    // Then the layers just need to be positioned relative to the world origin (0,0).
    // width/height = layer.area.width/height.
    // left = layer.area.x, top = layer.area.y.

    // If the 'world' is transformed by the gesture {x, y, scale}, then:
    // <div style={{ transform: translate(x,y) scale(scale) }}>
    //    <img src={layer.url} style={{ left: layer.x, top: layer.y }} />
    // </div>

    // This is the most robust way. All layers exist in "Server Space".
    // The user just moves the camera (the transform).

    const style: React.CSSProperties = {
        position: 'absolute',
        left: `${layer.area.x}px`,
        top: `${layer.area.y}px`,
        width: `${layer.area.width}px`,
        height: `${layer.area.height}px`,
        zIndex,
        // IDK if we need dimming. Prompt said "dim a bit".
        filter: !layer.isFresh ? 'brightness(0.6)' : 'none',
        pointerEvents: 'none', // Allow touches to pass through
    };

    return <img
        src={layer.blobUrl}
        style={style}
        alt={`Layer ${layer.id}`}
    />;
};
