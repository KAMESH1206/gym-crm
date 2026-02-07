"use client";

import { Bill } from "../../context/GymContext";

interface BillingStatsProps {
    bills: Bill[];
}

export default function BillingStats({ bills }: BillingStatsProps) {
    const totalRevenue = bills.reduce((acc, b) => b.status === 'Paid' ? acc + b.totalAmount : acc, 0);
    const pendingAmount = bills.reduce((acc, b) => b.status === 'Pending' ? acc + b.totalAmount : acc, 0);
    const overdueAmount = bills.reduce((acc, b) => b.status === 'Overdue' ? acc + b.totalAmount : acc, 0);
    const totalInvoices = bills.length;

    const stats = [
        {
            label: "Total Revenue",
            value: `₹${totalRevenue.toLocaleString()}`,
            icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" /><path d="M12 18V6" /></svg>,
            bg: "bg-emerald-50 text-emerald-600",
            trend: "+12% from last month"
        },
        {
            label: "Pending Bills",
            value: `₹${pendingAmount.toLocaleString()}`,
            icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8v4l3 3" /><circle cx="12" cy="12" r="10" /></svg>,
            bg: "bg-amber-50 text-amber-600",
            trend: `${bills.filter(b => b.status === 'Pending').length} invoices`
        },
        {
            label: "Overdue Amount",
            value: `₹${overdueAmount.toLocaleString()}`,
            icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" /><path d="M12 9v4" /><path d="M12 17h.01" /></svg>,
            bg: "bg-rose-50 text-rose-600",
            trend: `${bills.filter(b => b.status === 'Overdue').length} critical`
        },
        {
            label: "Total Invoices",
            value: totalInvoices,
            icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" /></svg>,
            bg: "bg-blue-50 text-blue-600",
            trend: "Current fiscal year"
        }
    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {stats.map((stat, idx) => (
                <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all group overflow-hidden relative">
                    {/* Subtle BG Glow */}
                    <div className={`absolute -top-10 -right-10 w-24 h-24 rounded-full blur-3xl opacity-20 ${stat.bg.split(' ')[0]}`} />

                    <div className="flex items-start justify-between relative z-10">
                        <div className={`p-3 rounded-xl ${stat.bg} shadow-sm group-hover:scale-110 transition-transform`}>
                            {stat.icon}
                        </div>
                    </div>
                    <div className="mt-4 relative z-10">
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{stat.label}</p>
                        <h3 className="text-2xl font-black text-gray-800 mt-1">{stat.value}</h3>
                        <p className="text-[10px] font-semibold text-gray-500 mt-2 flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-current opacity-50" />
                            {stat.trend}
                        </p>
                    </div>
                </div>
            ))}
        </div>
    );
}
