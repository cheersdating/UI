import { User, Venue, Restaurant, OfferItem, Offer } from '@/types';

export const currentUser: User = {
  id: 'current-user',
  name: 'Alex',
  age: 27,
  photos: [
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&h=500&fit=crop&crop=face',
  ],
  bio: 'Coffee nerd ☕ | Sunset chaser 🌅 | Always up for good vibes',
  favoriteDrink: '🍸 Espresso Martini',
};

export const nearbyUsers: User[] = [
  {
    id: '1',
    name: 'Sofia',
    age: 25,
    photos: ['https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=500&fit=crop&crop=face'],
    bio: 'Dance floor enthusiast 💃 Wine lover',
    favoriteDrink: '🍷 Red Wine',
    distance: '2m away',
  },
  {
    id: '2',
    name: 'Marcus',
    age: 29,
    photos: ['https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=500&fit=crop&crop=face'],
    bio: 'Mixologist by hobby 🍹 Rock climber by day',
    favoriteDrink: '🥃 Old Fashioned',
    distance: '5m away',
  },
  {
    id: '3',
    name: 'Luna',
    age: 24,
    photos: ['https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=500&fit=crop&crop=face'],
    bio: 'Live music lover 🎵 Taco connoisseur 🌮',
    favoriteDrink: '🍺 Craft IPA',
    distance: '3m away',
  },
  {
    id: '4',
    name: 'James',
    age: 31,
    photos: ['https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=500&fit=crop&crop=face'],
    bio: 'Tech startup founder 🚀 Whiskey aficionado',
    favoriteDrink: '🥃 Whiskey Sour',
    distance: '8m away',
  },
  {
    id: '5',
    name: 'Aria',
    age: 26,
    photos: ['https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=500&fit=crop&crop=face'],
    bio: 'Yoga instructor 🧘‍♀️ Matcha everything 🍵',
    favoriteDrink: '🍵 Matcha Latte',
    distance: '4m away',
  },
  {
    id: '6',
    name: 'Diego',
    age: 28,
    photos: ['https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=500&fit=crop&crop=face'],
    bio: 'Photographer 📸 Exploring one city at a time',
    favoriteDrink: '🍸 Negroni',
    distance: '6m away',
  },
  {
    id: '7',
    name: 'Mia',
    age: 23,
    photos: ['https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=500&fit=crop&crop=face'],
    bio: 'Art student 🎨 Night owl 🦉 Cocktail experimenter',
    favoriteDrink: '🍹 Piña Colada',
    distance: '1m away',
  },
  {
    id: '8',
    name: 'Ethan',
    age: 30,
    photos: ['https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=400&h=500&fit=crop&crop=face'],
    bio: 'Chef by trade 👨‍🍳 Foodie by nature 🍕',
    favoriteDrink: '🍺 Belgian Ale',
    distance: '10m away',
  },
];

export const venues: Venue[] = [
  {
    id: 'v1',
    name: 'The Velvet Lounge',
    address: '123 Main St • Downtown',
    vibe: '🎵 Live Jazz',
    activeUsers: 24,
    emoji: '🎷',
  },
  {
    id: 'v2',
    name: 'Skyline Rooftop Bar',
    address: '456 High St • Midtown',
    vibe: '🌆 Rooftop Views',
    activeUsers: 38,
    emoji: '🏙️',
  },
  {
    id: 'v3',
    name: 'The Craft House',
    address: '789 Oak Ave • Arts District',
    vibe: '🍺 Craft Beer',
    activeUsers: 16,
    emoji: '🍻',
  },
  {
    id: 'v4',
    name: 'Neon Garden',
    address: '321 Elm Blvd • Eastside',
    vibe: '💃 Dancing',
    activeUsers: 52,
    emoji: '🌴',
  },
  {
    id: 'v5',
    name: 'Cozy Corner Café',
    address: '654 Pine Rd • West End',
    vibe: '☕ Chill & Coffee',
    activeUsers: 9,
    emoji: '☕',
  },
];

export const restaurants: Restaurant[] = [
  {
    id: 'r1',
    name: 'Nobu',
    cuisine: 'Japanese',
    address: '105 Hudson St',
    rating: '4.8',
    priceLevel: '$$$',
  },
  {
    id: 'r2',
    name: 'Le Bernardin',
    cuisine: 'French',
    address: '155 W 51st St',
    rating: '4.9',
    priceLevel: '$$$$',
  },
  {
    id: 'r3',
    name: 'Osteria Mozza',
    cuisine: 'Italian',
    address: '6602 Melrose Ave',
    rating: '4.7',
    priceLevel: '$$$',
  },
  {
    id: 'r4',
    name: 'Cosme',
    cuisine: 'Mexican',
    address: '35 E 21st St',
    rating: '4.6',
    priceLevel: '$$$',
  },
  {
    id: 'r5',
    name: 'The Aviary',
    cuisine: 'Cocktail Bar',
    address: '955 W Fulton Market',
    rating: '4.7',
    priceLevel: '$$$',
  },
];

export const offerItems: OfferItem[] = [
  { id: 'oi1', emoji: '🍸', name: 'Cocktail', price: '$14' },
  { id: 'oi2', emoji: '🍷', name: 'Wine', price: '$12' },
  { id: 'oi3', emoji: '🍺', name: 'Craft Beer', price: '$8' },
  { id: 'oi4', emoji: '🥃', name: 'Whiskey', price: '$15' },
  { id: 'oi5', emoji: '☕', name: 'Coffee', price: '$6' },
  { id: 'oi6', emoji: '🍹', name: 'Mocktail', price: '$10' },
  { id: 'oi7', emoji: '🌮', name: 'Tacos', price: '$12' },
  { id: 'oi8', emoji: '🍕', name: 'Pizza Slice', price: '$7' },
];

export const incomingOffers: Offer[] = [
  {
    id: 'o1',
    from: nearbyUsers[0],
    item: offerItems[0],
    message: 'Hey! You seem cool, drinks on me? 🥂',
    timestamp: '2 min ago',
  },
  {
    id: 'o2',
    from: nearbyUsers[3],
    item: offerItems[3],
    message: 'Love your vibe! Cheers? 🥃',
    timestamp: '5 min ago',
  },
  {
    id: 'o3',
    from: nearbyUsers[6],
    item: offerItems[6],
    message: 'Tacos and conversation? 🌮',
    timestamp: '12 min ago',
  },
];

export const drinkOptions = [
  '🍸 Espresso Martini',
  '🍷 Red Wine',
  '🥃 Old Fashioned',
  '🍺 Craft IPA',
  '🍹 Mojito',
  '☕ Flat White',
  '🍵 Matcha Latte',
  '🥂 Champagne',
  '🍸 Negroni',
  '🧉 Aperol Spritz',
];
