import React, { useMemo, useState } from 'react';
import { Icons } from '../components/Icons';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, AreaChart, Area 
} from 'recharts';
import { MOCK_USERS, MOCK_TRANSACTIONS, MOCK_RESTAURANTS } from '../constants';

const AdminDashboard: React.FC = () => {
  const [view, setView] = useState<'overview' | 'restaurants'>('overview');
  const [showAddModal, setShowAddModal] = useState(false);

  // --- Dynamic Stats Calculations ---
  const dashboardData = useMemo(() => {
    const totalMembers = MOCK_USERS.length;
    const activeMembers = MOCK_USERS.filter(u => u.subscriptionStatus === 'active').length;
    
    // Revenue Calc (Mock: Platinum=$20, Gold=$10)
    const monthlyRevenue = MOCK_USERS.reduce((acc, user) => {
      if (user.subscriptionStatus !== 'active') return acc;
      return acc + (user.subscriptionTier === 'Platinum' ? 19.99 : user.subscriptionTier === 'Gold' ? 9.99 : 0);
    }, 0);

    const totalReferrals = MOCK_USERS.reduce((acc, u) => acc + (u.referralsCount || 0), 0);
    const completedTransactions = MOCK_TRANSACTIONS.filter(t => t.status === 'completed');

    // Restaurant Specific Stats
    const restaurantMetrics = MOCK_RESTAURANTS.map(r => {
      const restaurantTxs = MOCK_TRANSACTIONS.filter(t => t.restaurantId === r.id);
      const revenueGenerated = restaurantTxs.length * 25; // Mock avg spend $25 per tx
      return {
        ...r,
        txCount: restaurantTxs.length,
        revenue: revenueGenerated,
        status: Math.random() > 0.1 ? 'Active' : 'Pending' // Mock status
      };
    }).sort((a, b) => b.txCount - a.txCount);

    return {
      totalMembers,
      activeMembers,
      monthlyRevenue: Math.floor(monthlyRevenue),
      totalTransactions: completedTransactions.length,
      totalReferrals,
      restaurantMetrics
    };
  }, []);

  // --- Chart Data ---
  const revenueData = [
    { name: 'May', revenue: 3200, referrals: 45 },
    { name: 'Jun', revenue: 3800, referrals: 62 },
    { name: 'Jul', revenue: 4100, referrals: 78 },
    { name: 'Aug', revenue: 4900, referrals: 95 },
    { name: 'Sep', revenue: 5400, referrals: 120 },
    { name: 'Oct', revenue: dashboardData.monthlyRevenue, referrals: 145 },
  ];

  const topRestaurantsData = dashboardData.restaurantMetrics.slice(0, 5).map(r => ({
    name: r.name.length > 15 ? r.name.substring(0, 15) + '...' : r.name,
    visits: r.txCount
  }));

  // --- Handlers ---
  const handleAction = (action: string, id?: string) => {
    alert(`Mock Action: ${action} ${id ? `for ID ${id}` : ''}`);
  };

  return (
    <div className="min-h-screen bg-slate-100 p-4 md:p-8 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Super Admin Portal</h1>
            <p className="text-slate-500">Overview of platform performance and management.</p>
          </div>
          <div className="flex gap-3">
             <button 
                onClick={() => setView('overview')}
                className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${view === 'overview' ? 'bg-white text-indigo-600 shadow-sm ring-1 ring-slate-200' : 'text-slate-600 hover:bg-white/50'}`}
             >
               Dashboard
             </button>
             <button 
                onClick={() => setView('restaurants')}
                className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${view === 'restaurants' ? 'bg-white text-indigo-600 shadow-sm ring-1 ring-slate-200' : 'text-slate-600 hover:bg-white/50'}`}
             >
               Restaurants
             </button>
             <button 
                onClick={() => handleAction('Open Add Modal')} 
                className="ml-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-sm flex items-center gap-2"
             >
               <Icons.Plus className="w-4 h-4" /> Add Business
             </button>
          </div>
        </div>

        {view === 'overview' && (
          <div className="animate-fade-in space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 relative overflow-hidden group hover:border-indigo-300 transition-colors">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Total Revenue</p>
                    <h3 className="text-3xl font-bold text-slate-900 mt-1">${dashboardData.monthlyRevenue.toLocaleString()}</h3>
                  </div>
                  <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                    <Icons.TrendingUp className="w-6 h-6" />
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-green-600 bg-green-50 w-fit px-2 py-1 rounded-full">
                  <Icons.TrendingUp className="w-3 h-3" />
                  <span className="font-bold">+12.5%</span>
                  <span className="text-slate-400 font-normal">vs last month</span>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 relative overflow-hidden group hover:border-purple-300 transition-colors">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Active Members</p>
                    <h3 className="text-3xl font-bold text-slate-900 mt-1">{dashboardData.activeMembers}</h3>
                  </div>
                  <div className="p-2 bg-purple-50 rounded-lg text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                    <Icons.Users className="w-6 h-6" />
                  </div>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-1.5 mt-2">
                    <div className="bg-purple-500 h-1.5 rounded-full" style={{ width: '85%' }}></div>
                </div>
                <p className="text-xs text-slate-400 mt-2">85% retention rate</p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 relative overflow-hidden group hover:border-orange-300 transition-colors">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Total Transactions</p>
                    <h3 className="text-3xl font-bold text-slate-900 mt-1">{dashboardData.totalTransactions}</h3>
                  </div>
                  <div className="p-2 bg-orange-50 rounded-lg text-orange-600 group-hover:bg-orange-600 group-hover:text-white transition-colors">
                    <Icons.CreditCard className="w-6 h-6" />
                  </div>
                </div>
                <p className="text-sm text-slate-500">Across {MOCK_RESTAURANTS.length} venues</p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 relative overflow-hidden group hover:border-pink-300 transition-colors">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Referrals</p>
                    <h3 className="text-3xl font-bold text-slate-900 mt-1">{dashboardData.totalReferrals}</h3>
                  </div>
                  <div className="p-2 bg-pink-50 rounded-lg text-pink-600 group-hover:bg-pink-600 group-hover:text-white transition-colors">
                    <Icons.Share2 className="w-6 h-6" />
                  </div>
                </div>
                 <div className="flex items-center gap-2 text-sm text-green-600 bg-green-50 w-fit px-2 py-1 rounded-full">
                  <Icons.TrendingUp className="w-3 h-3" />
                  <span className="font-bold">+8%</span>
                  <span className="text-slate-400 font-normal">organic growth</span>
                </div>
              </div>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                <div className="flex justify-between items-center mb-6">
                   <h3 className="text-lg font-bold text-slate-900">Revenue & Referral Trends</h3>
                   <select className="bg-slate-50 border border-slate-200 text-slate-700 text-sm rounded-lg px-2 py-1">
                     <option>Last 6 Months</option>
                     <option>Year to Date</option>
                   </select>
                </div>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={revenueData}>
                      <defs>
                        <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                          <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                      <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                      <Tooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                      <Area type="monotone" dataKey="revenue" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                 <h3 className="text-lg font-bold text-slate-900 mb-6">Top Performing Venues</h3>
                 <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={topRestaurantsData} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f1f5f9" />
                      <XAxis type="number" hide />
                      <YAxis dataKey="name" type="category" width={100} axisLine={false} tickLine={false} tick={{fill: '#475569', fontSize: 11, fontWeight: 600}} />
                      <Tooltip cursor={{fill: 'transparent'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                      <Bar dataKey="visits" fill="#8b5cf6" radius={[0, 4, 4, 0]} barSize={20} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Restaurant List View */}
        {(view === 'restaurants' || view === 'overview') && (
           <div className={`mt-8 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden animate-fade-in ${view === 'overview' ? 'hidden md:block' : ''}`}>
             <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
               <h3 className="text-lg font-bold text-slate-900">Registered Businesses</h3>
               {view === 'overview' && (
                 <button onClick={() => setView('restaurants')} className="text-sm font-medium text-indigo-600 hover:text-indigo-700">View All</button>
               )}
             </div>
             <div className="overflow-x-auto">
               <table className="w-full text-sm text-left">
                 <thead className="bg-slate-50 text-slate-500 uppercase font-bold text-xs">
                   <tr>
                     <th className="px-6 py-4">Restaurant</th>
                     <th className="px-6 py-4">Status</th>
                     <th className="px-6 py-4">Offers</th>
                     <th className="px-6 py-4">Redemptions</th>
                     <th className="px-6 py-4 text-right">Actions</th>
                   </tr>
                 </thead>
                 <tbody className="divide-y divide-slate-100">
                   {dashboardData.restaurantMetrics.slice(0, view === 'overview' ? 5 : undefined).map((r) => (
                     <tr key={r.id} className="hover:bg-slate-50 transition-colors group">
                       <td className="px-6 py-4">
                         <div className="flex items-center gap-3">
                           <img src={r.image} alt="" className="w-10 h-10 rounded-lg object-cover shadow-sm" />
                           <div>
                             <p className="font-bold text-slate-900">{r.name}</p>
                             <p className="text-xs text-slate-500">{r.location} • {r.category}</p>
                           </div>
                         </div>
                       </td>
                       <td className="px-6 py-4">
                         <span className={`px-2 py-1 rounded-full text-xs font-bold border ${
                           r.status === 'Active' 
                             ? 'bg-green-50 text-green-700 border-green-200' 
                             : 'bg-yellow-50 text-yellow-700 border-yellow-200'
                         }`}>
                           {r.status}
                         </span>
                       </td>
                       <td className="px-6 py-4 text-slate-600">
                         {r.offers.length} Active
                       </td>
                       <td className="px-6 py-4">
                         <div className="flex items-center gap-2">
                           <span className="font-bold text-slate-800">{r.txCount}</span>
                           {r.txCount > 5 && <Icons.TrendingUp className="w-3 h-3 text-green-500" />}
                         </div>
                       </td>
                       <td className="px-6 py-4 text-right">
                         <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                           <button onClick={() => handleAction('Edit', r.id)} className="p-1.5 hover:bg-slate-200 rounded text-slate-500 hover:text-indigo-600">
                             <Icons.Settings className="w-4 h-4" />
                           </button>
                           <button onClick={() => handleAction('Delete', r.id)} className="p-1.5 hover:bg-red-50 rounded text-slate-500 hover:text-red-600">
                             <Icons.X className="w-4 h-4" />
                           </button>
                         </div>
                       </td>
                     </tr>
                   ))}
                 </tbody>
               </table>
             </div>
             {view === 'restaurants' && (
               <div className="px-6 py-4 border-t border-slate-100 flex justify-between items-center bg-slate-50/50">
                 <p className="text-xs text-slate-500">Showing {dashboardData.restaurantMetrics.length} results</p>
                 <div className="flex gap-2">
                   <button className="px-3 py-1 border border-slate-200 rounded bg-white text-slate-400 text-xs font-medium cursor-not-allowed">Previous</button>
                   <button className="px-3 py-1 border border-slate-200 rounded bg-white text-slate-600 hover:bg-slate-50 text-xs font-medium">Next</button>
                 </div>
               </div>
             )}
           </div>
        )}

      </div>
    </div>
  );
};

export default AdminDashboard;