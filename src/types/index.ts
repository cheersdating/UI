export interface User {
  id: string;
  name: string;
  age: number;
  photos: string[];
  bio: string;
  favoriteDrink: string;
  distance?: string;
}

export interface Venue {
  id: string;
  name: string;
  address: string;
  vibe: string;
  activeUsers: number;
  emoji: string;
}

export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  address: string;
  rating: string;
  priceLevel: string;
}

export interface OfferItem {
  id: string;
  emoji: string;
  name: string;
  price: string;
}

export interface Offer {
  id: string;
  from: User;
  item: OfferItem;
  message?: string;
  timestamp: string;
}
