"use client";

import { Bill } from "../../context/GymContext";

interface InvoiceViewProps {
    bill: Bill | null;
    onClose: () => void;
}

export default function InvoiceView({ bill, onClose }: InvoiceViewProps) {
    if (!bill) return null;

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-gray-900/70 backdrop-blur-md animate-in fade-in duration-300 print:p-0 print:bg-white print:backdrop-blur-none" onClick={(e) => e.target === e.currentTarget && onClose()}>

            {/* CLOSE BUTTON */}
            <button
                onClick={onClose}
                className="absolute top-8 right-8 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-all print:hidden shadow-xl"
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
            </button>

            {/* INVOICE CONTAINER */}
            <div className="bg-white w-full max-w-3xl h-[90vh] rounded-3xl shadow-2xl flex flex-col overflow-hidden print:h-auto print:rounded-none print:shadow-none print:w-full">

                {/* HEADER */}
                <div className="bg-brand-dark px-12 py-12 text-white flex justify-between items-start print:bg-white print:text-black print:border-b-2 print:border-gray-200">
                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="bg-brand-primary w-10 h-10 rounded-xl flex items-center justify-center text-brand-dark font-bold text-xl">S</div>
                            <h2 className="text-2xl font-bold tracking-tight">SPOTTER <span className="text-brand-primary">GYM</span></h2>
                        </div>
                        <div className="text-gray-400 text-xs font-medium print:text-gray-600">
                            <p>Premium Health & Fitness Studio</p>
                            <p>Sector 24, Premium Plaza, Chennai</p>
                            <p>Phone: +91 98765 43210</p>
                        </div>
                    </div>

                    <div className="text-right">
                        <h1 className="text-4xl font-bold text-white/10 mb-4 print:text-black/10">INVOICE</h1>
                        <div className="bg-white/5 border border-white/10 px-4 py-2 rounded-xl text-center print:bg-gray-100 print:text-black">
                            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-0.5">Reference No</p>
                            <p className="text-xl font-bold text-brand-primary italic">#{bill.invoiceNumber}</p>
                        </div>
                    </div>
                </div>

                {/* SCROLLABLE BODY */}
                <div className="flex-1 overflow-y-auto px-12 py-10 space-y-10 print:overflow-visible">

                    {/* DETAILS GRID */}
                    <div className="grid grid-cols-2 gap-10">
                        <div className="space-y-4">
                            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-300">Billed To</p>
                            <div className="space-y-1">
                                <h3 className="text-xl font-bold text-gray-800">{bill.memberName}</h3>
                                <p className="text-gray-500 font-semibold text-xs">Member ID: #{bill.memberId}</p>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-6 text-right">
                            <div className="space-y-4">
                                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-300">Invoice Date</p>
                                <p className="text-gray-800 font-bold text-sm tracking-tight">{bill.date}</p>
                            </div>
                            <div className="space-y-4">
                                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-300">Total Due</p>
                                <p className="text-rose-500 font-bold text-sm tracking-tight">{bill.dueDate}</p>
                            </div>
                        </div>
                    </div>

                    {/* ITEMS TABLE */}
                    <div className="pt-4">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-b border-gray-100">
                                    <th className="pb-4 text-[10px] font-bold uppercase tracking-widest text-gray-400">Description</th>
                                    <th className="pb-4 text-[10px] font-bold uppercase tracking-widest text-gray-400 text-center">Qty</th>
                                    <th className="pb-4 text-[10px] font-bold uppercase tracking-widest text-gray-400 text-right">Price</th>
                                    <th className="pb-4 text-[10px] font-bold uppercase tracking-widest text-gray-400 text-right">Subtotal</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {bill.items.map((item) => (
                                    <tr key={item.id}>
                                        <td className="py-6 font-bold text-gray-700">{item.description}</td>
                                        <td className="py-6 text-center font-semibold text-gray-500">{item.quantity}</td>
                                        <td className="py-6 text-right font-semibold text-gray-500">₹{item.price.toLocaleString()}</td>
                                        <td className="py-6 text-right font-bold text-gray-800">₹{(item.quantity * item.price).toLocaleString()}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* TOTAL SETTLEMENT */}
                    <div className="flex justify-end pt-8 border-t border-gray-100">
                        <div className="w-64 space-y-3">
                            <div className="flex justify-between items-center text-xs font-bold text-gray-400 uppercase tracking-widest">
                                <span>Subtotal</span>
                                <span className="text-gray-600">₹{bill.totalAmount.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between items-center text-xs font-bold text-gray-400 uppercase tracking-widest">
                                <span>GST (0%)</span>
                                <span className="text-gray-600">₹0</span>
                            </div>
                            <div className="flex justify-between items-center p-5 bg-gray-50 rounded-2xl border border-gray-100 mt-4 print:bg-white print:border-gray-200">
                                <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Grand Total</span>
                                <span className="text-2xl font-bold text-brand-dark">₹{bill.totalAmount.toLocaleString()}</span>
                            </div>
                        </div>
                    </div>

                    {/* NOTE */}
                    <div className="pt-10 text-center">
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Thank you for choosing Spotter</p>
                        <p className="text-gray-500 text-xs font-medium">Please feel free to contact us for any billing queries.</p>
                        <div className="mt-8 flex flex-col items-center">
                            <div className="w-10 h-0.5 bg-brand-primary rounded-full mb-3" />
                            <p className="text-lg font-bold text-brand-dark tracking-tight">SPOTTER GYM</p>
                        </div>
                    </div>
                </div>

                {/* ACTIONS */}
                <div className="p-8 bg-gray-50 border-t border-gray-100 flex justify-center gap-4 print:hidden">
                    <button
                        onClick={handlePrint}
                        className="flex items-center gap-2 bg-white text-gray-800 px-8 py-3.5 rounded-2xl font-bold text-xs uppercase tracking-widest shadow-sm hover:shadow-md transition-all border border-gray-200 hover:border-gray-300"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 6 2 18 2 18 9" /><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /><rect width="12" height="8" x="6" y="14" /></svg>
                        Print Invoice
                    </button>
                    <button
                        onClick={() => {
                            const message = `*SPOTTER GYM INVOICE*%0A%0AHello *${bill.memberName}*,%0AInvoice: *#${bill.invoiceNumber}*%0AAmt: *₹${bill.totalAmount.toLocaleString()}*%0ADate: ${bill.date}%0AStatus: *${bill.status}*%0A%0AStay Fit!`;
                            window.open(`https://wa.me/?text=${message}`, '_blank');
                        }}
                        className="flex items-center gap-2 bg-emerald-600 text-white px-8 py-3.5 rounded-2xl font-bold text-xs uppercase tracking-widest shadow-lg shadow-emerald-600/20 hover:bg-emerald-700 transition-all hover:scale-[1.02]"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                        Send WhatsApp
                    </button>
                </div>
            </div>
        </div>
    );
}
