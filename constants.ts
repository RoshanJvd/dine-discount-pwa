import { Restaurant, User, UserRole, Transaction } from './types';

// --- Restaurants ---
const RESTAURANT_IMAGES = [
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
  'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80',
  'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80',
  'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800&q=80',
  'https://images.unsplash.com/photo-1550966871-3ed3c6227b3c?w=800&q=80',
  'https://images.unsplash.com/photo-1579027989536-b7b1f875659b?w=800&q=80',
  'https://images.unsplash.com/photo-1544148103-0773bf10d330?w=800&q=80',
  'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80'
];

export const MOCK_RESTAURANTS: Restaurant[] = [
  {
    id: 'r1', name: 'The Golden Spoon', category: 'Fine Dining', image: RESTAURANT_IMAGES[0], rating: 4.8, reviewCount: 342, location: 'Downtown', priceRange: '$$$',
    offers: [{ id: 'o1', title: 'Chef\'s Special', description: '20% off total bill.', discount: '20%', type: 'discount', terms: 'Mon-Thu' }]
  },
  {
    id: 'r2', name: 'Burger & Brew', category: 'American', image: RESTAURANT_IMAGES[1], rating: 4.5, reviewCount: 890, location: 'Westside', priceRange: '$$',
    offers: [{ id: 'o2', title: 'BOGO Burgers', description: 'Buy one get one free.', discount: 'BOGO', type: 'bogo', terms: 'Weekends' }]
  },
  {
    id: 'r3', name: 'Sakura Sushi', category: 'Japanese', image: RESTAURANT_IMAGES[2], rating: 4.9, reviewCount: 120, location: 'Uptown', priceRange: '$$$$',
    offers: [{ id: 'o3', title: 'Omakase Deal', description: '15% off Omakase.', discount: '15%', type: 'discount', terms: 'Reservation req' }]
  },
  {
    id: 'r4', name: 'Pasta Fresca', category: 'Italian', image: RESTAURANT_IMAGES[3], rating: 4.2, reviewCount: 210, location: 'North End', priceRange: '$$',
    offers: [{ id: 'o4', title: 'Family Feast', description: 'Free dessert w/ platter.', discount: 'FREE', type: 'freebie', terms: 'Dine-in' }]
  },
  {
    id: 'r5', name: 'Taco Haven', category: 'Mexican', image: RESTAURANT_IMAGES[4], rating: 4.6, reviewCount: 560, location: 'Southside', priceRange: '$',
    offers: [{ id: 'o5', title: 'Taco Tuesday', description: '$1 Tacos all day.', discount: 'SPECIAL', type: 'discount', terms: 'Tuesdays' }]
  },
  {
    id: 'r6', name: 'Spice Route', category: 'Indian', image: RESTAURANT_IMAGES[5], rating: 4.7, reviewCount: 150, location: 'Downtown', priceRange: '$$',
    offers: [{ id: 'o6', title: 'Curry Night', description: 'Free Naan with Curry.', discount: 'FREE', type: 'freebie', terms: 'Wednesdays' }]
  },
  {
    id: 'r7', name: 'Green Garden', category: 'Vegan', image: RESTAURANT_IMAGES[6], rating: 4.4, reviewCount: 88, location: 'Arts District', priceRange: '$$',
    offers: [{ id: 'o7', title: 'Healthy Lunch', description: '10% off lunch bowls.', discount: '10%', type: 'discount', terms: '11am-2pm' }]
  },
  {
    id: 'r8', name: 'Ocean Catch', category: 'Seafood', image: RESTAURANT_IMAGES[7], rating: 4.6, reviewCount: 230, location: 'Harbor', priceRange: '$$$',
    offers: [{ id: 'o8', title: 'Oyster Hour', description: '$1 Oysters.', discount: 'SPECIAL', type: 'discount', terms: '4pm-6pm' }]
  },
  {
    id: 'r9', name: 'Bangkok Street', category: 'Thai', image: RESTAURANT_IMAGES[0], rating: 4.3, reviewCount: 410, location: 'Westside', priceRange: '$',
    offers: [{ id: 'o9', title: 'Pad Thai Deal', description: 'BOGO Pad Thai.', discount: 'BOGO', type: 'bogo', terms: 'Takeout only' }]
  },
  {
    id: 'r10', name: 'Le Petit Bistro', category: 'French', image: RESTAURANT_IMAGES[3], rating: 4.8, reviewCount: 190, location: 'Uptown', priceRange: '$$$',
    offers: [{ id: 'o10', title: 'Wine Pairing', description: 'Half price wine bottle.', discount: '50%', type: 'discount', terms: 'With 2 entrees' }]
  },
  {
    id: 'r11', name: 'Smokehouse BBQ', category: 'American', image: RESTAURANT_IMAGES[1], rating: 4.7, reviewCount: 600, location: 'Suburbs', priceRange: '$$',
    offers: [{ id: 'o11', title: 'Rib Fest', description: 'All you can eat ribs $25.', discount: 'SPECIAL', type: 'discount', terms: 'Fridays' }]
  },
  {
    id: 'r12', name: 'Mama Mia', category: 'Italian', image: RESTAURANT_IMAGES[3], rating: 4.1, reviewCount: 150, location: 'Suburbs', priceRange: '$$',
    offers: [{ id: 'o12', title: 'Kids Eat Free', description: 'One free kids meal.', discount: 'FREE', type: 'freebie', terms: 'Sundays' }]
  },
  {
    id: 'r13', name: 'Dim Sum Palace', category: 'Chinese', image: RESTAURANT_IMAGES[2], rating: 4.5, reviewCount: 300, location: 'Chinatown', priceRange: '$$',
    offers: [{ id: 'o13', title: 'Morning Tea', description: '20% off before 11am.', discount: '20%', type: 'discount', terms: 'Daily' }]
  },
  {
    id: 'r14', name: 'El Camino', category: 'Mexican', image: RESTAURANT_IMAGES[4], rating: 4.4, reviewCount: 220, location: 'Downtown', priceRange: '$$',
    offers: [{ id: 'o14', title: 'Margarita Monday', description: '2-for-1 Margaritas.', discount: 'BOGO', type: 'bogo', terms: 'Mondays' }]
  },
  {
    id: 'r15', name: 'The Steakhouse', category: 'Fine Dining', image: RESTAURANT_IMAGES[7], rating: 4.9, reviewCount: 500, location: 'Financial District', priceRange: '$$$$',
    offers: [{ id: 'o15', title: 'Business Lunch', description: '3-course menu $45.', discount: 'SPECIAL', type: 'discount', terms: 'Mon-Fri' }]
  },
  {
    id: 'r16', name: 'Brew & Bean', category: 'Cafe', image: RESTAURANT_IMAGES[6], rating: 4.6, reviewCount: 180, location: 'University', priceRange: '$',
    offers: [{ id: 'o16', title: 'Study Break', description: 'Free pastry with coffee.', discount: 'FREE', type: 'freebie', terms: 'Students only' }]
  },
  {
    id: 'r17', name: 'Pizza Planet', category: 'Italian', image: RESTAURANT_IMAGES[1], rating: 4.0, reviewCount: 400, location: 'Westside', priceRange: '$',
    offers: [{ id: 'o17', title: 'Large Pizza Deal', description: '$12 Large Pepperoni.', discount: 'SPECIAL', type: 'discount', terms: 'Pickup only' }]
  },
  {
    id: 'r18', name: 'Sushi Go', category: 'Japanese', image: RESTAURANT_IMAGES[2], rating: 4.3, reviewCount: 150, location: 'Mall', priceRange: '$$',
    offers: [{ id: 'o18', title: 'Roll Combo', description: '3 rolls for $15.', discount: 'SPECIAL', type: 'discount', terms: 'Lunch only' }]
  },
  {
    id: 'r19', name: 'The Vegan Joint', category: 'Vegan', image: RESTAURANT_IMAGES[6], rating: 4.5, reviewCount: 110, location: 'Eastside', priceRange: '$$',
    offers: [{ id: 'o19', title: 'Smoothie Deal', description: 'Half price smoothies.', discount: '50%', type: 'discount', terms: 'After 2pm' }]
  },
  {
    id: 'r20', name: 'Curry House', category: 'Indian', image: RESTAURANT_IMAGES[5], rating: 4.2, reviewCount: 90, location: 'North End', priceRange: '$$',
    offers: [{ id: 'o20', title: 'Thali Special', description: 'Unlimited Thali refills.', discount: 'SPECIAL', type: 'discount', terms: 'Lunch' }]
  }
];

