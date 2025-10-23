export interface StoreLink {
  store: string;
  url: string;
}

export interface Game {
  id: number;
  title: string;
  heroImage: string;
  thumbnailImage: string;
  genre: string[];
  releaseDate: string;
  rating: number;
  description: string;
  review: string;
  pros: string[];
  cons: string[];
  storeLinks: StoreLink[];
  isFeatured: boolean;
  isUpcoming: boolean;
}

export interface NewsArticle {
  id: number;
  title: string;
  excerpt: string;
  imageUrl: string;
  date: string;
}

export type NotificationPosition = 'corner' | 'center';
