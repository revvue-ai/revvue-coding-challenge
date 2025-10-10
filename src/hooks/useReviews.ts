import { useState, useCallback, useEffect } from 'react';
import type { Review, ReviewsQueryVariables } from '../types/review';

interface UseReviewsReturn {
  reviews: Review[];
  loading: boolean;
  error: string | null;
  hasMore: boolean;
  searchReviews: (query: string) => void;
  loadMoreReviews: () => void;
  clearError: () => void;
}

const REVIEWS_PER_PAGE = 5;

const GET_DUMMY_REVIEWS_QUERY = `
  query GetDummyReviews($limit: Int, $offset: Int) {
    dummyReviews(limit: $limit, offset: $offset) {
      count
    }
  }
`;
const mockReviews: Review[] = [
  {
    id: '1',
    content: 'This product is absolutely amazing! The quality is outstanding and it exceeded all my expectations. I would definitely recommend it to anyone looking for a reliable solution.',
    rating: 5,
    author: 'Sarah Johnson',
    date: '2024-01-15T10:30:00Z',
    product: { name: 'Premium Wireless Headphones', id: 'prod-1' },
    helpful: 24,
    verified: true
  },
  {
    id: '2',
    content: 'Good product overall, but the battery life could be better. The design is sleek and the sound quality is decent for the price point.',
    rating: 4,
    author: 'Mike Chen',
    date: '2024-01-14T15:45:00Z',
    product: { name: 'Smart Fitness Tracker', id: 'prod-2' },
    helpful: 12,
    verified: false
  },
  {
    id: '3',
    content: 'Not what I expected. The product arrived damaged and the customer service was unhelpful. Would not recommend.',
    rating: 2,
    author: 'Emily Rodriguez',
    date: '2024-01-13T09:20:00Z',
    product: { name: 'Bluetooth Speaker', id: 'prod-3' },
    helpful: 8,
    verified: true
  },
  {
    id: '4',
    content: 'Excellent value for money! The features are exactly as described and the setup was super easy. Very satisfied with this purchase.',
    rating: 5,
    author: 'David Kim',
    date: '2024-01-12T14:15:00Z',
    product: { name: 'Smart Home Hub', id: 'prod-4' },
    helpful: 18,
    verified: true
  },
  {
    id: '5',
    content: 'Average product. Nothing special but it does the job. The price is reasonable for what you get.',
    rating: 3,
    author: 'Lisa Thompson',
    date: '2024-01-11T11:30:00Z',
    product: { name: 'USB-C Charging Cable', id: 'prod-5' },
    helpful: 5,
    verified: false
  },
  {
    id: '6',
    content: 'Fantastic product! The build quality is excellent and it works exactly as advertised. Customer service was also very helpful.',
    rating: 5,
    author: 'Alex Martinez',
    date: '2024-01-10T16:20:00Z',
    product: { name: 'Gaming Mechanical Keyboard', id: 'prod-6' },
    helpful: 31,
    verified: true
  },
  {
    id: '7',
    content: 'Decent product for the price. The features are basic but functional. Setup was straightforward.',
    rating: 3,
    author: 'Jennifer Lee',
    date: '2024-01-09T13:45:00Z',
    product: { name: 'Smart Light Bulb', id: 'prod-7' },
    helpful: 7,
    verified: false
  },
  {
    id: '8',
    content: 'Love this product! The design is beautiful and the functionality is top-notch. Worth every penny.',
    rating: 5,
    author: 'Robert Wilson',
    date: '2024-01-08T11:15:00Z',
    product: { name: 'Wireless Charging Pad', id: 'prod-8' },
    helpful: 19,
    verified: true
  },
  {
    id: '9',
    content: 'Product works fine but the instructions were confusing. Had to figure out most things on my own.',
    rating: 3,
    author: 'Maria Garcia',
    date: '2024-01-07T09:30:00Z',
    product: { name: 'Smart Doorbell', id: 'prod-9' },
    helpful: 4,
    verified: false
  },
  {
    id: '10',
    content: 'Amazing quality and fast shipping! The product exceeded my expectations and I will definitely order again.',
    rating: 5,
    author: 'James Brown',
    date: '2024-01-06T14:50:00Z',
    product: { name: 'Portable Power Bank', id: 'prod-10' },
    helpful: 22,
    verified: true
  }
];

