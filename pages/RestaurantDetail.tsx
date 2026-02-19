import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Icons } from '../components/Icons';
import { useAppContext } from '../context';
import { Transaction } from '../types';

const RestaurantDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { restaurants, user, addTransaction } = useAppContext();
  
  const [restaurant, setRestaurant] = useState<any | null>(null);
  const [selectedOffer, setSelectedOffer] = useState<string | null>(null);
  const [showTransactionModal, setShowTransactionModal] = useState(false);
  const [transactionStep, setTransactionStep] = useState<'request' | 'success'>('request');
  const [generatedTxId, setGeneratedTxId] = useState<string>('');

  useEffect(() => {
    const found = restaurants.find(r => r.id === id);
    if (found) setRestaurant(found);
  }, [id, restaurants]);

  if (!restaurant) return <div className="p-8 text-center">Restaurant not found. <Link to="/" className="text-indigo-600">Go Home</Link></div>;

  const handleRequestTransaction = (offerId: string) => {
    if (!user) {
      navigate('/login');
      return;
    }
    setSelectedOffer(offerId);
    setShowTransactionModal(true);
    setTransactionStep('request');
  };

  const confirmTransaction = () => {
    if (!user) return;
    
    // Generate unique transaction number
    const randomPart = Math.random().toString(36).substring(2, 6).toUpperCase();
    const txNumber = `TX-${new Date().getFullYear()}-${randomPart}`;
    
    // Create Transaction Object
    const newTx: Transaction = {
        id: `t-new-${Date.now()}`,
        transactionNumber: txNumber,
        userId: user.id,
        restaurantId: restaurant.id,
        restaurantName: restaurant.name,
        offerTitle: restaurant.offers.find((o: any) => o.id === selectedOffer)?.title || 'Redeemed Offer',
        date: new Date().toISOString().split('T')[0],
        status: 'pending',
        amountSaved: 0
    };

    // Add to global state
    addTransaction(newTx);

    setGeneratedTxId(txNumber);
    setTransactionStep('success');
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Header Image */}
      <div className="relative h-64 md:h-80 w-full">
        <img src={restaurant.image} alt={restaurant.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
        <div className="absolute bottom-0 left-0 p-6 text-white w-full max-w-7xl mx-auto">
          <Link to="/" className="text-white/80 hover:text-white mb-4 inline-flex items-center gap-1 text-sm">
            <Icons.Menu className="w-4 h-4 rotate-180" /> Back
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold">{restaurant.name}</h1>
          <div className="flex items-center gap-4 mt-2 text-sm md:text-base">
            <span className="bg-green-500 px-2 py-0.5 rounded text-white font-bold flex items-center gap-1">
              {restaurant.rating} <Icons.Star className="w-3 h-3 fill-white" />
            </span>
            <span>{restaurant.category}</span>
            <span>•</span>
            <span>{restaurant.priceRange}</span>
            <span>•</span>
            <a 
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(restaurant.name + ' ' + restaurant.location)}`}
              target="_blank"
              rel="noreferrer" 
              className="flex items-center gap-1 hover:underline"
            >
              <Icons.MapPin className="w-4 h-4" /> {restaurant.location}
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
          <Icons.Gift className="w-6 h-6 text-indigo-600" />
          Available Offers
        </h2>

        <div className="space-y-4">
          {restaurant.offers.map((offer: any) => (
            <div key={offer.id} className="border border-slate-200 rounded-xl p-6 hover:border-indigo-300 transition-colors shadow-sm bg-slate-50">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-2 py-1 rounded uppercase tracking-wide">
                      {offer.type}
                    </span>
                    <h3 className="text-lg font-bold text-slate-800">{offer.title}</h3>
                  </div>
                  <p className="text-slate-600 mb-2">{offer.description}</p>
                  <p className="text-xs text-slate-400">Terms: {offer.terms}</p>
                </div>
                <button 
                  onClick={() => handleRequestTransaction(offer.id)}
                  className="w-full md:w-auto px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg shadow-md transition-all active:scale-95 whitespace-nowrap"
                >
                  Request Transaction Number
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t pt-8">
           <h3 className="font-bold text-lg mb-4">About {restaurant.name}</h3>
           <p className="text-slate-600 leading-relaxed">
             Experience the finest {restaurant.category.toLowerCase()} cuisine in {restaurant.location}. 
             Known for our exceptional service and atmosphere, we invite members to enjoy exclusive savings.
           </p>
        </div>
      </div>

      {/* Transaction Modal */}
      {showTransactionModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl animate-fade-in">
            {transactionStep === 'request' ? (
              <div className="p-8">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4 text-indigo-600">
                    <Icons.CreditCard className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">Redeem Offer</h3>
                  <p className="text-slate-500 mt-2">Request a unique transaction number to activate this offer.</p>
                </div>
                
                <div className="bg-slate-50 p-4 rounded-lg mb-6 border border-slate-100">
                  <p className="text-sm font-semibold text-slate-700">Restaurant:</p>
                  <p className="text-slate-900 mb-2">{restaurant.name}</p>
                  <p className="text-sm font-semibold text-slate-700">Selected Offer:</p>
                  <p className="text-slate-900">{restaurant.offers.find((o: any) => o.id === selectedOffer)?.title}</p>
                </div>

                <div className="space-y-3">
                  <button 
                    onClick={confirmTransaction}
                    className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg transition-colors"
                  >
                    Generate Number
                  </button>
                  <button 
                    onClick={() => setShowTransactionModal(false)}
                    className="w-full py-3 bg-transparent hover:bg-slate-50 text-slate-600 font-medium rounded-xl transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-8 text-center bg-green-50">
                 <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600 animate-bounce">
                    <Icons.CheckCircle className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-green-800">Success!</h3>
                  <p className="text-green-700 mt-2 mb-6">Show this number to restaurant staff</p>
                  
                  <div className="mb-8 p-6 bg-white border-2 border-dashed border-green-300 rounded-xl shadow-inner">
                    <p className="text-xs text-slate-400 uppercase tracking-widest font-bold mb-1">Transaction Number</p>
                    <span className="text-3xl md:text-4xl font-mono font-bold text-slate-800 tracking-wider">
                      {generatedTxId}
                    </span>
                  </div>

                  <button 
                    onClick={() => {
                        setShowTransactionModal(false);
                        // Optional: Navigate to home or dashboard
                    }}
                    className="w-full py-3 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl shadow-md transition-colors"
                  >
                    Done
                  </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default RestaurantDetail;