// --- Users Generation ---
const firstNames = ['James', 'Mary', 'Robert', 'Patricia', 'John', 'Jennifer', 'Michael', 'Linda', 'David', 'Elizabeth', 'William', 'Barbara', 'Richard', 'Susan', 'Joseph', 'Jessica', 'Thomas', 'Sarah', 'Charles', 'Karen'];
const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez'];

const generateUsers = (count: number): User[] => {
  const users: User[] = [];
  for (let i = 0; i < count; i++) {
    const fn = firstNames[Math.floor(Math.random() * firstNames.length)];
    const ln = lastNames[Math.floor(Math.random() * lastNames.length)];
    const tierRandom = Math.random();
    const tier = tierRandom > 0.8 ? 'Platinum' : tierRandom > 0.4 ? 'Gold' : 'Free';
    const status = Math.random() > 0.1 ? 'active' : 'inactive'; // 90% active
    const referrals = Math.floor(Math.random() * 12);
    // 1 reward for every 5 referrals
    const rewards = Math.floor(referrals / 5);
    
    // Join date within last year
    const date = new Date();
    date.setDate(date.getDate() - Math.floor(Math.random() * 365));

    users.push({
      id: `u${i + 1}`,
      name: `${fn} ${ln}`,
      email: `${fn.toLowerCase()}.${ln.toLowerCase()}${i}@example.com`,
      role: UserRole.MEMBER,
      avatar: `https://i.pravatar.cc/150?u=${i}`,
      subscriptionTier: tier,
      subscriptionStatus: status,
      referralCode: `${fn.toUpperCase()}${2023 + i}`,
      referralsCount: referrals,
      rewardsEarned: rewards,
      points: referrals * 150 + Math.floor(Math.random() * 500),
      joinedDate: date.toISOString().split('T')[0]
    });
  }
  return users;
};

