"use client";

import { useState } from "react";
import { useGym, CartItem } from "../../context/GymContext";

interface CheckoutModalProps {
    isOpen: boolean;
    onClose: () => void;
    items: CartItem[];
    onComplete: (data: any) => void;
}

export default function CheckoutModal({ isOpen, onClose, items, onComplete }: CheckoutModalProps) {
    const { members } = useGym();
    const [formData, setFormData] = useState({
        memberId: "",
        customerName: "",
        paymentMethod: "UPI",
        address: "Store Pickup",
        phone: ""
    });

    if (!isOpen) return null;

    const total = items.reduce((acc, item) => acc + (item.price * item.cartQuantity), 0);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const selectedMember = members.find(m => m.id === parseInt(formData.memberId));
        onComplete({
            ...formData,
            memberName: formData.customerName || selectedMember?.name || "Guest Customer",
            items,
            total,
            date: new Date().toISOString().split('T')[0]
        });
    };

    return (
        <div className="fixed inset-0 z-[130] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-brand-dark/60 backdrop-blur-xl" onClick={onClose} />

            <div className="relative bg-white w-full max-w-5xl h-auto max-h-[90vh] md:h-auto rounded-[3rem] shadow-2xl overflow-y-auto md:overflow-hidden flex flex-col md:flex-row animate-in zoom-in duration-300">

                {/* Left: Summary Panel */}
                <div className="bg-gray-50/50 md:w-96 p-8 md:p-10 border-r border-gray-100 flex flex-col">
                    <div className="mb-8">
                        <h3 className="text-xl font-bold text-gray-800 tracking-tight">Order Summary</h3>
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Review your items</p>
                    </div>

                    <div className="flex-1 space-y-3 overflow-y-auto custom-scrollbar pr-2 min-h-[200px]">
                        {items.map((item) => (
                            <div key={item.id} className="flex gap-4 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm items-center">
                                <div className="w-12 h-12 rounded-xl bg-gray-50 flex-shrink-0 overflow-hidden">
                                    <img src={item.image} alt="" className="w-full h-full object-cover" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-xs font-bold text-gray-800 truncate">{item.name}</p>
                                    <p className="text-[10px] font-bold text-gray-400 mt-0.5">Qty: {item.cartQuantity}</p>
                                </div>
                                <span className="text-xs font-bold text-brand-dark">₹{(item.price * item.cartQuantity).toLocaleString()}</span>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 pt-8 border-t border-gray-200">
                        <div className="flex justify-between items-end">
                            <div>
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Total Amount</p>
                                <h4 className="text-3xl font-bold text-brand-dark tracking-tighter">₹{total.toLocaleString()}</h4>
                            </div>
                            <div className="text-right">
                                <p className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">Inclusive of GST</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right: Checkout Form */}
                <div className="flex-1 p-8 md:p-12 bg-white overflow-y-auto">
                    <div className="flex justify-between items-start mb-10">
                        <div>
                            <h2 className="text-3xl font-bold text-gray-800 tracking-tight">Checkout Details</h2>
                            <p className="text-gray-400 font-bold text-xs uppercase tracking-widest mt-1">Complete your transaction</p>
                        </div>
                        <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-400">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-8">
                        {/* Customer Info Section */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider ml-1">Customer Name</label>
                                <input
                                    type="text"
                                    placeholder="Enter Customer Name..."
                                    className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-sm font-bold focus:border-brand-primary outline-none transition-all shadow-sm"
                                    value={formData.customerName}
                                    onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider ml-1">Contact Phone</label>
                                <input
                                    type="tel"
                                    placeholder="+91 00000 00000"
                                    className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-sm font-bold focus:border-brand-primary outline-none transition-all shadow-sm"
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                    required
                                />
                            </div>
                        </div>

                        {/* Pickup / Delivery Address */}
                        <div className="space-y-2">
                            <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider ml-1">Pickup / Delivery Address</label>
                            <input
                                type="text"
                                placeholder="Address for record"
                                className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-sm font-bold focus:border-brand-primary outline-none transition-all shadow-sm"
                                value={formData.address}
                                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                required
                            />
                        </div>

                        {/* Payment Selection Section */}
                        <div className="space-y-4">
                            <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider ml-1">Payment Method</label>
                            <div className="grid grid-cols-3 gap-4">
                                {["UPI", "Cash", "Card"].map((method) => (
                                    <button
                                        key={method}
                                        type="button"
                                        onClick={() => setFormData({ ...formData, paymentMethod: method })}
                                        className={`flex items-center justify-center gap-3 px-6 py-5 rounded-2xl font-bold text-xs uppercase tracking-widest border-2 transition-all ${formData.paymentMethod === method
                                            ? 'bg-brand-dark text-white border-brand-dark shadow-xl shadow-brand-dark/20'
                                            : 'bg-white border-gray-100 text-gray-400 hover:border-brand-primary hover:text-brand-dark'
                                            }`}
                                    >
                                        <div className={`w-2.5 h-2.5 rounded-full ${formData.paymentMethod === method ? 'bg-brand-primary' : 'bg-gray-200'}`} />
                                        {method}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Submit Button */}
                        <div className="pt-4">
                            <button
                                type="submit"
                                className="w-full bg-brand-dark hover:bg-brand-primary hover:text-brand-dark text-white py-6 rounded-[2rem] font-bold text-sm uppercase tracking-[0.2em] shadow-2xl shadow-brand-dark/30 transition-all hover:scale-[1.01] active:scale-95 flex items-center justify-center gap-3 group"
                            >
                                Process Order
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
