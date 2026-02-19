import React, { useState, useMemo } from 'react';
import { Icons } from '../components/Icons';
import { MOCK_USERS } from '../constants';
import { useAppContext } from '../context';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, PieChart, Pie, Cell 
} from 'recharts';

const VendorDashboard: React.FC = () => {
  const { transactions: globalTransactions, restaurants } = useAppContext();
  const [activeTab, setActiveTab] = useState<'overview' | 'offers' | 'history' | 'referrals'>('overview');
  
  // Simulate logged-in vendor (Using first mock restaurant or one matched by ID if we had auth logic for specific vendors)
  const vendorId = 'r1';
  const vendorRestaurant = restaurants.find(r => r.id === vendorId) || restaurants[0];

  // --- Derived Data Calculations ---
  const data = useMemo(() => {
    // Filter global transactions for this vendor
    const transactions = globalTransactions.filter(t => t.restaurantId === vendorId);
    
    // Mock Revenue: Assume avg transaction value $45
    const totalRevenue = transactions.filter(t => t.status === 'completed' || t.status === 'pending').length * 45; // Include pending for demo visual impact
    
    // Mock Referrals: Users who joined via this restaurant
    const referredUsers = MOCK_USERS.slice(0, 12); 
    const referralCommission = referredUsers.length * 5; 

    // Chart Data: Revenue over last 6 months
    const revenueData = [
        { name: 'May', revenue: 1200, visits: 24 },
        { name: 'Jun', revenue: 1450, visits: 32 },
        { name: 'Jul', revenue: 1800, visits: 45 },
        { name: 'Aug', revenue: 2100, visits: 52 },
        { name: 'Sep', revenue: 2400, visits: 68 },
        { name: 'Oct', revenue: 2850 + (transactions.length * 10), visits: 75 + transactions.length }, // Add mock impact
    ];

    // Chart Data: Transaction Status
    const statusData = [
        { name: 'Completed', value: transactions.filter(t => t.status === 'completed').length, color: '#10b981' },
        { name: 'Pending', value: transactions.filter(t => t.status === 'pending').length, color: '#f59e0b' },
        { name: 'Rejected', value: transactions.filter(t => t.status === 'rejected').length, color: '#ef4444' },
    ];

    return { transactions, totalRevenue, referredUsers, referralCommission, revenueData, statusData };
  }, [vendorId, globalTransactions]);

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Top Navigation Bar */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto h-16 flex items-center justify-between">
           <div className="flex items-center gap-3">
             <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">V</div>
             <div>
                <h1 className="text-lg font-bold text-slate-900 leading-none">{vendorRestaurant.name}</h1>
                <p className="text-xs text-slate-500">Vendor Portal • ID: {vendorRestaurant.id.toUpperCase()}</p>
             </div>
           </div>
           <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-slate-600 hidden sm:block">Status: <span className="text-green-600">Open</span></span>
              <button className="p-2 bg-slate-100 rounded-full hover:bg-slate-200 text-slate-600">
                  <Icons.Settings className="w-5 h-5" />
              </button>
           </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Tab Navigation */}
        <div className="flex overflow-x-auto gap-4 mb-8 border-b border-slate-200 pb-1">
            {[
                { id: 'overview', label: 'Overview', icon: Icons.LayoutDashboard },
                { id: 'offers', label: 'My Offers', icon: Icons.Gift },
                { id: 'history', label: 'Transactions', icon: Icons.CreditCard },
                { id: 'referrals', label: 'Referrals', icon: Icons.Users },
            ].map(tab => (
                <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                        activeTab === tab.id 
                        ? 'border-indigo-600 text-indigo-600' 
                        : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                    }`}
                >
                    <tab.icon className="w-4 h-4" />
                    {tab.label}
                </button>
            ))}
        </div>

        {/* --- OVERVIEW TAB --- */}
        {activeTab === 'overview' && (
            <div className="animate-fade-in space-y-8">
                {/* Metrics Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                        <div className="flex justify-between items-start mb-2">
                            <p className="text-slate-500 text-xs font-bold uppercase">Total Revenue</p>
                            <span className="p-1.5 bg-green-100 text-green-700 rounded-lg"><Icons.TrendingUp className="w-4 h-4" /></span>
                        </div>
                        <h3 className="text-2xl font-bold text-slate-900">${data.totalRevenue.toLocaleString()}</h3>
                        <p className="text-xs text-slate-400 mt-1">Est. generated via app</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                        <div className="flex justify-between items-start mb-2">
                            <p className="text-slate-500 text-xs font-bold uppercase">Transactions</p>
                            <span className="p-1.5 bg-indigo-100 text-indigo-700 rounded-lg"><Icons.CreditCard className="w-4 h-4" /></span>
                        </div>
                        <h3 className="text-2xl font-bold text-slate-900">{data.transactions.length}</h3>
                        <p className="text-xs text-slate-400 mt-1">Total redemptions</p>
                    </div>
                     <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                        <div className="flex justify-between items-start mb-2">
                            <p className="text-slate-500 text-xs font-bold uppercase">Avg Rating</p>
                            <span className="p-1.5 bg-yellow-100 text-yellow-700 rounded-lg"><Icons.Star className="w-4 h-4" /></span>
                        </div>
                        <h3 className="text-2xl font-bold text-slate-900">{vendorRestaurant.rating}</h3>
                        <p className="text-xs text-slate-400 mt-1">From {vendorRestaurant.reviewCount} reviews</p>
                    </div>
                     <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                        <div className="flex justify-between items-start mb-2">
                            <p className="text-slate-500 text-xs font-bold uppercase">Listing Views</p>
                            <span className="p-1.5 bg-blue-100 text-blue-700 rounded-lg"><Icons.Search className="w-4 h-4" /></span>
                        </div>
                        <h3 className="text-2xl font-bold text-slate-900">12.5k</h3>
                        <p className="text-xs text-slate-400 mt-1">Last 30 days</p>
                    </div>
                </div>

                {/* Charts */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                         <h3 className="font-bold text-slate-900 mb-6">Revenue Growth</h3>
                         <div className="h-72">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={data.revenueData}>
                                    <defs>
                                        <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                                            <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} />
                                    <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} />
                                    <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                                    <Area type="monotone" dataKey="revenue" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                                </AreaChart>
                            </ResponsiveContainer>
                         </div>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                         <h3 className="font-bold text-slate-900 mb-6">Redemption Status</h3>
                         <div className="h-72">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie 
                                        data={data.statusData} 
                                        cx="50%" 
                                        cy="50%" 
                                        innerRadius={60} 
                                        outerRadius={80} 
                                        paddingAngle={5} 
                                        dataKey="value"
                                    >
                                        {data.statusData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                                </PieChart>
                            </ResponsiveContainer>
                            <div className="flex justify-center gap-4 text-xs mt-4">
                                {data.statusData.map(item => (
                                    <div key={item.name} className="flex items-center gap-1">
                                        <span className="w-2 h-2 rounded-full" style={{backgroundColor: item.color}}></span>
                                        <span className="text-slate-600">{item.name} ({item.value})</span>
                                    </div>
                                ))}
                            </div>
                         </div>
                    </div>
                </div>
            </div>
        )}

        {/* --- OFFERS TAB --- */}
        {activeTab === 'offers' && (
             <div className="animate-fade-in">
                 <div className="flex justify-between items-center mb-6">
                    <div>
                        <h2 className="text-xl font-bold text-slate-900">Manage Offers</h2>
                    </div>
                    <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 shadow-sm">
                        <Icons.Plus className="w-4 h-4" /> Create Offer
                    </button>
                 </div>
                 <div className="grid gap-4">
                     {vendorRestaurant.offers.map(offer => (
                         <div key={offer.id} className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col md:flex-row justify-between items-center shadow-sm">
                             <div>
                                 <h3 className="font-bold text-slate-900 text-lg">{offer.title}</h3>
                                 <p className="text-slate-600">{offer.description}</p>
                             </div>
                             <div className="flex gap-2 mt-4 md:mt-0">
                                 <button className="px-4 py-2 bg-indigo-50 text-indigo-700 rounded-lg font-medium text-sm">Edit</button>
                             </div>
                         </div>
                     ))}
                 </div>
             </div>
        )}

        {/* --- TRANSACTIONS TAB --- */}
        {activeTab === 'history' && (
            <div className="animate-fade-in">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-slate-900">Transaction History</h2>
                </div>
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-slate-50 text-slate-500 uppercase font-bold text-xs border-b border-slate-200">
                                <tr>
                                    <th className="px-6 py-4">Transaction ID</th>
                                    <th className="px-6 py-4">Date</th>
                                    <th className="px-6 py-4">Offer</th>
                                    <th className="px-6 py-4">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {data.transactions.map((tx) => (
                                    <tr key={tx.id} className="hover:bg-slate-50 transition-colors">
                                        <td className="px-6 py-4 font-mono font-medium text-slate-700">{tx.transactionNumber}</td>
                                        <td className="px-6 py-4 text-slate-500">{tx.date}</td>
                                        <td className="px-6 py-4 font-medium text-slate-900">{tx.offerTitle}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                                                tx.status === 'completed' ? 'bg-green-100 text-green-700' :
                                                tx.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                                            }`}>
                                                {tx.status.toUpperCase()}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                                {data.transactions.length === 0 && (
                                    <tr>
                                        <td colSpan={4} className="px-6 py-8 text-center text-slate-500">No transactions found.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        )}
        
        {/* --- REFERRALS TAB --- */}
        {activeTab === 'referrals' && (
             <div className="animate-fade-in">
                <h2 className="text-xl font-bold text-slate-900 mb-6">Referral Stats</h2>
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-6">
                    <h3 className="font-bold text-slate-900 mb-2">Total Commission Earned</h3>
                    <p className="text-4xl font-extrabold text-green-600">${data.referralCommission}</p>
                </div>
            </div>
        )}

      </div>
    </div>
  );
};

export default VendorDashboard;