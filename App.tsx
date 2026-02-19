import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import RestaurantDetail from './pages/RestaurantDetail';
import Referrals from './pages/Referrals';
import Subscription from './pages/Subscription';
import Auth from './pages/Auth';
import AdminDashboard from './pages/AdminDashboard';
import VendorDashboard from './pages/VendorDashboard';
import { User, UserRole, Restaurant, Transaction } from './types';
import { MOCK_USER, MOCK_RESTAURANTS, MOCK_TRANSACTIONS } from './constants';
import { AppContext } from './context';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [restaurants, setRestaurants] = useState<Restaurant[]>(MOCK_RESTAURANTS);
  const [transactions, setTransactions] = useState<Transaction[]>(MOCK_TRANSACTIONS);

  // Initialize demo data
  useEffect(() => {
    // In a real app, verify token or session here
  }, []);

  const login = (role: UserRole) => {
    // For demo: Create a fresh copy of the mock user with the selected role
    const newUser = { ...MOCK_USER, role };
    setUser(newUser);
  };

  const logout = () => {
    setUser(null);
  };

  const updateUser = (updates: Partial<User>) => {
    if (user) {
      setUser({ ...user, ...updates });
    }
  };

  const addRestaurant = (restaurant: Restaurant) => {
    setRestaurants([restaurant, ...restaurants]);
  };

  const addTransaction = (transaction: Transaction) => {
    setTransactions([transaction, ...transactions]);
  };

  return (
    <AppContext.Provider value={{ 
      user, 
      login, 
      logout, 
      updateUser, 
      restaurants, 
      addRestaurant, 
      transactions, 
      addTransaction 
    }}>
      <Router>
        <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
          <Navigation />
          
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/restaurant/:id" element={<RestaurantDetail />} />
            
            <Route path="/login" element={<Auth mode="login" />} />
            <Route path="/signup" element={<Auth mode="signup" />} />
            
            {/* Protected Routes */}
            <Route 
              path="/referrals" 
              element={user ? <Referrals /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/subscription" 
              element={user ? <Subscription /> : <Navigate to="/login" />} 
            />
            
            <Route 
              path="/admin" 
              element={user?.role === UserRole.ADMIN ? <AdminDashboard /> : <Navigate to="/" />} 
            />
            
            <Route 
              path="/vendor" 
              element={user?.role === UserRole.VENDOR ? <VendorDashboard /> : <Navigate to="/" />} 
            />
          </Routes>
        </div>
      </Router>
    </AppContext.Provider>
  );
};

export default App;