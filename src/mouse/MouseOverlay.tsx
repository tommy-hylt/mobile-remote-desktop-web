import React, { useState } from 'react';
import { useGesture } from '@use-gesture/react';
import { mouseApi as api } from './api';
import './MouseOverlay.css';
import { mapClientToServer } from '../screen/layer-utils';
import type { Transform } from '../screen/types';

interface Props {
    transform: Transform;
}

export const MouseOverlay: React.FC<Props> = ({ transform }) => {
    const [position, setPosition] = useState({ x: 100, y: 100 });

    const bindCursor = useGesture({
        onDrag: ({ offset: [x, y], memo = {} }) => {
            setPosition({ x, y });

            const bounds = { x: 0, y: 0, width: window.innerWidth, height: window.innerHeight };
            const serverPt = mapClientToServer({ x, y }, transform, bounds);

            api.mouseMove(serverPt);

            return memo;
        }
    }, {
        drag: { from: () => [position.x, position.y] }
    });

    const bindLeft = useGesture({
        onPointerDown: () => api.mouseButton('left', 'down'),
        onPointerUp: () => api.mouseButton('left', 'up'),
    });

    const bindRight = useGesture({
        onPointerDown: () => api.mouseButton('right', 'down'),
        onPointerUp: () => api.mouseButton('right', 'up'),
    });

    const bindScroll = useGesture({
        onDrag: ({ delta: [, dy] }) => {
            api.mouseScroll({ x: 0, y: -dy * 2 });
        }
    });

    return (
        <div className="mouse-overlay">
            <div
                className="mouse-cursor"
                style={{ left: position.x, top: position.y }}
                {...bindCursor()}
            >
                <div className="mouse-buttons">
                    <div className="mouse-dot" {...bindLeft()} />
                    <div className="mouse-dot scroll" {...bindScroll()} />
                    <div className="mouse-dot" {...bindRight()} />
                </div>
            </div>
        </div>
    );
};
