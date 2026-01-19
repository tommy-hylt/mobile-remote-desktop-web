import { SERVER_URL } from '../server';
import type { Size } from './Size';

export const screenApi = {
    getScreenSize: async (): Promise<Size> => {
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
    }
};
