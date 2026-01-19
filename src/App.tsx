import React, { useState } from 'react';
import { ScreenViewer } from './screen/ScreenViewer';
import { MouseOverlay } from './mouse/MouseOverlay';
import { InputOverlay } from './input/InputOverlay';
import type { Transform } from './screen/types';
import './index.css';

function App() {
    const [transform, setTransform] = useState<Transform>({ x: 0, y: 0, scale: 1 });

    return (
        <div className="app">
            <ScreenViewer
                onRef={() => { }} // We might not need this ref up here unless we coordinate stuff
                onTransformChange={setTransform}
            />
            <MouseOverlay transform={transform} />
            <InputOverlay />
        </div>
    );
}

export default App;
