import { SERVER_URL } from './constants';
import type { Point, ScreenSize } from './types';

export const api = {
    getScreenSize: async (): Promise<ScreenSize> => {
        const res = await fetch(`${SERVER_URL}/screen-size`);
        return res.json();
    },

    getCapture: async (area?: string, lastHash?: string): Promise<{ blob: Blob | null, nextHash: string | null }> => {
        const url = new URL(`${SERVER_URL}/capture`);
        if (area) url.searchParams.append('area', area);

        const headers: HeadersInit = {};
        if (lastHash) headers['Last-Hash'] = lastHash;

        const res = await fetch(url.toString(), { headers });
        const nextHash = res.headers.get('Next-Hash');

        if (res.status === 204) {
            return { blob: null, nextHash };
        }

        return { blob: await res.blob(), nextHash };
    },

    mouseMove: (pos: Point) => {
        return fetch(`${SERVER_URL}/mouse/move`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(pos)
        });
    },

    mouseButton: (button: string, action: string) => {
        return fetch(`${SERVER_URL}/mouse/${button}/${action}`, { method: 'POST' });
    },

    mouseScroll: (delta: Point) => {
        return fetch(`${SERVER_URL}/mouse/scroll`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(delta)
        });
    },

    keyPress: (key: string) => {
        return fetch(`${SERVER_URL}/key/${encodeURIComponent(key)}`, { method: 'POST' });
    },

    getClipboard: async (): Promise<string> => {
        const res = await fetch(`${SERVER_URL}/clipboard`);
        const data = await res.json();
        return data.text;
    },

    setClipboard: (text: string) => {
        return fetch(`${SERVER_URL}/clipboard`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text })
        });
    }
};
