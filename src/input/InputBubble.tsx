import React from 'react';

interface Props {
    label: string;
    active?: boolean;
    onClick: () => void;
}

export const InputBubble: React.FC<Props> = ({ label, active, onClick }) => (
    <button
        className={`input-bubble ${active ? 'active' : ''}`}
        onClick={onClick}
    >
        {label}
    </button>
);
