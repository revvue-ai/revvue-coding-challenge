# Reviews Dashboard

A reviews dashboard application built with React and TypeScript that fetches review data from a GraphQL API.

## Features

- Display reviews from GraphQL API (5 reviews per page)
- Review information including ratings, content, author, date, and helpfulness
- Search functionality with debounced input
- Load more reviews with pagination
- Modern responsive UI
- Error handling with user-friendly messages
- Verified review indicators

## Architecture

### Component Structure
```
src/
├── components/
│   ├── ReviewCard.tsx
│   ├── ReviewsList.tsx
│   ├── SearchBar.tsx
│   ├── ErrorBoundary.tsx
│   └── ErrorMessage.tsx
├── hooks/
│   └── useReviews.ts
├── types/
│   └── review.ts
└── test/
    └── setup.ts
```

### Technical Decisions

1. Custom hook pattern for state management
2. Component composition for modularity
3. Debounced search (300ms) for performance
4. Error boundaries for graceful error handling
5. TypeScript for type safety

## Testing

The application includes unit tests covering:

- ReviewCard component rendering and functionality
- SearchBar user interactions and debouncing
- ReviewsList loading states and pagination
- Custom hook state management

Run tests with:
```bash
npm test
```

## Getting Started

### Prerequisites
- Node.js (v20.10.0 or higher)
- npm or yarn

### Installation

1. Clone the repository
   ```bash
   git clone <repository-url>
   cd revvue-coding-challenge
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Start the development server
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run test` - Run unit tests
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

## API Integration

The application integrates with the GraphQL API at `https://app.revvue.ai/graphql/` using the `dummyReviews` query with `limit` and `offset` parameters.

## License

This project is part of the Revvue AI coding challenge.
