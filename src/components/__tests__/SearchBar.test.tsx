import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import SearchBar from '../SearchBar';

describe('SearchBar', () => {
  const mockOnSearch = vi.fn();

  beforeEach(() => {
    mockOnSearch.mockClear();
  });

  it('renders search input with correct placeholder', () => {
    render(<SearchBar onSearch={mockOnSearch} />);
    
    const input = screen.getByPlaceholderText('Search reviews...');
    expect(input).toBeInTheDocument();
  });

  it('calls onSearch when form is submitted', async () => {
    const user = userEvent.setup();
    render(<SearchBar onSearch={mockOnSearch} />);
    
    const input = screen.getByPlaceholderText('Search reviews...');
    const form = input.closest('form');
    
    await user.type(input, 'test query');
    await user.click(screen.getByRole('button', { name: /search/i }));
    
    expect(mockOnSearch).toHaveBeenCalledWith('test query');
  });

  it('calls onSearch with debounced input changes', async () => {
    vi.useFakeTimers();
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    
    render(<SearchBar onSearch={mockOnSearch} />);
    
    const input = screen.getByPlaceholderText('Search reviews...');
    
    await user.type(input, 'test');
    
    // Fast-forward time to trigger debounced search
    vi.advanceTimersByTime(300);
    
    await waitFor(() => {
      expect(mockOnSearch).toHaveBeenCalledWith('test');
    });
    
    vi.useRealTimers();
  });

  it('shows clear button when input has value', async () => {
    const user = userEvent.setup();
    render(<SearchBar onSearch={mockOnSearch} />);
    
    const input = screen.getByPlaceholderText('Search reviews...');
    
    await user.type(input, 'test');
    
    const clearButton = screen.getByRole('button', { name: /clear search/i });
    expect(clearButton).toBeInTheDocument();
  });

  it('clears input and calls onSearch with empty string when clear button is clicked', async () => {
    const user = userEvent.setup();
    render(<SearchBar onSearch={mockOnSearch} />);
    
    const input = screen.getByPlaceholderText('Search reviews...');
    
    await user.type(input, 'test');
    await user.click(screen.getByRole('button', { name: /clear search/i }));
    
    expect(input).toHaveValue('');
    expect(mockOnSearch).toHaveBeenCalledWith('');
  });

  it('disables input and button when loading', () => {
    render(<SearchBar onSearch={mockOnSearch} isLoading={true} />);
    
    const input = screen.getByPlaceholderText('Search reviews...');
    const searchButton = screen.getByRole('button', { name: /search/i });
    
    expect(input).toBeDisabled();
    expect(searchButton).toBeDisabled();
  });

  it('shows loading spinner in search button when loading', () => {
    render(<SearchBar onSearch={mockOnSearch} isLoading={true} />);
    
    const searchButton = screen.getByRole('button', { name: /search/i });
    expect(searchButton).toHaveTextContent('⟳');
  });

  it('shows search icon when not loading', () => {
    render(<SearchBar onSearch={mockOnSearch} isLoading={false} />);
    
    const searchButton = screen.getByRole('button', { name: /search/i });
    expect(searchButton).toHaveTextContent('🔍');
  });

  it('uses custom placeholder when provided', () => {
    render(<SearchBar onSearch={mockOnSearch} placeholder="Custom placeholder" />);
    
    const input = screen.getByPlaceholderText('Custom placeholder');
    expect(input).toBeInTheDocument();
  });
});
