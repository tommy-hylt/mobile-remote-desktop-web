import { SERVER_URL } from '../server';

export const inputApi = {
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
