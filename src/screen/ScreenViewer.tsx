import React, { useRef, useState, useEffect } from 'react';
import { useGesture } from '@use-gesture/react';
import { useScreenLayers } from './useScreenLayers';
import { LayerRenderer } from './LayerRenderer';
import { useDebouncedCallback } from '../core/hooks/useDebounce';
import './ScreenViewer.css';
import { api } from '../core/api';
import type { ScreenSize } from '../core/types';

interface Props {
    onRef: (ref: React.RefObject<HTMLDivElement>) => void;
    onTransformChange: (t: { x: number, y: number, scale: number }) => void;
}

export const ScreenViewer: React.FC<Props> = ({ onRef, onTransformChange }) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [screenSize, setScreenSize] = useState<ScreenSize>({ width: 0, height: 0 });
    const [styles, setStyles] = useState({ x: 0, y: 0, scale: 1 });

    const { layers, fetchLayer } = useScreenLayers(screenSize);

    useEffect(() => {
        if (containerRef.current) {
            onRef(containerRef as React.RefObject<HTMLDivElement>);
        }
        api.getScreenSize().then(s => {
            setScreenSize(s);
        });
    }, []); // eslint-disable-line

    const performFetch = () => {
        if (!containerRef.current) return;

        const { width, height } = containerRef.current.getBoundingClientRect();
        const vx = Math.round(-styles.x / styles.scale);
        const vy = Math.round(-styles.y / styles.scale);
        const vw = Math.round(width / styles.scale);
        const vh = Math.round(height / styles.scale);

        fetchLayer({
            x: vx, y: vy, width: vw, height: vh
        });
    };

    const triggerFetch = useDebouncedCallback(performFetch, 300);

    const bind = useGesture({
        onDrag: ({ offset: [x, y] }) => {
            setStyles(s => ({ ...s, x, y }));
            onTransformChange({ ...styles, x, y });
        },
        onPinch: ({ offset: [s], memo }) => {
            setStyles(prev => ({ ...prev, scale: s }));
            onTransformChange({ ...styles, scale: s });
            return memo;
        },
        onDragEnd: () => triggerFetch(),
        onPinchEnd: () => triggerFetch(),
    }, {
        drag: { from: () => [styles.x, styles.y] },
        pinch: { scaleBounds: { min: 0.5, max: 5 }, from: () => [styles.scale, 0] }
    });


    return (
        <div className="screen-viewer-container" ref={containerRef} {...bind()}>
            <div
                className="screen-world"
                style={{ transform: `translate3d(${styles.x}px, ${styles.y}px, 0) scale(${styles.scale})` }}
            >
                {layers.map((l, i) => (
                    <LayerRenderer
                        key={l.id}
                        layer={l}
                        zIndex={100 - i}
                    />
                ))}
            </div>
        </div>
    );
};
