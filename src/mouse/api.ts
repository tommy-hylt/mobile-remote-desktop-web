import { SERVER_URL } from '../server';
import type { Point } from '../screen/Point';
import type { Button } from './Button';
import type { Action } from './Action';

export const mouseApi = {
    mouseMove: (pos: Point) => {
        return fetch(`${SERVER_URL}/mouse/move`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(pos)
        });
    },

    mouseButton: (button: Button, action: Action) => {
        return fetch(`${SERVER_URL}/mouse/${button}/${action}`, { method: 'POST' });
    },

    mouseScroll: (delta: Point) => {
        return fetch(`${SERVER_URL}/mouse/scroll`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(delta)
        });
    }
};
