"use client";

import { useState } from "react";
import { useGym } from "../../context/GymContext";

interface AddBillModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAdd: (billData: any) => void;
}

export default function AddBillModal({ isOpen, onClose, onAdd }: AddBillModalProps) {
    const { members, trainers } = useGym();
    const [formData, setFormData] = useState({
        memberId: "",
        items: [{ id: Date.now().toString(), description: "", quantity: 1, price: 0 }],
        paymentMethod: "UPI",
        status: "Pending",
        dueDate: new Date().toISOString().split('T')[0],
        trainerId: ""
    });

    if (!isOpen) return null;

    const addItem = () => {
        setFormData({
            ...formData,
            items: [...formData.items, { id: Date.now().toString() + Math.random(), description: "", quantity: 1, price: 0 }]
        });
    };

    const removeItem = (id: string) => {
        if (formData.items.length > 1) {
            setFormData({
                ...formData,
                items: formData.items.filter(item => item.id !== id)
            });
        }
    };

    const updateItem = (id: string, field: string, value: string) => {
        let processedValue: string | number = value;
        if (field === 'quantity' || field === 'price') {
            processedValue = value === "" ? 0 : parseInt(value);
            if (isNaN(processedValue)) processedValue = 0;
        }

        setFormData({
            ...formData,
            items: formData.items.map(item => item.id === id ? { ...item, [field]: processedValue } : item)
        });
    };

    const totalAmount = formData.items.reduce((acc, item) => acc + (item.quantity * item.price), 0);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const selectedMember = members.find(m => m.id === parseInt(formData.memberId));
        const selectedTrainer = trainers.find(t => t.id === parseInt(formData.trainerId));

        onAdd({
            ...formData,
            memberId: parseInt(formData.memberId),
            memberName: selectedMember?.name || "",
            totalAmount,
            trainerName: selectedTrainer?.name || ""
        });

        setFormData({
            memberId: "",
            items: [{ id: Date.now().toString(), description: "", quantity: 1, price: 0 }],
            paymentMethod: "UPI",
            status: "Pending",
            dueDate: new Date().toISOString().split('T')[0],
            trainerId: ""
        });
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm transition-opacity" onClick={onClose} />

            <div className="relative bg-white w-full max-w-xl rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
                <div className="p-6 md:p-8">
                    {/* Header */}
                    <div className="flex justify-between items-center mb-6">
                        <div>
                            <h2 className="text-2xl font-bold text-gray-800 tracking-tight">Generate Invoice</h2>
                            <p className="text-gray-400 font-semibold text-[10px] uppercase tracking-wider">Create a new billing record</p>
                        </div>
                        <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-400">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Compact Inputs Grid */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <label className="text-[11px] font-bold text-gray-500 ml-1">Member</label>
                                <select
                                    className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-2.5 text-sm font-semibold focus:border-brand-primary outline-none transition-all cursor-pointer"
                                    required
                                    value={formData.memberId}
                                    onChange={(e) => setFormData({ ...formData, memberId: e.target.value })}
                                >
                                    <option value="">Select Member</option>
                                    {members.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                                </select>
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-[11px] font-bold text-gray-500 ml-1">Trainer (Optional)</label>
                                <select
                                    className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-2.5 text-sm font-semibold focus:border-brand-primary outline-none transition-all cursor-pointer"
                                    value={formData.trainerId}
                                    onChange={(e) => setFormData({ ...formData, trainerId: e.target.value })}
                                >
                                    <option value="">No Trainer</option>
                                    {trainers.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                                </select>
                            </div>
                        </div>

                        {/* Line Items - More Compact */}
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <label className="text-[11px] font-bold text-gray-500 ml-1 uppercase tracking-wider">Items</label>
                                <button type="button" onClick={addItem} className="text-[10px] font-bold text-brand-dark flex items-center gap-1 hover:text-brand-primary transition-colors">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="M12 5v14" /></svg>
                                    Add Item
                                </button>
                            </div>

                            <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
                                {formData.items.map((item) => (
                                    <div key={item.id} className="flex gap-2 items-center">
                                        <input
                                            type="text"
                                            placeholder="Description"
                                            className="flex-1 bg-gray-50 border border-gray-100 rounded-lg px-3 py-2 text-sm font-medium focus:border-brand-primary outline-none transition-all"
                                            value={item.description}
                                            onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                                            required
                                        />
                                        <input
                                            type="number"
                                            placeholder="Qty"
                                            className="w-16 bg-gray-50 border border-gray-100 rounded-lg px-2 py-2 text-sm font-medium focus:border-brand-primary outline-none transition-all text-center"
                                            value={item.quantity || ""}
                                            onChange={(e) => updateItem(item.id, 'quantity', e.target.value)}
                                            required
                                        />
                                        <input
                                            type="number"
                                            placeholder="Price"
                                            className="w-24 bg-gray-50 border border-gray-100 rounded-lg px-3 py-2 text-sm font-medium focus:border-brand-primary outline-none transition-all"
                                            value={item.price || ""}
                                            onChange={(e) => updateItem(item.id, 'price', e.target.value)}
                                            required
                                        />
                                        {formData.items.length > 1 && (
                                            <button type="button" onClick={() => removeItem(item.id)} className="p-1.5 text-gray-300 hover:text-rose-500 transition-colors">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /></svg>
                                            </button>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Payment Details */}
                        <div className="grid grid-cols-3 gap-3 pt-2">
                            <div className="space-y-1">
                                <label className="text-[11px] font-bold text-gray-500 ml-1">Due Date</label>
                                <input
                                    type="date"
                                    className="w-full bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 text-sm font-semibold focus:border-brand-primary outline-none transition-all"
                                    required
                                    value={formData.dueDate}
                                    onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-[11px] font-bold text-gray-500 ml-1">Method</label>
                                <select
                                    className="w-full bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 text-sm font-semibold focus:border-brand-primary outline-none transition-all"
                                    value={formData.paymentMethod}
                                    onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                                >
                                    <option value="UPI">UPI</option>
                                    <option value="Cash">Cash</option>
                                    <option value="Card">Card</option>
                                </select>
                            </div>
                            <div className="space-y-1">
                                <label className="text-[11px] font-bold text-gray-500 ml-1">Status</label>
                                <select
                                    className="w-full bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 text-sm font-semibold focus:border-brand-primary outline-none transition-all"
                                    value={formData.status}
                                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                                >
                                    <option value="Pending">Pending</option>
                                    <option value="Paid">Paid</option>
                                </select>
                            </div>
                        </div>

                        {/* Bottom Summary & CTA */}
                        <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                            <div>
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Total Amount</p>
                                <h3 className="text-2xl font-bold text-gray-900">₹{totalAmount.toLocaleString()}</h3>
                            </div>
                            <button
                                type="submit"
                                className="bg-brand-dark hover:bg-brand-primary hover:text-brand-dark text-white px-8 py-3.5 rounded-2xl font-bold text-sm transition-all hover:scale-[1.02] active:scale-95 shadow-lg shadow-gray-200"
                            >
                                Generate Bill
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
