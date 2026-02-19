export enum UserRole {
  GUEST = 'guest',
  MEMBER = 'member',
  ADMIN = 'admin',
  VENDOR = 'vendor'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  subscriptionTier?: 'Free' | 'Gold' | 'Platinum';
  subscriptionStatus?: 'active' | 'inactive';
  referralCode?: string;
  referralsCount?: number;
  rewardsEarned?: number;
  points?: number;
  joinedDate?: string;
}

export interface Offer {
  id: string;
  title: string;
  description: string;
  discount: string; // e.g., "20% OFF"
  type: 'discount' | 'bogo' | 'freebie';
  terms: string;
}

export interface Restaurant {
  id: string;
  name: string;
  category: string;
  image: string;
  rating: number;
  reviewCount: number;
  location: string;
  priceRange: '$' | '$$' | '$$$' | '$$$$';
  offers: Offer[];
  isFavorite?: boolean;
}

export interface Transaction {
  id: string;
  transactionNumber: string;
  userId: string;
  restaurantId: string;
  restaurantName: string;
  offerTitle: string;
  date: string;
  status: 'pending' | 'completed' | 'rejected';
  amountSaved?: number;
}

export interface DashboardStats {
  totalMembers: number;
  activeSubscriptions: number;
  totalTransactions: number;
  revenue: number;
}
