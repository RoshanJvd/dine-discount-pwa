import { createContext, useContext } from 'react';
import { User, UserRole, Restaurant, Transaction } from './types';

export interface AppContextType {
  user: User | null;
  login: (role: UserRole) => void;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
  restaurants: Restaurant[];
  addRestaurant: (restaurant: Restaurant) => void;
  transactions: Transaction[];
  addTransaction: (transaction: Transaction) => void;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within a Provider');
  return context;
};