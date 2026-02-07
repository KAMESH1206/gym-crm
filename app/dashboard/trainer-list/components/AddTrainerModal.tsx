"use client";

import { useState, useEffect } from "react";
import { Trainer } from "../../context/GymContext";

interface AddTrainerModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAddTrainer: (trainer: any) => void;
    isEdit?: boolean;
    initialData?: Trainer | null;
}

const ALL_PERMISSIONS = ["Dashboard", "Member", "Workout Routine", "Diet Chart", "Batch Schedule", "Trainer List", "Billing List", "POS", "Report"];
const SPECIALIZATIONS = ["Weight Loss", "Strength Training", "Yoga", "Meditation", "Boxing", "HIIT", "Cardio", "Bodybuilding", "Zumba"];

export default function AddTrainerModal({ isOpen, onClose, onAddTrainer, isEdit, initialData }: AddTrainerModalProps) {
    const [formData, setFormData] = useState<any>({
        name: "",
        email: "",
        password: "",
        phone: "",
        experience: "",
        specialization: [],
        permissions: ["Dashboard", "Member"],
    });

    useEffect(() => {
        if (isEdit && initialData) {
            setFormData(initialData);
        } else {
            setFormData({
                name: "",
                email: "",
                password: "",
                phone: "",
                experience: "",
                specialization: [],
                permissions: ["Dashboard", "Member"],
            });
        }
    }, [isEdit, initialData, isOpen]);

    const handleTogglePermission = (perm: string) => {
        setFormData((prev: any) => ({
            ...prev,
            permissions: prev.permissions.includes(perm)
                ? prev.permissions.filter((p: string) => p !== perm)
                : [...prev.permissions, perm],
        }));
    };

    const handleToggleSpec = (spec: string) => {
        setFormData((prev: any) => ({
            ...prev,
            specialization: prev.specialization.includes(spec)
                ? prev.specialization.filter((p: string) => p !== spec)
                : [...prev.specialization, spec],
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onAddTrainer(formData);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

            <div className="relative bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
                <div className="sticky top-0 bg-white border-b border-gray-100 p-6 flex justify-between items-center z-10">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-800">{isEdit ? 'Edit Trainer' : 'Add New Trainer'}</h2>
                        <p className="text-sm text-gray-500">Manage credentials and access permissions.</p>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-8">
                    {/* BASIC INFO SECTION */}
                    <div className="space-y-4">
                        <h3 className="text-sm font-black uppercase tracking-widest text-brand-dark/40 flex items-center gap-2">
                            <span className="w-8 h-[1px] bg-gray-200" /> Basic Details
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-gray-700 ml-1">Full Name</label>
                                <input
                                    required
                                    type="text"
                                    placeholder="e.g. John Doe"
                                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-brand-primary/50 focus:border-brand-primary transition-all"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-gray-700 ml-1">Phone Number</label>
                                <input
                                    required
                                    type="tel"
                                    placeholder="e.g. 9876543210"
                                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-brand-primary/50 focus:border-brand-primary transition-all"
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                />
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-gray-700 ml-1">Email Address</label>
                                <input
                                    required
                                    type="email"
                                    placeholder="name@fitgym.com"
                                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-brand-primary/50 focus:border-brand-primary transition-all"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-gray-700 ml-1">Password</label>
                                <input
                                    required={!isEdit}
                                    type="password"
                                    placeholder="••••••••"
                                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-brand-primary/50 focus:border-brand-primary transition-all"
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                />
                            </div>
                            <div className="space-y-1.5 md:col-span-2">
                                <label className="text-xs font-bold text-gray-700 ml-1">Experience Level</label>
                                <input
                                    required
                                    type="text"
                                    placeholder="e.g. 5 Years"
                                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-brand-primary/50 focus:border-brand-primary transition-all"
                                    value={formData.experience}
                                    onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                                />
                            </div>
                        </div>
                    </div>

                    {/* SPECIALIZATIONS SECTION */}
                    <div className="space-y-4">
                        <h3 className="text-sm font-black uppercase tracking-widest text-brand-dark/40 flex items-center gap-2">
                            <span className="w-8 h-[1px] bg-gray-200" /> Specializations
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            {SPECIALIZATIONS.map((spec) => (
                                <button
                                    key={spec}
                                    type="button"
                                    onClick={() => handleToggleSpec(spec)}
                                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${formData.specialization.includes(spec)
                                            ? "bg-brand-primary border-brand-primary text-brand-dark shadow-lg shadow-brand-primary/20 scale-105"
                                            : "bg-white border-gray-200 text-gray-500 hover:border-brand-primary hover:text-brand-dark"
                                        }`}
                                >
                                    {spec}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* PERMISSIONS SECTION */}
                    <div className="space-y-4">
                        <h3 className="text-sm font-black uppercase tracking-widest text-brand-dark/40 flex items-center gap-2">
                            <span className="w-8 h-[1px] bg-gray-200" /> Sidebar Access Rights
                        </h3>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                            {ALL_PERMISSIONS.map((perm) => (
                                <button
                                    key={perm}
                                    type="button"
                                    onClick={() => handleTogglePermission(perm)}
                                    className={`flex items-center gap-3 p-3 rounded-xl text-xs font-bold transition-all border ${formData.permissions.includes(perm)
                                            ? "bg-brand-dark border-brand-dark text-white shadow-lg"
                                            : "bg-white border-gray-200 text-gray-500 hover:bg-gray-50"
                                        }`}
                                >
                                    <div className={`w-4 h-4 rounded-md border flex items-center justify-center transition-colors ${formData.permissions.includes(perm) ? "bg-brand-primary border-brand-primary" : "bg-white border-gray-300"
                                        }`}>
                                        {formData.permissions.includes(perm) && (
                                            <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                                        )}
                                    </div>
                                    {perm}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* SUBMIT BUTTON */}
                    <div className="flex gap-4 pt-4 sticky bottom-0 bg-white pb-4 border-t border-gray-100 mt-auto">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 px-6 py-4 rounded-2xl font-bold text-gray-500 hover:bg-gray-100 transition-all"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="flex-[2] bg-brand-dark hover:bg-brand-primary hover:text-brand-dark text-white px-6 py-4 rounded-2xl font-bold shadow-xl shadow-brand-dark/20 transition-all active:scale-95"
                        >
                            {isEdit ? 'Update Trainer Profile' : 'Create Trainer Profile'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
