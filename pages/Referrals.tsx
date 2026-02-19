import React, { useMemo } from 'react';
import { Icons } from '../components/Icons';
import { MOCK_USER } from '../constants';
import { useAppContext } from '../context';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, Legend, Cell 
} from 'recharts';

const Referrals: React.FC = () => {
  const nextRewardAt = 5;
  const currentProgressCount = (MOCK_USER.referralsCount || 0) % nextRewardAt;
  const progressPercent = (currentProgressCount / nextRewardAt) * 100;
  
  // Generate consistent mock data based on the user's referral count
  const mockData = useMemo(() => {
    const count = MOCK_USER.referralsCount || 0;
    const sources = ['Social Media', 'Email Invite', 'Direct Link', 'QR Code'];
    const months = ['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'];
    
    // 1. Referral List Data
    const referralList = Array.from({ length: count }).map((_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - (i * 12 + 5)); // Spread out dates
      return {
        id: i,
        name: `Friend ${i + 1}`,
        initial: String.fromCharCode(65 + (i % 26)),
        date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        source: sources[i % sources.length],
        status: 'Active'
      };
    });

    // 2. Chart Data: Sources Distribution
    const sourceStats = sources.map(source => ({
      name: source,
      count: referralList.filter(r => r.source === source).length
    })).filter(s => s.count > 0);

    // 3. Chart Data: Activity Over Time
    const activityStats = months.map((month, idx) => ({
      name: month,
      referrals: Math.floor(Math.random() * 3) + (idx > 3 ? 1 : 0) // Mock trend
    }));

    // 4. Rewards History
    const rewards = [];
    const earnedCount = MOCK_USER.rewardsEarned || 0;
    for(let i=0; i<earnedCount; i++) {
        rewards.push({
            id: `rew-${i}`,
            title: '1 Month Platinum Membership',
            date: 'Oct 15, 2023',
            type: 'Free Month'
        });
    }
    // Add some bonus points
    rewards.push({ id: 'rew-pts', title: 'Referral Bonus', date: 'Sep 22, 2023', type: '+500 Points' });

    return { referralList, sourceStats, activityStats, rewards };
  }, []);

  const COLORS = ['#4f46e5', '#10b981', '#f59e0b', '#ec4899'];

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
                <h1 className="text-3xl font-bold text-slate-900">Referrals & Rewards</h1>
                <p className="text-slate-500">Track your invites and unlock VIP perks.</p>
            </div>
            <div className="bg-white px-4 py-2 rounded-lg border border-slate-200 shadow-sm flex items-center gap-2 text-sm">
                <span className="text-slate-500">You joined via:</span>
                <span className="font-bold text-indigo-600 flex items-center gap-1">
                    <Icons.Briefcase className="w-4 h-4" /> Advertising
                </span>
            </div>
        </div>

        {/* Main Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                    <Icons.Share2 className="w-24 h-24" />
                </div>
                <h3 className="text-indigo-100 font-medium mb-1">Total Referrals</h3>
                <div className="text-4xl font-bold mb-4">{MOCK_USER.referralsCount}</div>
                <div className="bg-white/20 rounded-lg p-3 backdrop-blur-sm border border-white/10">
                    <div className="flex justify-between text-xs mb-1 font-medium text-indigo-100">
                        <span>Progress to next reward</span>
                        <span>{currentProgressCount}/{nextRewardAt}</span>
                    </div>
                    <div className="w-full bg-black/20 rounded-full h-2">
                        <div className="bg-white h-2 rounded-full transition-all duration-1000" style={{ width: `${progressPercent}%` }}></div>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between">
                 <div>
                    <h3 className="text-slate-500 font-medium mb-1">Rewards Earned</h3>
                    <div className="text-4xl font-bold text-slate-900 mb-2">{mockData.rewards.length}</div>
                    <p className="text-sm text-green-600 font-medium flex items-center gap-1">
                        <Icons.CheckCircle className="w-4 h-4" /> {MOCK_USER.rewardsEarned} Months Free Claimed
                    </p>
                 </div>
                 <button className="mt-4 w-full py-2 bg-indigo-50 text-indigo-700 font-bold rounded-lg text-sm hover:bg-indigo-100 transition-colors">
                    View Wallet
                 </button>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                 <h3 className="text-slate-500 font-medium mb-1">Your Referral Code</h3>
                 <div className="bg-slate-100 rounded-xl p-4 text-center border border-dashed border-slate-300 my-3">
                     <span className="text-2xl font-mono font-bold tracking-widest text-slate-800">{MOCK_USER.referralCode}</span>
                 </div>
                 <div className="flex gap-2">
                     <button className="flex-1 py-2 bg-indigo-600 text-white rounded-lg font-medium text-sm hover:bg-indigo-700 flex items-center justify-center gap-2">
                         <Icons.Share2 className="w-4 h-4" /> Share
                     </button>
                     <button className="flex-1 py-2 bg-white border border-slate-300 text-slate-700 rounded-lg font-medium text-sm hover:bg-slate-50">
                         Copy
                     </button>
                 </div>
            </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                    <Icons.TrendingUp className="w-5 h-5 text-slate-400" />
                    Referral Activity
                </h3>
                <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={mockData.activityStats}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                            <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} allowDecimals={false} />
                            <Tooltip 
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            />
                            <Line type="monotone" dataKey="referrals" stroke="#4f46e5" strokeWidth={3} dot={{ r: 4, strokeWidth: 2, fill: '#fff' }} activeDot={{ r: 6 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                    <Icons.Users className="w-5 h-5 text-slate-400" />
                    Referral Sources
                </h3>
                <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={mockData.sourceStats} layout="vertical">
                            <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#e2e8f0" />
                            <XAxis type="number" hide />
                            <YAxis dataKey="name" type="category" width={100} axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12, fontWeight: 500}} />
                            <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                            <Bar dataKey="count" radius={[0, 4, 4, 0]} barSize={24}>
                                {mockData.sourceStats.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Network List */}
            <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                    <h3 className="text-lg font-bold text-slate-900">Your Network</h3>
                    <span className="text-xs font-bold uppercase bg-slate-100 text-slate-600 px-2 py-1 rounded">
                        Latest {mockData.referralList.length}
                    </span>
                </div>
                <div className="divide-y divide-slate-50">
                    {mockData.referralList.map((friend) => (
                        <div key={friend.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-full flex items-center justify-center text-slate-600 font-bold border border-slate-200 shadow-sm">
                                    {friend.initial}
                                </div>
                                <div>
                                    <p className="font-bold text-slate-800 text-sm">{friend.name}</p>
                                    <div className="flex items-center gap-2 text-xs text-slate-500">
                                        <span>Joined {friend.date}</span>
                                        <span>•</span>
                                        <span className="text-indigo-600 font-medium">Via {friend.source}</span>
                                    </div>
                                </div>
                            </div>
                            <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full border border-green-200">
                                {friend.status}
                            </span>
                        </div>
                    ))}
                    {mockData.referralList.length === 0 && (
                        <div className="p-8 text-center text-slate-500">
                            <Icons.Users className="w-12 h-12 mx-auto mb-3 text-slate-300" />
                            <p>No referrals yet. Start sharing your code!</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Rewards History */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden h-fit">
                <div className="p-6 border-b border-slate-100">
                    <h3 className="text-lg font-bold text-slate-900">Rewards History</h3>
                </div>
                <div className="p-4 space-y-3">
                    {mockData.rewards.map((reward) => (
                        <div key={reward.id} className="bg-slate-50 rounded-xl p-3 border border-slate-100 flex items-center gap-3">
                            <div className="bg-yellow-100 p-2 rounded-lg text-yellow-600">
                                <Icons.Gift className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-sm font-bold text-slate-800">{reward.title}</p>
                                <p className="text-xs text-slate-500">{reward.date}</p>
                            </div>
                        </div>
                    ))}
                    {mockData.rewards.length === 0 && (
                         <div className="text-center py-6">
                            <p className="text-sm text-slate-500">No rewards earned yet.</p>
                         </div>
                    )}
                </div>
                <div className="p-4 bg-slate-50 border-t border-slate-100">
                    <div className="flex justify-between items-center text-sm font-medium text-slate-600">
                        <span>Points Balance</span>
                        <span className="text-indigo-600 font-bold">{MOCK_USER.points} pts</span>
                    </div>
                </div>
            </div>
        </div>

      </div>
    </div>
  );
};

export default Referrals;