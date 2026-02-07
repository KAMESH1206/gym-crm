"use client";

import { useState } from "react";
import Link from "next/link";

import MemberDetailSidebar from "./MemberDetailSidebar";

interface MemberTableProps {
    members: any[];
    onDelete: (id: number) => void;
    onEdit: (member: any) => void;
}

export default function MemberTable({ members, onDelete, onEdit }: MemberTableProps) {
    const [filter, setFilter] = useState("All");
    const [selectedMember, setSelectedMember] = useState<any>(null);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState<number | null>(null);

    const handleRowClick = (member: any) => {
        setSelectedMember(member);
        setIsSidebarOpen(true);
    };

    const openWhatsApp = (e: React.MouseEvent, phone: string) => {
        e.stopPropagation();
        window.open(`https://wa.me/${phone.replace('+', '')}`, '_blank');
    };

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

                <div className="flex bg-brand-primary/10 p-1 rounded-xl border border-brand-primary/20 overflow-x-auto no-scrollbar max-w-full">
                    {['All', 'Active', 'Expiring', 'Inactive'].map(f => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${filter === f
                                ? 'bg-brand-primary text-brand-dark shadow-md'
                                : 'text-brand-dark/60 hover:text-brand-dark hover:bg-brand-primary/10'
                                }`}
                        >
                            {f}
                        </button>
                    ))}
                </div>
            </div>

            {/* TABLE - DESKTOP/TABLET */}
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-50/50 text-gray-400 text-[10px] md:text-xs uppercase tracking-wider">
                            <th className="p-4 md:p-6 font-medium">Member</th>
                            <th className="p-4 md:p-6 font-medium hidden sm:table-cell">Plan</th>
                            <th className="p-4 md:p-6 font-medium">Status</th>
                            <th className="p-4 md:p-6 font-medium hidden md:table-cell">Expiry Date</th>
                            <th className="p-4 md:p-6 font-medium text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {members.filter(m => {
                            if (filter === "All") return true;
                            if (filter === "Expiring") {
                                const expiryDate = new Date(m.expiry);
                                const today = new Date();
                                const diffDays = Math.ceil((expiryDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
                                return diffDays <= 7 && diffDays >= 0;
                            }
                            return m.status === filter;
                        }).map((m: any) => {
                            const expiryDate = new Date(m.expiry);
                            const today = new Date();
                            const diffDays = Math.ceil((expiryDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
                            const isExpiring = diffDays <= 7 && diffDays >= 0;
                            const isExpired = diffDays < 0;

                            return (
                                <tr
                                    key={m.id}
                                    onClick={() => handleRowClick(m)}
                                    className="hover:bg-gray-50/50 transition-colors group cursor-pointer"
                                >
                                    <td className="p-4 md:p-6">
                                        <div className="flex items-center gap-3 md:gap-4">
                                            <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center text-gray-600 font-bold shadow-inner group-hover:from-brand-primary group-hover:to-brand-primary/80 group-hover:text-brand-dark transition-all shrink-0">
                                                {m.avatar}
                                            </div>
                                            <div className="min-w-0">
                                                <p className="font-bold text-gray-800 text-sm group-hover:text-brand-dark transition-colors truncate">{m.name}</p>
                                                <p className="text-[10px] font-normal text-gray-500 uppercase tracking-tighter">ID: #00{m.id}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-4 md:p-6 hidden sm:table-cell">
                                        <span className={`px-2 md:px-3 py-1 rounded-full text-[10px] md:text-xs font-medium border ${m.plan === 'Gold' || m.plan === 'Starter' ? 'bg-orange-50 text-orange-600 border-orange-100' :
                                            m.plan === 'Platinum' || m.plan === 'Pro' ? 'bg-green-50 text-green-600 border-green-100' :
                                                'bg-blue-50 text-blue-600 border-blue-100'
                                            }`}>
                                            {m.plan}
                                        </span>
                                    </td>
                                    <td className="p-4 md:p-6">
                                        <div className="flex items-center gap-2">
                                            <span className={`w-2 h-2 rounded-full shrink-0 ${isExpired ? 'bg-red-600' :
                                                isExpiring ? 'bg-amber-500 animate-pulse' :
                                                    m.status === 'Active' ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.4)]' : 'bg-gray-400'}`}></span>
                                            <span className="text-xs md:text-sm font-medium text-gray-700">
                                                {isExpired ? 'Expired' : isExpiring ? 'Expiring Soon' : m.status}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="p-4 md:p-6 hidden md:table-cell">
                                        <span className="text-sm text-gray-600 font-medium font-mono">{m.expiry}</span>
                                    </td>
                                    <td className="p-4 md:p-6 text-right">
                                        <div className="flex justify-end gap-1 md:gap-2 items-center">
                                            <div className="hidden sm:flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity mr-2">
                                                <button
                                                    onClick={(e) => openWhatsApp(e, m.phone)}
                                                    className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                                                    title="WhatsApp"
                                                >
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                                                </button>
                                            </div>

                                            <div className="relative">
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        setActiveDropdown(activeDropdown === m.id ? null : m.id);
                                                    }}
                                                    className="p-2 text-gray-400 hover:text-gray-900 transition-colors border border-transparent hover:border-gray-200 rounded-lg"
                                                >
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1" /><circle cx="12" cy="5" r="1" /><circle cx="12" cy="19" r="1" /></svg>
                                                </button>

                                                {activeDropdown === m.id && (
                                                    <div className="absolute right-0 mt-2 w-40 bg-white rounded-xl shadow-xl border border-gray-100 z-50 py-2 animate-in fade-in zoom-in duration-200">
                                                        <Link
                                                            href={`/dashboard/diet-chart?id=${m.id}`}
                                                            className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                                                            onClick={(e) => e.stopPropagation()}
                                                        >
                                                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18" /><path d="M3 10h18" /><path d="M3 14h18" /><path d="M3 18h18" /></svg>
                                                            View Diet Chart
                                                        </Link>
                                                        <button
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                onEdit(m);
                                                                setActiveDropdown(null);
                                                            }}
                                                            className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                                                        >
                                                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" /></svg>
                                                            Edit Member
                                                        </button>
                                                        <button
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                onDelete(m.id);
                                                                setActiveDropdown(null);
                                                            }}
                                                            className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                                                        >
                                                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /><line x1="10" x2="10" y1="11" y2="17" /><line x1="14" x2="14" y1="11" y2="17" /></svg>
                                                            Delete Member
                                                        </button>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}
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

            {/* DETAIL SIDEBAR */}
            <MemberDetailSidebar
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
                member={selectedMember}
            />
        </div>
    );
}

