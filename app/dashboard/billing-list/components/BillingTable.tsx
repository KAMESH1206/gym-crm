"use client";

import { Bill } from "../../context/GymContext";

interface BillingTableProps {
    bills: Bill[];
    onView: (bill: Bill) => void;
    onDelete: (id: number) => void;
}

export default function BillingTable({ bills, onView, onDelete }: BillingTableProps) {
    const getStatusStyles = (status: string) => {
        switch (status) {
            case 'Paid': return 'bg-green-50 text-green-600 border-green-100';
            case 'Pending': return 'bg-amber-50 text-amber-600 border-amber-100';
            case 'Overdue': return 'bg-red-50 text-red-600 border-red-100';
            default: return 'bg-gray-100 text-gray-600 border-gray-200';
        }
    };

    const handleWhatsApp = (e: React.MouseEvent, bill: Bill) => {
        e.stopPropagation();
        const message = `*SPOTTER GYM BILL*%0A%0AHello *${bill.memberName}*,%0AInvoice: *#${bill.invoiceNumber}*%0AAmt: *₹${bill.totalAmount.toLocaleString()}*%0ADue Date: ${bill.dueDate}%0AStatus: *${bill.status}*%0A%0AStay Fit!`;
        window.open(`https://wa.me/?text=${message}`, '_blank');
    };

    return (
        <div className="bg-white rounded-3xl border border-gray-100/50 shadow-sm overflow-hidden flex flex-col animate-in fade-in duration-500">
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-50/50 text-gray-400 text-[10px] md:text-xs uppercase tracking-wider">
                            <th className="p-4 md:p-6 font-medium">Invoice</th>
                            <th className="p-4 md:p-6 font-medium">Member</th>
                            <th className="p-4 md:p-6 font-medium hidden sm:table-cell">Date</th>
                            <th className="p-4 md:p-6 font-medium">Amount</th>
                            <th className="p-4 md:p-6 font-medium">Status</th>
                            <th className="p-4 md:p-6 font-medium text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {bills.length === 0 ? (
                            <tr>
                                <td colSpan={6} className="p-12 text-center text-gray-400 font-medium">
                                    No invoices found.
                                </td>
                            </tr>
                        ) : (
                            bills.map((bill) => (
                                <tr
                                    key={bill.id}
                                    onClick={() => onView(bill)}
                                    className="hover:bg-gray-50/50 transition-colors group cursor-pointer"
                                >
                                    <td className="p-4 md:p-6">
                                        <span className="text-sm font-bold text-gray-800 tracking-tight">#{bill.invoiceNumber}</span>
                                    </td>
                                    <td className="p-4 md:p-6">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center text-gray-600 font-bold group-hover:from-brand-primary group-hover:to-brand-primary/80 group-hover:text-brand-dark transition-all shrink-0">
                                                {bill.memberName.charAt(0)}
                                            </div>
                                            <div className="min-w-0">
                                                <p className="font-bold text-gray-800 text-sm group-hover:text-brand-dark transition-colors truncate">{bill.memberName}</p>
                                                <p className="text-[10px] font-normal text-gray-500 uppercase tracking-tighter">ID: #{bill.memberId}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-4 md:p-6 hidden sm:table-cell text-sm text-gray-600 font-medium">
                                        {bill.date}
                                    </td>
                                    <td className="p-4 md:p-6 text-sm font-bold text-gray-800">
                                        ₹{bill.totalAmount.toLocaleString()}
                                    </td>
                                    <td className="p-4 md:p-6">
                                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold border ${getStatusStyles(bill.status)} uppercase tracking-wider`}>
                                            {bill.status}
                                        </span>
                                    </td>
                                    <td className="p-4 md:p-6 text-right">
                                        <div className="flex justify-end gap-2 items-center">
                                            <button
                                                onClick={(e) => handleWhatsApp(e, bill)}
                                                className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                                                title="WhatsApp Notify"
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                                            </button>
                                            <button
                                                onClick={(e) => { e.stopPropagation(); onDelete(bill.id); }}
                                                className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                                title="Delete"
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /><line x1="10" y1="11" x2="10" y2="17" /><line x1="14" y1="11" x2="14" y2="17" /></svg>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
