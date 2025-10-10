import React from 'react';
import type { Review } from '../types/review';
import ReviewCard from './ReviewCard';
import './ReviewsList.css';

interface ReviewsListProps {
  reviews: Review[];
  isLoading?: boolean;
  hasMore?: boolean;
  onLoadMore?: () => void;
  searchQuery?: string;
}

const ReviewsList: React.FC<ReviewsListProps> = ({
  reviews,
  isLoading = false,
  hasMore = false,
  onLoadMore,
  searchQuery
}) => {
  if (isLoading && reviews.length === 0) {
    return (
      <div className="reviews-list">
        <div className="loading-state">
          <div className="loading-spinner"></div>
          <p>Loading reviews...</p>
        </div>
      </div>
    );
  }

  if (reviews.length === 0 && !isLoading) {
    return (
      <div className="reviews-list">
        <div className="empty-state">
          <div className="empty-icon">📝</div>
          <h3>No reviews found</h3>
          <p>
            {searchQuery 
              ? `No reviews match your search for "${searchQuery}"`
              : 'No reviews available at the moment'
            }
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="reviews-list">
      {searchQuery && (
        <div className="search-results-header">
          <h2>
            {reviews.length} review{reviews.length !== 1 ? 's' : ''} found for "{searchQuery}"
          </h2>
        </div>
      )}
      
      <div className="reviews-grid">
        {reviews.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </div>
      
      {hasMore && (
        <div className="load-more-container">
          <button
            onClick={onLoadMore}
            disabled={isLoading}
            className="load-more-button"
          >
            {isLoading ? (
              <>
                <div className="button-spinner"></div>
                Loading more...
              </>
            ) : (
              'Load More Reviews'
            )}
          </button>
        </div>
      )}
    </div>
  );
};

export default ReviewsList;
