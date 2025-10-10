import { gql } from '@apollo/client';

export const GET_DUMMY_REVIEWS = gql`
  query GetDummyReviews($limit: Int, $offset: Int, $search: String) {
    dummyReviews(limit: $limit, offset: $offset, search: $search) {
      id
      content
      rating
      author
      date
      product {
        name
        id
      }
      helpful
      verified
    }
  }
`;
