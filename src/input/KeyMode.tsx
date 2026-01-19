import React, { useState } from 'react';
import { inputApi as api } from './api';

interface Props {
    onClose: () => void;
}

export const KeyMode: React.FC<Props> = ({ onClose }) => {
    const [modifiers, setModifiers] = useState<string[]>([]);
    const [key, setKey] = useState('');

    const toggleMod = (mod: string) => {
        setModifiers(prev => prev.includes(mod)
            ? prev.filter(m => m !== mod)
            : [...prev, mod]
        );
    };

    const handleAction = async (action: 'press' | 'hold' | 'release') => {
        let keyStr = key;
        if (modifiers.length > 0 && key) {
            keyStr = [...modifiers, key].join('+');
        } else if (modifiers.length > 0 && !key) {
            keyStr = modifiers[0];
        }

        if (!keyStr) return;

        if (action === 'press') {
            await api.keyPress(keyStr);
        }
    };

    return (
        <div className="input-panel key-mode">
            <div className="modifier-row">
                {['ctrl', 'alt', 'shift', 'win'].map(mod => (
                    <button
                        key={mod}
                        onClick={() => toggleMod(mod)}
                        style={{ background: modifiers.includes(mod) ? 'cyan' : '#444' }}
                    >
                        {mod}
                    </button>
                ))}
            </div>
            <div className="key-action-row">
                <input
                    value={key}
                    onChange={e => setKey(e.target.value)}
                    placeholder="Key (e.g. a, enter)"
                />
                <button onClick={() => handleAction('press')}>Type</button>
                <button onClick={onClose}>X</button>
            </div>
        </div>
    );
};
