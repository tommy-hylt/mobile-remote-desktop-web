import React, { useRef, useState } from 'react';
import { useGesture } from '@use-gesture/react';
import { api } from '../core/api';
import './MouseOverlay.css';
import { mapClientToServer } from '../screen/layer-utils';
import type { Transform } from '../screen/types';
import type { Point } from '../core/types';

interface Props {
    transform: Transform; // We need to know map transform to place cursor visually if tracking server pos
    // Wait, the prompt says "Mouse cursor overlay... Location should be calculated in considering zooming."
    // If we want the cursor to stay at server(x,y), we need to project it.

    // Actually, standard RDP apps:
    // 1. Move cursor by dragging it relative to screen.
    // 2. Or relative movment.
    // Prompt: "If user wants to move mouse, pressing the cursor and move."
    // So we drag the cursor element.
}

export const MouseOverlay: React.FC<Props> = ({ transform }) => {
    // We track local visual position for smooth 60fps
    const [position, setPosition] = useState({ x: 100, y: 100 });

    // We should also track "Server Position" to sync?
    // Or just rely on visual position and send updates.

    const bindCursor = useGesture({
        onDrag: ({ offset: [x, y], memo = {} }) => {
            // Dragging the cursor moves it on screen.
            // We need to send mapped coordinates to server.
            setPosition({ x, y });

            // Map to server
            // We need container bounds. Assume full screen 0,0 for now or user ref.
            // ScreenViewer is full screen fixed.

            // mapClientToServer expects clientPt (x,y), transform, containerBounds
            // Bounds are 0,0, window.innerWidth, window.innerHeight
            const bounds = { x: 0, y: 0, width: window.innerWidth, height: window.innerHeight };

            const serverPt = mapClientToServer({ x, y }, transform, bounds);

            // Throttle this? api.mouseMove is fetch.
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
        onDrag: ({ delta: [dx, dy] }) => {
            // Scale scroll speed?
            api.mouseScroll({ x: 0, y: -dy * 2 }); // Up swipe = scroll down? standard touch behavior.
            // Usually swipe UP moves content UP => Scroll DOWN.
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
