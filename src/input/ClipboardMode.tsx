import React, { useState, useEffect } from 'react';
import { inputApi as api } from './api';

interface Props {
    onClose: () => void;
}

export const ClipboardMode: React.FC<Props> = ({ onClose }) => {
    const [text, setText] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.getClipboard().then(t => {
            setText(t);
            setLoading(false);
        });
    }, []);

    const handleSend = async () => {
        await api.setClipboard(text);
        onClose();
    };

    return (
        <div className="input-panel clipboard-mode">
            {loading ? 'Loading...' : (
                <>
                    <textarea
                        value={text}
                        onChange={e => setText(e.target.value)}
                    />
                    <button onClick={handleSend}>Set Host Clipboard</button>
                    <button onClick={onClose}>X</button>
                </>
            )}
        </div>
    );
};