export const MOCK_USERS = generateUsers(50);

// Set specific demo user
export const MOCK_USER: User = {
  ...MOCK_USERS[0],
  id: 'u1',
  name: 'Alex Johnson',
  email: 'alex@example.com',
  role: UserRole.MEMBER,
  subscriptionTier: 'Gold',
  subscriptionStatus: 'active',
  referralCode: 'ALEX2025',
  referralsCount: 7,
  rewardsEarned: 1, // 7/5 = 1.4 -> 1 reward
  points: 1250,
  joinedDate: '2023-01-15'
};

// Replace the first generated user with our demo user so stats align
MOCK_USERS[0] = MOCK_USER;

// --- Transactions Generation ---
const generateTransactions = (count: number): Transaction[] => {
  const txs: Transaction[] = [];
  for (let i = 0; i < count; i++) {
    const user = MOCK_USERS[Math.floor(Math.random() * MOCK_USERS.length)];
    const restaurant = MOCK_RESTAURANTS[Math.floor(Math.random() * MOCK_RESTAURANTS.length)];
    const offer = restaurant.offers[0];
    
    // Random date in last 3 months
    const date = new Date();
    date.setDate(date.getDate() - Math.floor(Math.random() * 90));

    const statusRandom = Math.random();
    const status = statusRandom > 0.2 ? 'completed' : statusRandom > 0.1 ? 'pending' : 'rejected';
    
    // Random transaction ID like TX-9823-ABCD
    const txId = `TX-${1000 + i}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;

    txs.push({
      id: `t${i}`,
      transactionNumber: txId,
      userId: user.id,
      restaurantId: restaurant.id,
      restaurantName: restaurant.name,
      offerTitle: offer.title,
      date: date.toISOString().split('T')[0],
      status: status,
      amountSaved: status === 'completed' ? Math.floor(Math.random() * 20) + 5 : 0
    });
  }
  return txs.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

export const MOCK_TRANSACTIONS = generateTransactions(150);
