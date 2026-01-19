export interface Point {
    x: number;
    y: number;
}

export interface Size {
    width: number;
    height: number;
}

export interface Rect extends Point, Size { }

export interface ScreenSize {
    width: number;
    height: number;
}

export type MouseButton = 'left' | 'right' | 'middle';
export type MouseAction = 'down' | 'up';
