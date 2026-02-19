import React, { useState } from 'react';
import { Icons } from '../components/Icons';
import { useAppContext } from '../context';

const Subscription: React.FC = () => {
  const { user, updateUser } = useAppContext();
  const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // If user navigated here directly but is not logged in/loaded, handle gracefully
  if (!user) return null;

  const plans = [
    {
      id: 'Free',
      name: 'Free Starter',
      price: '$0',
      period: '/mo',
      features: ['View all restaurants', 'Access to 1 offer/month', 'Basic support'],
      color: 'bg-slate-100',
      btnColor: 'bg-slate-800'
    },
    {
      id: 'Gold',
      name: 'Gold Member',
      price: '$9.99',
      period: '/mo',
      features: ['Unlimited offer redemption', 'Priority reservations', 'Member-only events', 'No ads'],
      color: 'bg-indigo-50 border-indigo-200',
      btnColor: 'bg-indigo-600',
      popular: true
    },
    {
      id: 'Platinum',
      name: 'Platinum VIP',
      price: '$19.99',
      period: '/mo',
      features: ['All Gold features', 'Free appetizers every visit', 'Concierge service', 'Exclusive 20% cashback'],
      color: 'bg-slate-900 text-white',
      btnColor: 'bg-white text-slate-900'
    }
  ];

  const currentPlan = plans.find(p => p.id === user.subscriptionTier) || plans[0];
  const isSubscribed = user.subscriptionStatus === 'active';

  const handleSelectPlan = (planId: string) => {
    // If selecting free plan, just update immediately without payment flow
    if (planId === 'Free') {
        updateUser({ subscriptionTier: 'Free', subscriptionStatus: 'active' });
        return;
    }
    setSelectedPlanId(planId);
    setShowPaymentModal(true);
  };

  const handlePayment = () => {
    setIsProcessing(true);
    // Simulate Stripe API call
    setTimeout(() => {
      setIsProcessing(false);
      setShowPaymentModal(false);
      setShowSuccess(true);
      
      updateUser({ 
        subscriptionTier: selectedPlanId as 'Free' | 'Gold' | 'Platinum', 
        subscriptionStatus: 'active' 
      });

      // Hide success message after a delay
      setTimeout(() => setShowSuccess(false), 3000);
    }, 2000);
  };

  const handleCancel = () => {
    if (window.confirm('Are you sure you want to cancel your subscription benefits?')) {
      updateUser({ subscriptionStatus: 'inactive' });
    }
  };

  const selectedPlanDetails = plans.find(p => p.id === selectedPlanId);

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 relative">
      
      {/* Success Toast */}
      {showSuccess && (
        <div className="fixed top-24 left-1/2 transform -translate-x-1/2 z-50 animate-fade-in-down">
          <div className="bg-green-600 text-white px-6 py-4 rounded-lg shadow-xl flex items-center gap-3">
            <Icons.CheckCircle className="w-6 h-6" />
            <div>
              <p className="font-bold">Payment Successful!</p>
              <p className="text-sm opacity-90">You are now a {selectedPlanId} member.</p>
            </div>
          </div>
        </div>
      )}

      <div className="text-center max-w-3xl mx-auto mb-12">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Membership & Billing</h1>
        <p className="text-xl text-slate-500">Manage your subscription and unlock exclusive dining perks.</p>
      </div>

      {/* Active Subscription Dashboard */}
      {isSubscribed && user.subscriptionTier !== 'Free' && (
        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-sm border border-slate-200 p-8 mb-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Icons.CreditCard className="w-32 h-32 text-indigo-600" />
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center relative z-10">
            <div>
              <div className="flex items-center gap-2 mb-2">
                 <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded-full uppercase tracking-wide flex items-center gap-1">
                   <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span> Active
                 </span>
                 <span className="text-slate-400 text-sm">Next billing date: Nov 15, 2023</span>
              </div>
              <h2 className="text-3xl font-bold text-slate-900 mb-1">{currentPlan.name}</h2>
              <p className="text-slate-500 text-lg">{currentPlan.price} {currentPlan.period}</p>
            </div>
            
            <div className="mt-6 md:mt-0 flex flex-col gap-3 w-full md:w-auto">
               <button className="px-6 py-2 bg-indigo-50 text-indigo-700 font-bold rounded-lg border border-indigo-100 hover:bg-indigo-100 transition-colors">
                 Manage Payment Method
               </button>
               <button 
                onClick={handleCancel}
                className="px-6 py-2 text-red-600 font-medium hover:bg-red-50 rounded-lg transition-colors text-sm"
               >
                 Cancel Subscription
               </button>
            </div>
          </div>
        </div>
      )}

      {/* Inactive State Banner */}
      {!isSubscribed && (
         <div className="max-w-3xl mx-auto bg-orange-50 border border-orange-200 rounded-xl p-4 mb-12 flex items-start gap-3">
            <Icons.AlertCircle className="w-6 h-6 text-orange-500 flex-shrink-0" />
            <div>
              <h3 className="font-bold text-orange-800">Your subscription is inactive</h3>
              <p className="text-sm text-orange-600">Renew now to restore your premium benefits and savings.</p>
            </div>
         </div>
      )}

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan) => {
          const isCurrent = user.subscriptionTier === plan.id;
          return (
            <div 
              key={plan.id} 
              className={`relative rounded-2xl p-8 flex flex-col transition-all duration-300 ${plan.color} ${isCurrent && isSubscribed ? 'ring-2 ring-green-500 scale-105 shadow-xl' : 'hover:-translate-y-1 shadow-sm hover:shadow-xl'}`}
            >
              {isCurrent && isSubscribed && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-green-500 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wide shadow-sm flex items-center gap-1">
                  <Icons.CheckCircle className="w-3 h-3" /> Current Plan
                </div>
              )}
              {plan.popular && !isCurrent && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-indigo-500 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wide shadow-sm">
                  Most Popular
                </div>
              )}
              
              <h3 className={`text-xl font-bold mb-2 ${plan.id === 'Platinum' ? 'text-white' : 'text-slate-900'}`}>{plan.name}</h3>
              <div className="flex items-baseline mb-6">
                <span className={`text-4xl font-extrabold ${plan.id === 'Platinum' ? 'text-white' : 'text-slate-900'}`}>{plan.price}</span>
                <span className={`ml-1 text-sm ${plan.id === 'Platinum' ? 'text-slate-400' : 'text-slate-500'}`}>{plan.period}</span>
              </div>
              
              <ul className="mb-8 space-y-4 flex-1">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <Icons.CheckCircle className={`w-5 h-5 mr-3 flex-shrink-0 ${plan.id === 'Platinum' ? 'text-indigo-400' : 'text-indigo-600'}`} />
                    <span className={`text-sm ${plan.id === 'Platinum' ? 'text-slate-300' : 'text-slate-600'}`}>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => handleSelectPlan(plan.id)}
                disabled={(isCurrent && isSubscribed)}
                className={`w-full py-4 rounded-xl font-bold text-sm uppercase tracking-wide transition-all ${
                  isCurrent && isSubscribed 
                    ? 'bg-green-600 text-white opacity-100 cursor-default' 
                    : `${plan.btnColor} hover:opacity-90 active:scale-95`
                }`}
              >
                {isCurrent && isSubscribed ? 'Active Plan' : isCurrent ? 'Reactivate' : 'Subscribe'}
              </button>
            </div>
          );
        })}
      </div>
      
      <div className="mt-12 text-center flex items-center justify-center gap-2 text-slate-400 text-sm">
        <Icons.CreditCard className="w-4 h-4" />
        <span>Secure payment processing powered by Stripe (Mock)</span>
      </div>

      {/* Payment Modal */}
      {showPaymentModal && selectedPlanDetails && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl relative">
            <button 
              onClick={() => setShowPaymentModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
            >
              <Icons.X className="w-6 h-6" />
            </button>
            
            <div className="p-6 border-b border-slate-100 bg-slate-50">
              <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <Icons.CreditCard className="w-5 h-5 text-indigo-600" />
                Complete Payment
              </h3>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="flex justify-between items-center p-4 bg-indigo-50 border border-indigo-100 rounded-lg">
                <div>
                   <p className="text-sm font-bold text-indigo-900">{selectedPlanDetails.name}</p>
                   <p className="text-xs text-indigo-700">Monthly Subscription</p>
                </div>
                <p className="text-xl font-bold text-indigo-700">{selectedPlanDetails.price}</p>
              </div>

              {/* Mock Stripe Elements */}
              <div className="space-y-4">
                <div>
                   <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Card Information</label>
                   <div className="border border-slate-300 rounded-lg p-3 flex items-center gap-3 bg-white">
                      <Icons.CreditCard className="w-5 h-5 text-slate-400" />
                      <input type="text" placeholder="0000 0000 0000 0000" className="w-full outline-none text-slate-700 placeholder-slate-300 font-mono" disabled />
                   </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                   <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Expiry</label>
                      <input type="text" placeholder="MM/YY" className="w-full border border-slate-300 rounded-lg p-3 outline-none bg-white" disabled />
                   </div>
                   <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-1">CVC</label>
                      <input type="text" placeholder="123" className="w-full border border-slate-300 rounded-lg p-3 outline-none bg-white" disabled />
                   </div>
                </div>
              </div>

              <button 
                onClick={handlePayment}
                disabled={isProcessing}
                className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg transition-all flex justify-center items-center gap-2"
              >
                {isProcessing ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Processing...
                  </>
                ) : (
                  <>Pay {selectedPlanDetails.price}</>
                )}
              </button>
              
              <p className="text-xs text-center text-slate-400">
                This is a mock payment demonstration. No real charge will be made.
              </p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Subscription;