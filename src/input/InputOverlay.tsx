import React, { useState } from 'react';
import { InputBubble } from './InputBubble';
import { TextMode } from './TextMode';
import { KeyMode } from './KeyMode';
import { ClipboardMode } from './ClipboardMode';
import './InputOverlay.css';

export const InputOverlay: React.FC = () => {
    const [mode, setMode] = useState<'none' | 'text' | 'key' | 'clip'>('none');

    const toggle = (m: 'text' | 'key' | 'clip') => {
        setMode(prev => prev === m ? 'none' : m);
    };

    return (
        <div className="input-overlay-container">
            <InputBubble
                label="Clip"
                active={mode === 'clip'}
                onClick={() => toggle('clip')}
            />
            <InputBubble
                label="K"
                active={mode === 'key'}
                onClick={() => toggle('key')}
            />
            <InputBubble
                label="A"
                active={mode === 'text'}
                onClick={() => toggle('text')}
            />

            {mode === 'text' && <TextMode onClose={() => setMode('none')} />}
            {mode === 'key' && <KeyMode onClose={() => setMode('none')} />}
            {mode === 'clip' && <ClipboardMode onClose={() => setMode('none')} />}
        </div>
    );
};
