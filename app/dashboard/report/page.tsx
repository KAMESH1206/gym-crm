"use client";

import { useState } from "react";
import { useGym } from "../context/GymContext";
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, AreaChart, Area, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar
} from 'recharts';

export default function ReportPage() {
    const { members, bills, products, trainers, batches } = useGym();

    // 1. Revenue Over Time
    const generateRevenueData = () => {
        const data = [];
        const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        for (let i = 5; i >= 0; i--) {
            const d = new Date();
            d.setMonth(d.getMonth() - i);
            const m = d.getMonth();
            const y = d.getFullYear();
            const monthlyTotal = bills
                .filter(b => {
                    const billDate = new Date(b.date);
                    return billDate.getMonth() === m && billDate.getFullYear() === y;
                })
                .reduce((acc, b) => acc + b.totalAmount, 0);
            data.push({ name: monthNames[m], total: monthlyTotal });
        }
        return data;
    };
    const revenueData = generateRevenueData();

    // 2. Revenue Breakdown: Membership vs Products
    // (Assuming products sold via POS page don't go to 'bills' yet in this logic, 
    // but in a real app they would. Let's mock a split based on total history)
    const breakdownData = [
        { name: 'Membership', value: bills.length * 2000 }, // Mock estimation
        { name: 'POS Sales', value: bills.reduce((acc, b) => acc + b.totalAmount, 0) * 0.3 } // Mock 30% from products
    ];
    const BREAKDOWN_COLORS = ['#A3FF12', '#333333'];

    // 3. Batch Utilization (Live)
    const batchUtilization = (batches || []).map(batch => {
        const memberCount = members.filter(m => m.batchId === batch.id).length;
        return {
            name: batch.name,
            capacity: 30, // Assuming 30 is max capacity
            current: memberCount
        };
    }).slice(0, 5);

    // 4. Top Spenders (Live from Bills)
    const memberSpend = members.map(m => {
        const totalSpent = bills
            .filter(b => b.memberId === m.id)
            .reduce((acc, b) => acc + b.totalAmount, 0);
        return { name: m.name, total: totalSpent, avatar: m.avatar };
    }).sort((a, b) => b.total - a.total).slice(0, 4);

    // Summary Stats
    const currentMonthRevenue = revenueData[5].total;
    const pendingAmount = bills.filter(b => b.status === 'Pending').reduce((acc, b) => acc + b.totalAmount, 0);
    const totalInventoryValue = products.reduce((acc, p) => acc + (p.price * p.stock), 0);

    return (
        <div className="p-6 md:p-10 space-y-10 animate-in fade-in duration-700">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="space-y-1">
                    <h1 className="text-4xl font-black text-gray-800 tracking-tighter italic uppercase">BUSINESS <span className="text-brand-primary">INTELLIGENCE</span></h1>
                    <p className="text-gray-400 font-bold text-xs uppercase tracking-[0.2em]">Data-driven insights for executive decision making</p>
                </div>
                <div className="flex gap-3 print:hidden">
                    <button onClick={() => window.print()} className="bg-brand-dark text-white px-8 py-3.5 rounded-2xl font-bold text-[10px] uppercase tracking-widest shadow-xl shadow-brand-dark/20 hover:bg-brand-primary hover:text-brand-dark transition-all flex items-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 6 2 18 2 18 9" /><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /><rect width="12" height="8" x="6" y="14" /></svg>
                        Export PDF Report
                    </button>
                </div>
            </div>

            {/* Top Row: Key Performance Indicators */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-brand-dark p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700" />
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Total Receivable</p>
                    <h2 className="text-5xl font-black italic tracking-tighter">₹{pendingAmount.toLocaleString()}</h2>
                    <p className="text-brand-primary text-[10px] font-black uppercase mt-4 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-brand-primary animate-pulse" />
                        Awaiting Payment
                    </p>
                </div>
                <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm flex flex-col justify-between">
                    <div>
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Estimated Asset Value</p>
                        <h2 className="text-4xl font-black text-gray-800 tracking-tighter">₹{totalInventoryValue.toLocaleString()}</h2>
                    </div>
                    <p className="text-gray-400 text-[10px] font-bold uppercase mt-4">Current Stock Worth</p>
                </div>
                <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm flex flex-col justify-between">
                    <div>
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Retention Rate</p>
                        <h2 className="text-4xl font-black text-gray-800 tracking-tighter">94.2%</h2>
                    </div>
                    <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden mt-4">
                        <div className="bg-brand-primary h-full w-[94%]" />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                {/* Main Revenue Chart - Takes 2 columns */}
                <div className="lg:col-span-2 bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm space-y-10">
                    <div className="flex justify-between items-center">
                        <div>
                            <h3 className="text-xl font-black text-gray-800 italic uppercase">Financial <span className="text-brand-primary">Performance</span></h3>
                            <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-1">Cash flow analysis vs Previous period</p>
                        </div>
                    </div>
                    <div className="h-[350px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={revenueData}>
                                <defs>
                                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#A3FF12" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#A3FF12" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                <XAxis dataKey="name" fontSize={10} fontWeight="bold" axisLine={false} tickLine={false} />
                                <YAxis fontSize={10} fontWeight="bold" axisLine={false} tickLine={false} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}
                                />
                                <Area type="monotone" dataKey="total" stroke="#A3FF12" strokeWidth={5} fillOpacity={1} fill="url(#colorRev)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Revenue Source Breakdown */}
                <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm flex flex-col items-center">
                    <div className="w-full mb-8">
                        <h3 className="text-xl font-black text-gray-800 italic uppercase">Revenue <span className="text-brand-primary">Source</span></h3>
                        <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-1">Membership vs Retail Sales</p>
                    </div>
                    <div className="h-[250px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={breakdownData}
                                    innerRadius={70}
                                    outerRadius={100}
                                    paddingAngle={8}
                                    dataKey="value"
                                >
                                    {breakdownData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={BREAKDOWN_COLORS[index % BREAKDOWN_COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="space-y-4 w-full mt-6">
                        {breakdownData.map((d, i) => (
                            <div key={i} className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: BREAKDOWN_COLORS[i] }} />
                                    <span className="text-gray-400">{d.name}</span>
                                </div>
                                <span className="text-gray-800">₹{d.value.toLocaleString()}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                {/* Batch Utilization */}
                <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm">
                    <div className="mb-10">
                        <h3 className="text-xl font-black text-gray-800 italic uppercase">Batch <span className="text-brand-primary">Occupancy</span></h3>
                        <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-1">Capacity utilization by session</p>
                    </div>
                    <div className="space-y-6">
                        {batchUtilization.map((batch, i) => (
                            <div key={i} className="space-y-2">
                                <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                                    <span className="text-gray-800">{batch.name}</span>
                                    <span className="text-gray-400">{batch.current} / {batch.capacity} MEMBERS</span>
                                </div>
                                <div className="w-full bg-gray-50 h-3 rounded-full overflow-hidden border border-gray-100 p-0.5">
                                    <div
                                        className={`h-full rounded-full transition-all duration-1000 ${(batch.current / batch.capacity) > 0.8 ? 'bg-rose-500' : 'bg-brand-primary'
                                            }`}
                                        style={{ width: `${(batch.current / batch.capacity) * 100}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Top Valued Members */}
                <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm">
                    <div className="mb-10">
                        <h3 className="text-xl font-black text-gray-800 italic uppercase">Top <span className="text-brand-primary">Customers</span></h3>
                        <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-1">Highest contribution to revenue</p>
                    </div>
                    <div className="space-y-4">
                        {memberSpend.map((member, i) => (
                            <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100 hover:border-brand-primary transition-all group">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-white border border-gray-100 flex items-center justify-center font-black text-gray-400 group-hover:bg-brand-primary group-hover:text-brand-dark transition-colors">
                                        {member.avatar || member.name.charAt(0)}
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-black text-gray-800 uppercase tracking-tighter">{member.name}</h4>
                                        <p className="text-[10px] font-bold text-gray-400">Total Contributions</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <span className="text-lg font-black text-brand-dark italic">₹{member.total.toLocaleString()}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Bottom Section: Recent Activity Table */}
            <div className="bg-white p-10 rounded-[3.5rem] border border-gray-100 shadow-sm overflow-hidden">
                <div className="mb-10 flex justify-between items-center">
                    <div>
                        <h3 className="text-xl font-black text-gray-800 italic uppercase">Recent <span className="text-brand-primary">Transactions</span></h3>
                        <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-1">Latest financial movements</p>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-gray-100">
                                <th className="pb-6 text-[10px] font-black uppercase tracking-widest text-gray-300">Invoice</th>
                                <th className="pb-6 text-[10px] font-black uppercase tracking-widest text-gray-300">Customer</th>
                                <th className="pb-6 text-[10px] font-black uppercase tracking-widest text-gray-300">Date</th>
                                <th className="pb-6 text-[10px] font-black uppercase tracking-widest text-gray-300 text-right">Amount</th>
                                <th className="pb-6 text-[10px] font-black uppercase tracking-widest text-gray-300 text-center">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {bills.slice(-5).reverse().map((bill, i) => (
                                <tr key={i} className="group hover:bg-gray-50 transition-colors">
                                    <td className="py-6 text-sm font-black text-gray-800 italic">#{bill.invoiceNumber}</td>
                                    <td className="py-6">
                                        <p className="text-sm font-black text-gray-800 uppercase tracking-tighter">{bill.memberName}</p>
                                        <p className="text-[10px] font-bold text-gray-400">ID: {bill.memberId}</p>
                                    </td>
                                    <td className="py-6 text-xs font-bold text-gray-500 uppercase">{bill.date}</td>
                                    <td className="py-6 text-right font-black text-brand-dark">₹{bill.totalAmount.toLocaleString()}</td>
                                    <td className="py-6 text-center">
                                        <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border ${bill.status === 'Paid' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-amber-50 text-amber-600 border-amber-100'
                                            }`}>
                                            {bill.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
