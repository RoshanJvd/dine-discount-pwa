import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Icons } from '../components/Icons';
import { useAppContext } from '../context';
import { getGeminiRecommendation } from '../services/geminiService';
import { UserRole } from '../types';

const Home: React.FC = () => {
  const { user, restaurants } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  
  // AI State
  const [aiModalOpen, setAiModalOpen] = useState(false);
  const [aiQuery, setAiQuery] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isThinking, setIsThinking] = useState(false);

  const categories = ['All', 'Fine Dining', 'American', 'Japanese', 'Italian', 'Mexican', 'Vegan'];

  const filteredRestaurants = restaurants.filter(r => {
    const matchesSearch = r.name.toLowerCase().includes(searchTerm.toLowerCase()) || r.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || r.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleFavorite = (e: React.MouseEvent, id: string) => {
    e.preventDefault(); 
    e.stopPropagation();
    const newFavs = new Set(favorites);
    if (newFavs.has(id)) {
      newFavs.delete(id);
    } else {
      newFavs.add(id);
    }
    setFavorites(newFavs);
  };

  const handleAiAsk = async () => {
    if (!aiQuery.trim()) return;
    setIsThinking(true);
    setAiResponse('');
    const response = await getGeminiRecommendation(aiQuery, restaurants);
    setAiResponse(response);
    setIsThinking(false);
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      
      {/* Member Dashboard Summary Widget */}
      {user && user.role === UserRole.MEMBER && (
        <div className="bg-white border-b border-slate-200 sticky top-16 z-20 shadow-sm animate-fade-in">
           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                 <div className="flex items-center gap-3 w-full sm:w-auto">
                    <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
                       {user.name.charAt(0)}
                    </div>
                    <div>
                       <p className="text-sm font-bold text-slate-900">Welcome, {user.name}</p>
                       <p className="text-xs text-slate-500">
                          {user.points} Points • <span className="text-green-600 font-medium">{user.subscriptionTier} Member</span>
                       </p>
                    </div>
                 </div>
                 <div className="flex gap-3 w-full sm:w-auto">
                    <Link to="/referrals" className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-700 rounded-lg text-xs font-bold hover:bg-indigo-100 transition-colors">
                       <Icons.Users className="w-3 h-3" /> Referrals
                    </Link>
                    <Link to="/subscription" className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 rounded-lg text-xs font-bold hover:bg-slate-200 transition-colors">
                       <Icons.CreditCard className="w-3 h-3" /> Billing
                    </Link>
                 </div>
              </div>
           </div>
        </div>
      )}

      {/* Hero / Search Section */}
      <div className={`${user ? 'pt-8 pb-12' : 'py-16'} bg-indigo-700 text-white px-4 sm:px-6 lg:px-8 shadow-lg z-10 relative`}>
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl font-extrabold sm:text-4xl mb-4">
            Find Your Next Favorite Meal
          </h1>
          
          <div className="relative max-w-lg mx-auto">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Icons.Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-4 border-transparent rounded-full leading-5 bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:bg-white focus:ring-0 shadow-xl"
              placeholder="Search by name, cuisine..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button 
              onClick={() => setAiModalOpen(true)}
              className="absolute right-2 top-2 bottom-2 bg-indigo-100 hover:bg-indigo-200 text-indigo-700 rounded-full px-4 flex items-center gap-2 transition-colors"
            >
              <Icons.Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium hidden sm:inline">Ask AI</span>
            </button>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                selectedCategory === cat 
                  ? 'bg-indigo-600 text-white shadow-md scale-105' 
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Restaurant Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRestaurants.map((restaurant) => (
            <Link to={`/restaurant/${restaurant.id}`} key={restaurant.id} className="group block">
              <div className="bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-100 h-full flex flex-col relative transform hover:-translate-y-1">
                {/* Image & Badges */}
                <div className="relative h-48">
                  <img src={restaurant.image} alt={restaurant.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  
                  {/* Rating Badge */}
                  <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm px-2 py-1 rounded-md flex items-center gap-1 text-xs font-bold shadow-sm text-slate-800">
                    <Icons.Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                    {restaurant.rating} ({restaurant.reviewCount})
                  </div>

                  {/* Favorite Button */}
                  <button 
                    onClick={(e) => toggleFavorite(e, restaurant.id)}
                    className="absolute top-3 right-3 p-2 rounded-full bg-white/90 backdrop-blur-sm shadow-sm hover:bg-white transition-all active:scale-90 z-10"
                  >
                    <Icons.Heart 
                      className={`w-5 h-5 transition-colors duration-300 ${favorites.has(restaurant.id) ? 'fill-red-500 text-red-500' : 'text-slate-400'}`} 
                    />
                  </button>
                </div>

                {/* Content */}
                <div className="p-4 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="text-lg font-bold text-slate-900 leading-tight line-clamp-1">{restaurant.name}</h3>
                  </div>
                  
                  <p className="text-sm text-slate-500 mb-3 flex items-center gap-2">
                    <span>{restaurant.category}</span>
                    <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                    <span>{restaurant.priceRange}</span>
                  </p>

                  {/* Map Link */}
                  <a 
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(restaurant.name + ' ' + restaurant.location)}`}
                    onClick={(e) => e.stopPropagation()} 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex items-center gap-1 text-sm text-indigo-600 hover:text-indigo-800 hover:underline mb-4 w-fit"
                  >
                    <Icons.MapPin className="w-4 h-4" />
                    {restaurant.location}
                  </a>

                  {/* Offer Highlight */}
                  <div className="mt-auto bg-indigo-50 border border-indigo-100 rounded-lg p-3">
                    <div className="flex items-start gap-2 text-indigo-700">
                      <Icons.Gift className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider block text-indigo-500 mb-0.5">Top Offer</span>
                        <span className="text-sm font-semibold block leading-tight">{restaurant.offers[0]?.title || 'See details'}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
        
        {filteredRestaurants.length === 0 && (
          <div className="text-center py-20 animate-fade-in">
            <div className="bg-slate-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
              <Icons.Search className="w-10 h-10 text-slate-400" />
            </div>
            <h3 className="text-xl font-bold text-slate-700 mb-2">No results found</h3>
            <p className="text-slate-500">Try adjusting your search or category filters.</p>
            <button 
              onClick={() => {setSearchTerm(''); setSelectedCategory('All');}}
              className="mt-6 text-indigo-600 font-medium hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>

      {/* AI Modal */}
      {aiModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-fade-in">
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6">
              <div className="flex justify-between items-center text-white">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <Icons.Sparkles className="w-5 h-5" />
                  AI Concierge
                </h2>
                <button onClick={() => setAiModalOpen(false)} className="hover:bg-white/20 p-1 rounded-full">
                  <Icons.X className="w-6 h-6" />
                </button>
              </div>
              <p className="text-indigo-100 text-sm mt-1">Ask for a recommendation based on your mood or taste.</p>
            </div>
            
            <div className="p-6">
              {aiResponse ? (
                <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100 mb-6">
                  <div className="flex gap-3">
                    <div className="mt-1 min-w-[24px]">
                      <div className="w-6 h-6 bg-indigo-600 rounded-full flex items-center justify-center text-white text-xs">AI</div>
                    </div>
                    <div>
                       <p className="text-slate-800 leading-relaxed">{aiResponse}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => { setAiResponse(''); setAiQuery(''); }}
                    className="mt-4 text-sm text-indigo-600 font-medium hover:text-indigo-800"
                  >
                    Ask something else
                  </button>
                </div>
              ) : (
                <div className="mb-6">
                  <textarea 
                    value={aiQuery}
                    onChange={(e) => setAiQuery(e.target.value)}
                    placeholder="e.g. 'I want a romantic Italian dinner for under $50' or 'Best burgers near Westside'"
                    className="w-full border border-slate-300 rounded-xl p-4 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-none h-32"
                  ></textarea>
                </div>
              )}

              {!aiResponse && (
                <button 
                  onClick={handleAiAsk}
                  disabled={isThinking || !aiQuery.trim()}
                  className={`w-full py-3 rounded-xl font-bold text-white shadow-md flex justify-center items-center gap-2 ${
                    isThinking ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700'
                  }`}
                >
                  {isThinking ? (
                    <>
                      <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></div>
                      Thinking...
                    </>
                  ) : (
                    <>
                      <Icons.Sparkles className="w-5 h-5" />
                      Get Recommendation
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;