"use client";

import { useState } from "react";

const mockMembers = [
    { id: 1, name: "Arun Kumar", plan: "Gold", status: "Active", expiry: "2026-04-12", avatar: "A" },
    { id: 2, name: "Sarah Smith", plan: "Platinum", status: "Active", expiry: "2026-08-20", avatar: "S" },
    { id: 3, name: "Mike Johnson", plan: "Silver", status: "Expiring", expiry: "2026-01-28", avatar: "M" },
    { id: 4, name: "Priya Raj", plan: "Gold", status: "Inactive", expiry: "2025-12-10", avatar: "P" },
    { id: 5, name: "David Doe", plan: "Silver", status: "Active", expiry: "2026-03-15", avatar: "D" },
];

export default function MemberTable() {
    const [filter, setFilter] = useState("All");

    return (
        <div className="bg-white rounded-3xl border border-gray-100/50 shadow-sm overflow-hidden flex flex-col">
            {/* TOOLBAR */}
            <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row justify-between gap-4 items-center">
                <div className="relative w-full sm:w-96">
                    <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                    <input
                        type="text"
                        placeholder="Search by name, email or phone..."
                        className="w-full pl-12 pr-4 py-3 bg-gray-50 rounded-xl text-sm font-medium text-gray-700 outline-none focus:ring-2 focus:ring-brand-primary/20 focus:bg-white transition-all"
                    />
                </div>

                <div className="flex gap-2">
                    {['All', 'Active', 'Expiring', 'Inactive'].map(f => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${filter === f
                                ? 'bg-brand-dark text-white shadow-lg'
                                : 'bg-white text-gray-500 hover:bg-gray-50 border border-gray-200'
                                }`}
                        >
                            {f}
                        </button>
                    ))}
                </div>
            </div>

            {/* TABLE */}
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-50/50 text-gray-400 text-xs uppercase tracking-wider">
                            <th className="p-6 font-medium">Member</th>
                            <th className="p-6 font-medium">Plan</th>
                            <th className="p-6 font-medium">Status</th>
                            <th className="p-6 font-medium">Expiry Date</th>
                            <th className="p-6 font-medium text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {mockMembers.map((m) => (
                            <tr key={m.id} className="hover:bg-gray-50/50 transition-colors group cursor-pointer">
                                <td className="p-6">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center text-gray-600 font-bold shadow-inner">
                                            {m.avatar}
                                        </div>
                                        <div>
                                            <p className="font-normal text-gray-800 text-sm">{m.name}</p>
                                            <p className="text-[10px] font-normal text-gray-500 uppercase tracking-tighter">ID: #00{m.id}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="p-6">
                                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${m.plan === 'Gold' ? 'bg-orange-50 text-orange-600 border-orange-100' :
                                        m.plan === 'Platinum' ? 'bg-green-50 text-green-600 border-green-100' :
                                            'bg-gray-100 text-gray-600 border-gray-200'
                                        }`}>
                                        {m.plan}
                                    </span>
                                </td>
                                <td className="p-6">
                                    <div className="flex items-center gap-2">
                                        <span className={`w-2 h-2 rounded-full ${m.status === 'Active' ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.4)]' :
                                            m.status === 'Expiring' ? 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.4)]' :
                                                'bg-gray-400'
                                            }`}></span>
                                        <span className="text-sm font-medium text-gray-700">{m.status}</span>
                                    </div>
                                </td>
                                <td className="p-6">
                                    <span className="text-sm text-gray-600 font-medium font-mono">{m.expiry}</span>
                                </td>
                                <td className="p-6 text-right">
                                    <button className="p-2 text-gray-400 hover:text-gray-900 transition-colors">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1" /><circle cx="12" cy="5" r="1" /><circle cx="12" cy="19" r="1" /></svg>
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* PAGINATION */}
            <div className="p-6 border-t border-gray-100 flex justify-between items-center text-sm text-gray-500">
                <span>Showing 1-5 of 124 members</span>
                <div className="flex gap-2">
                    <button className="px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition">Previous</button>
                    <button className="px-4 py-2 bg-brand-primary text-brand-dark rounded-lg shadow-md hover:brightness-90 transition font-semibold">Next</button>
                </div>
            </div>
        </div>
    );
}
