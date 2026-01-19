import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { InputOverlay } from './InputOverlay';
import React from 'react';

// Mock API
vi.mock('../core/api', () => ({
    api: {
        getClipboard: vi.fn().mockResolvedValue('mock clipboard'),
        keyPress: vi.fn(),
        setClipboard: vi.fn()
    }
}));

describe('InputOverlay', () => {
    it('renders bubbles', () => {
        render(<InputOverlay />);
        expect(screen.getByText('A')).toBeInTheDocument();
        expect(screen.getByText('K')).toBeInTheDocument();
        expect(screen.getByText('Clip')).toBeInTheDocument();
    });

    it('opens text mode on click A', () => {
        render(<InputOverlay />);
        fireEvent.click(screen.getByText('A'));
        expect(screen.getByRole('textbox')).toBeInTheDocument();
        expect(screen.getByText('Send')).toBeInTheDocument();
    });

    it('opens key mode on click K', () => {
        render(<InputOverlay />);
        fireEvent.click(screen.getByText('K'));
        expect(screen.getByText('ctrl')).toBeInTheDocument();
        expect(screen.getByPlaceholderText(/Key/)).toBeInTheDocument();
    });
});
