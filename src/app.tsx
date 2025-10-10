import React from 'react';
import { useReviews } from './hooks/useReviews';
import SearchBar from './components/SearchBar';
import ReviewsList from './components/ReviewsList';
import ErrorMessage from './components/ErrorMessage';
import ErrorBoundary from './components/ErrorBoundary';
import './app.css';

const ReviewsDashboard: React.FC = () => {
  const {
    reviews,
    loading,
    error,
    hasMore,
    searchReviews,
    loadMoreReviews,
    clearError,
  } = useReviews();

  return (
    <div className="app">
      <header className="app-header">
        <h1>Reviews Dashboard</h1>
        <p>Discover what customers are saying about products</p>
      </header>
      
      <main className="app-main">
        <SearchBar 
          onSearch={searchReviews}
          isLoading={loading}
        />
        
        {error && (
          <ErrorMessage
            message={error}
            onDismiss={clearError}
            retry={() => searchReviews('')}
          />
        )}
        
        <ReviewsList
          reviews={reviews}
          isLoading={loading}
          hasMore={hasMore}
          onLoadMore={loadMoreReviews}
        />
      </main>
    </div>
  );
};

function App() {
  return (
    <ErrorBoundary>
      <ReviewsDashboard />
    </ErrorBoundary>
  );
}

export default App;
