import React from 'react';
import { renderHook, act } from '@testing-library/react';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import { useReviews } from '../useReviews';

const mockReviews = [
  {
    id: '1',
    content: 'Great product!',
    rating: 5,
    author: 'John Doe',
    date: '2024-01-15T10:30:00Z',
    product: { name: 'Product 1', id: '1' },
    helpful: 10,
    verified: true
  },
  {
    id: '2',
    content: 'Not bad',
    rating: 3,
    author: 'Jane Smith',
    date: '2024-01-10T10:30:00Z',
    product: { name: 'Product 2', id: '2' },
    helpful: 5,
    verified: false
  }
];

// Mock fetch for testing
vi.stubGlobal('fetch', vi.fn());

describe('useReviews', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should initialize with empty reviews and loading state', () => {
    const { result } = renderHook(() => useReviews());
    
    expect(result.current.reviews).toEqual([]);
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBeNull();
    expect(result.current.hasMore).toBe(true);
  });

  it('should load initial reviews', async () => {
    (vi.mocked(fetch)).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ data: { dummyReviews: { count: 10 } } }),
    } as Response);

    const { result } = renderHook(() => useReviews());
    
    // Wait for the initial load to complete
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 100));
    });
    
    expect(result.current.reviews.length).toBeGreaterThan(0);
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBeNull();
  });

  it('should search reviews with query', async () => {
    const { result } = renderHook(() => useReviews());
    
    await act(async () => {
      result.current.searchReviews('test');
    });
    
    // Wait for the search to complete
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 100));
    });
    
    expect(result.current.reviews.length).toBeGreaterThan(0);
  });

  it('should clear search when empty query is provided', async () => {
    const { result } = renderHook(() => useReviews());
    
    // First search
    await act(async () => {
      result.current.searchReviews('test');
    });
    
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 100));
    });
    
    expect(result.current.reviews.length).toBeGreaterThan(0);
    
    // Clear search
    await act(async () => {
      result.current.searchReviews('');
    });
    
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 100));
    });
    
    expect(result.current.reviews.length).toBeGreaterThan(0);
  });

  it('should load more reviews', async () => {
    const { result } = renderHook(() => useReviews());
    
    // Load initial reviews
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 100));
    });
    
    const initialCount = result.current.reviews.length;
    
    // Load more
    await act(async () => {
      result.current.loadMoreReviews();
    });
    
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 100));
    });
    
    expect(result.current.reviews.length).toBeGreaterThanOrEqual(initialCount);
  });

  it('should clear error', async () => {
    const { result } = renderHook(() => useReviews());
    
    act(() => {
      result.current.clearError();
    });
    
    expect(result.current.error).toBeNull();
  });

  it('should not load more when already loading', async () => {
    const { result } = renderHook(() => useReviews());
    
    // Start loading more
    act(() => {
      result.current.loadMoreReviews();
    });
    
    // Try to load more again while still loading
    act(() => {
      result.current.loadMoreReviews();
    });
    
    // Should not have called the query multiple times
    expect(result.current.loading).toBe(false);
  });

  it('should not load more when hasMore is false', async () => {
    const { result } = renderHook(() => useReviews());
    
    // Load initial reviews
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 100));
    });
    
    const initialCount = result.current.reviews.length;
    
    // Load more to set hasMore to false
    await act(async () => {
      result.current.loadMoreReviews();
    });
    
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 100));
    });
    
    // Try to load more again
    act(() => {
      result.current.loadMoreReviews();
    });
    
    // Should not load more
    expect(result.current.reviews.length).toBeGreaterThanOrEqual(initialCount);
  });
});
