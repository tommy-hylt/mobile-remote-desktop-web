import React from 'react';
import type { Layer } from './types';

interface Props {
    layer: Layer;
    zIndex: number;
}

export const LayerRenderer: React.FC<Props> = ({ layer, zIndex }) => {
    const style: React.CSSProperties = {
        position: 'absolute',
        left: `${layer.area.x}px`,
        top: `${layer.area.y}px`,
        width: `${layer.area.width}px`,
        height: `${layer.area.height}px`,
        zIndex,
        filter: !layer.isFresh ? 'brightness(0.6)' : 'none',
        pointerEvents: 'none',
    };

    return <img
        src={layer.blobUrl}
        style={style}
        alt={`Layer ${layer.id}`}
    />;
};