const fetchReviews = async (variables: ReviewsQueryVariables): Promise<Review[]> => {
  try {
    const apiVariables = {
      limit: variables.limit,
      offset: variables.offset
    };

    const response = await fetch('https://app.revvue.ai/graphql/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        query: GET_DUMMY_REVIEWS_QUERY,
        variables: apiVariables,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('GraphQL Error Response:', errorText);
      throw new Error(`HTTP error! status: ${response.status} - ${errorText}`);
    }

    const result = await response.json();
    
    if (result.errors) {
      console.error('GraphQL Errors:', result.errors);
      throw new Error(result.errors[0]?.message || 'GraphQL error');
    }

    const apiData = result.data?.dummyReviews;
    
    let apiReviews: any[] = [];
    if (Array.isArray(apiData)) {
      apiReviews = apiData;
    } else if (apiData && typeof apiData === 'object') {
      apiReviews = [apiData];
    } else {
      apiReviews = [];
    }
    
    const transformedReviews: Review[] = apiReviews.map((apiReview: any, index: number) => ({
      id: `api-${variables.offset || 0}-${index}`,
      content: `Review content from API (Count: ${apiReview.count || 'N/A'})`,
      rating: Math.floor(Math.random() * 5) + 1,
      author: `API User ${(variables.offset || 0) + index + 1}`,
      date: new Date().toISOString(),
      product: {
        name: `API Product ${(variables.offset || 0) + index + 1}`,
        id: `api-product-${(variables.offset || 0) + index}`
      },
      helpful: Math.floor(Math.random() * 20) + 1,
      verified: Math.random() > 0.5
    }));

    return transformedReviews;
  } catch (error) {
    console.warn('API call failed, using mock data:', error);
    const { limit = 5, offset = 0, search } = variables;
    let filteredReviews = mockReviews;
    
    if (search) {
      filteredReviews = mockReviews.filter(review => 
        review.content.toLowerCase().includes(search.toLowerCase()) ||
        review.author.toLowerCase().includes(search.toLowerCase()) ||
        review.product?.name.toLowerCase().includes(search.toLowerCase())
      );
    }
    
    return filteredReviews.slice(offset, offset + limit);
  }
};

export const useReviews = (): UseReviewsReturn => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [offset, setOffset] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const searchReviews = useCallback(async (query: string) => {
    setSearchQuery(query);
    setOffset(0);
    setHasMore(true);
    setError(null);
    setLoading(true);
    
    try {
      const { limit = 5, offset = 0 } = { limit: REVIEWS_PER_PAGE, offset: 0 };
      let filteredReviews = mockReviews;
      
      if (query.trim()) {
        filteredReviews = mockReviews.filter(review => 
          review.content.toLowerCase().includes(query.toLowerCase()) ||
          review.author.toLowerCase().includes(query.toLowerCase()) ||
          review.product?.name.toLowerCase().includes(query.toLowerCase())
        );
      }
      
      const newReviews = filteredReviews.slice(offset, offset + limit);
      setReviews(newReviews);
      setHasMore(filteredReviews.length > offset + limit);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch reviews');
      setHasMore(false);
    } finally {
      setLoading(false);
    }
  }, []);

  const loadMoreReviews = useCallback(async () => {
    if (loading || !hasMore) return;
    
    const newOffset = offset + REVIEWS_PER_PAGE;
    setOffset(newOffset);
    setLoading(true);
    
    try {
      let filteredReviews = mockReviews;
      
      if (searchQuery.trim()) {
        filteredReviews = mockReviews.filter(review => 
          review.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
          review.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
          review.product?.name.toLowerCase().includes(searchQuery.toLowerCase())
        );
      }
      
      const newReviews = filteredReviews.slice(newOffset, newOffset + REVIEWS_PER_PAGE);
      setReviews(prev => [...prev, ...newReviews]);
      setHasMore(filteredReviews.length > newOffset + REVIEWS_PER_PAGE);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch more reviews');
      setHasMore(false);
    } finally {
      setLoading(false);
    }
  }, [loading, hasMore, offset, searchQuery]);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  useEffect(() => {
    searchReviews('');
  }, [searchReviews]);

  return {
    reviews,
    loading,
    error,
    hasMore,
    searchReviews,
    loadMoreReviews,
    clearError,
  };
};
