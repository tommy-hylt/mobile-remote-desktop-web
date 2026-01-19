import React, { useState } from 'react';
import { inputApi as api } from './api';

interface Props {
    onClose: () => void;
}

export const TextMode: React.FC<Props> = ({ onClose }) => {
    const [text, setText] = useState('');

    const handleSend = async () => {
        for (const char of text) {
            await api.keyPress(char);
        }
        setText('');
    };

    return (
        <div className="input-panel text-mode">
            <textarea
                value={text}
                onChange={e => setText(e.target.value)}
                autoFocus
            />
            <button onClick={handleSend}>Send</button>
            <button onClick={onClose}>X</button>
        </div>
    );
};
