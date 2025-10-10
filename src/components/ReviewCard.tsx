import React from 'react';
import type { Review } from '../types/review';
import './ReviewCard.css';

interface ReviewCardProps {
  review: Review;
}

const ReviewCard: React.FC<ReviewCardProps> = ({ review }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <span
        key={index}
        className={`star ${index < rating ? 'filled' : 'empty'}`}
      >
        ★
      </span>
    ));
  };

  return (
    <div className="review-card">
      <div className="review-header">
        <div className="review-author">
          <h3>{review.author}</h3>
          {review.verified && <span className="verified-badge">Verified</span>}
        </div>
        <div className="review-rating">
          {renderStars(review.rating)}
        </div>
      </div>
      
      {review.product && (
        <div className="review-product">
          <span className="product-name">{review.product.name}</span>
        </div>
      )}
      
      <div className="review-content">
        <p>{review.content}</p>
      </div>
      
      <div className="review-footer">
        <span className="review-date">{formatDate(review.date)}</span>
        {review.helpful !== undefined && (
          <span className="helpful-count">
            {review.helpful} people found this helpful
          </span>
        )}
      </div>
    </div>
  );
};

export default ReviewCard;
