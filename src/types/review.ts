export interface Review {
  id: string;
  content: string;
  rating: number;
  author: string;
  date: string;
  product?: {
    name: string;
    id: string;
  };
  helpful?: number;
  verified?: boolean;
}

export interface ReviewsResponse {
  dummyReviews: Review[];
}

export interface ReviewsQueryVariables {
  limit?: number;
  offset?: number;
  search?: string;
}
