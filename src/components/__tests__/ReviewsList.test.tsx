import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import ReviewsList from '../ReviewsList';
import type { Review } from '../../types/review';

const mockReviews: Review[] = [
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

describe('ReviewsList', () => {
  const mockOnLoadMore = vi.fn();

  beforeEach(() => {
    mockOnLoadMore.mockClear();
  });

  it('renders list of reviews', () => {
    render(<ReviewsList reviews={mockReviews} />);
    
    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('Jane Smith')).toBeInTheDocument();
    expect(screen.getByText('Great product!')).toBeInTheDocument();
    expect(screen.getByText('Not bad')).toBeInTheDocument();
  });

  it('shows loading state when loading and no reviews', () => {
    render(<ReviewsList reviews={[]} isLoading={true} />);
    
    expect(screen.getByText('Loading reviews...')).toBeInTheDocument();
    expect(screen.getByRole('status', { hidden: true })).toBeInTheDocument(); // loading spinner
  });

  it('shows empty state when no reviews and not loading', () => {
    render(<ReviewsList reviews={[]} isLoading={false} />);
    
    expect(screen.getByText('No reviews found')).toBeInTheDocument();
    expect(screen.getByText('No reviews available at the moment')).toBeInTheDocument();
  });

  it('shows search results header when search query is provided', () => {
    render(
      <ReviewsList 
        reviews={mockReviews} 
        searchQuery="test query" 
      />
    );
    
    expect(screen.getByText('2 reviews found for "test query"')).toBeInTheDocument();
  });

  it('shows singular form for single review in search results', () => {
    const singleReview = [mockReviews[0]];
    
    render(
      <ReviewsList 
        reviews={singleReview} 
        searchQuery="test query" 
      />
    );
    
    expect(screen.getByText('1 review found for "test query"')).toBeInTheDocument();
  });

  it('shows load more button when hasMore is true', () => {
    render(
      <ReviewsList 
        reviews={mockReviews} 
        hasMore={true} 
        onLoadMore={mockOnLoadMore} 
      />
    );
    
    const loadMoreButton = screen.getByText('Load More Reviews');
    expect(loadMoreButton).toBeInTheDocument();
  });

  it('calls onLoadMore when load more button is clicked', () => {
    render(
      <ReviewsList 
        reviews={mockReviews} 
        hasMore={true} 
        onLoadMore={mockOnLoadMore} 
      />
    );
    
    const loadMoreButton = screen.getByText('Load More Reviews');
    fireEvent.click(loadMoreButton);
    
    expect(mockOnLoadMore).toHaveBeenCalledTimes(1);
  });

  it('disables load more button when loading', () => {
    render(
      <ReviewsList 
        reviews={mockReviews} 
        hasMore={true} 
        onLoadMore={mockOnLoadMore}
        isLoading={true}
      />
    );
    
    const loadMoreButton = screen.getByText('Loading more...');
    expect(loadMoreButton).toBeDisabled();
  });

  it('does not show load more button when hasMore is false', () => {
    render(
      <ReviewsList 
        reviews={mockReviews} 
        hasMore={false} 
        onLoadMore={mockOnLoadMore} 
      />
    );
    
    expect(screen.queryByText('Load More Reviews')).not.toBeInTheDocument();
  });

  it('shows empty state with search query when no results found', () => {
    render(
      <ReviewsList 
        reviews={[]} 
        searchQuery="nonexistent" 
        isLoading={false}
      />
    );
    
    expect(screen.getByText('No reviews found')).toBeInTheDocument();
    expect(screen.getByText('No reviews match your search for "nonexistent"')).toBeInTheDocument();
  });
});
