import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import ReviewCard from '../ReviewCard';
import type { Review } from '../../types/review';

const mockReview: Review = {
  id: '1',
  content: 'This is a great product! I love it.',
  rating: 5,
  author: 'John Doe',
  date: '2024-01-15T10:30:00Z',
  product: {
    name: 'Amazing Product',
    id: 'product-1'
  },
  helpful: 12,
  verified: true
};

describe('ReviewCard', () => {
  it('renders review information correctly', () => {
    render(<ReviewCard review={mockReview} />);
    
    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('This is a great product! I love it.')).toBeInTheDocument();
    expect(screen.getByText('Amazing Product')).toBeInTheDocument();
    expect(screen.getByText('Verified')).toBeInTheDocument();
    expect(screen.getByText('12 people found this helpful')).toBeInTheDocument();
  });

  it('renders correct number of filled stars', () => {
    render(<ReviewCard review={mockReview} />);
    
    const stars = screen.getAllByText('★');
    expect(stars).toHaveLength(5);
    
    // Check that first 5 stars are filled (rating is 5)
    stars.forEach((star, index) => {
      if (index < mockReview.rating) {
        expect(star).toHaveClass('filled');
      } else {
        expect(star).toHaveClass('empty');
      }
    });
  });

  it('formats date correctly', () => {
    render(<ReviewCard review={mockReview} />);
    
    // The date should be formatted as a readable date
    expect(screen.getByText(/January 15, 2024/)).toBeInTheDocument();
  });

  it('handles review without optional fields', () => {
    const minimalReview: Review = {
      id: '2',
      content: 'Basic review',
      rating: 3,
      author: 'Jane Smith',
      date: '2024-01-10T10:30:00Z'
    };

    render(<ReviewCard review={minimalReview} />);
    
    expect(screen.getByText('Jane Smith')).toBeInTheDocument();
    expect(screen.getByText('Basic review')).toBeInTheDocument();
    expect(screen.queryByText('Verified')).not.toBeInTheDocument();
    expect(screen.queryByText(/people found this helpful/)).not.toBeInTheDocument();
  });

  it('renders correct stars for different ratings', () => {
    const threeStarReview: Review = {
      ...mockReview,
      rating: 3
    };

    render(<ReviewCard review={threeStarReview} />);
    
    const stars = screen.getAllByText('★');
    expect(stars).toHaveLength(5);
    
    // First 3 stars should be filled, last 2 should be empty
    stars.forEach((star, index) => {
      if (index < 3) {
        expect(star).toHaveClass('filled');
      } else {
        expect(star).toHaveClass('empty');
      }
    });
  });
});
