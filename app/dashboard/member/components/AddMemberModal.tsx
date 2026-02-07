"use client";

import { useState, useEffect } from "react";

interface AddMemberModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAddMember: (member: any) => void;
    initialData?: any;
    isEdit?: boolean;
}

export default function AddMemberModal({ isOpen, onClose, onAddMember, initialData, isEdit }: AddMemberModalProps) {
    // FORM STATE
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        age: "",
        gender: "male",
        height: "", // cm
        weight: "", // kg
        activity: "1.2",
        goal: "loss", // loss, gain, maintain
        medicalHistory: "",
        trainerId: "",
        batchId: "",
    });

    // Sync initialData when editing
    useEffect(() => {
        if (isEdit && initialData) {
            setFormData({
                name: initialData.name || "",
                phone: initialData.phone || "",
                age: initialData.age || "",
                gender: initialData.gender || "male",
                height: initialData.height || "",
                weight: initialData.weight || "",
                activity: initialData.activity || "1.2",
                goal: initialData.goal || "loss",
                medicalHistory: initialData.medicalHistory || "",
                trainerId: initialData.trainerId || "",
                batchId: initialData.batchId || "",
            });
        } else if (!isEdit) {
            setFormData({
                name: "",
                phone: "",
                age: "",
                gender: "male",
                height: "",
                weight: "",
                activity: "1.2",
                goal: "loss",
                medicalHistory: "",
                trainerId: "",
                batchId: "",
            });
        }
    }, [isEdit, initialData, isOpen]);

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        onAddMember({ ...formData, nutrition: results });
        onClose();
        // Reset form
        setFormData({
            name: "",
            phone: "",
            age: "",
            gender: "male",
            height: "",
            weight: "",
            activity: "1.2",
            goal: "loss",
            medicalHistory: "",
            trainerId: "",
            batchId: "",
        });
    };

    // CALCULATED RESULTS STATE
    const [results, setResults] = useState({
        bmr: 0,
        tdee: 0,
        targetCalories: 0,
        protein: 0, // grams
        carbs: 0, // grams
        fats: 0, // grams
    });

    // REAL-TIME CALCULATION
    useEffect(() => {
        const age = parseFloat(formData.age) || 0;
        const height = parseFloat(formData.height) || 0;
        const weight = parseFloat(formData.weight) || 0;
        const activity = parseFloat(formData.activity) || 1.2;

        if (age > 0 && height > 0 && weight > 0) {
            // 1. Calculate BMR (Mifflin-St Jeor)
            let bmr = 0;
            if (formData.gender === "male") {
                bmr = 10 * weight + 6.25 * height - 5 * age + 5;
            } else {
                bmr = 10 * weight + 6.25 * height - 5 * age - 161;
            }

            // 2. Calculate TDEE
            const tdee = bmr * activity;

            // 3. Goal Adjustment
            let targetCalories = tdee;
            if (formData.goal === "loss") targetCalories = tdee - 500;
            if (formData.goal === "gain") targetCalories = tdee + 500;

            // 4. Macros Calculation
            // Protein: 2.2g per kg (Standard for gym/fitness)
            const proteinGrams = weight * 2.2;
            const proteinCals = proteinGrams * 4;

            // Fats: 1g per kg (Standard health baseline)
            const fatsGrams = weight * 1.0;
            const fatsCals = fatsGrams * 9;

            // Carbs: Remaining calories
            let remainingCals = targetCalories - (proteinCals + fatsCals);
            // Ensure no negative carbs (edge case for very low cal)
            if (remainingCals < 0) remainingCals = 0;
            const carbsGrams = remainingCals / 4;

            setResults({
                bmr: Math.round(bmr),
                tdee: Math.round(tdee),
                targetCalories: Math.round(targetCalories),
                protein: Math.round(proteinGrams),
                fats: Math.round(fatsGrams),
                carbs: Math.round(carbsGrams),
            });
        } else {
            // Reset if invalid input
            setResults({ bmr: 0, tdee: 0, targetCalories: 0, protein: 0, fats: 0, carbs: 0 });
        }
    }, [formData]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <div className="bg-white rounded-3xl w-full max-w-5xl max-h-[95vh] md:h-[90vh] overflow-y-auto md:overflow-hidden shadow-2xl flex flex-col md:flex-row animate-in fade-in zoom-in duration-300">

                {/* LEFT: INPUT FORM */}
                <div className="w-full md:w-1/2 p-8 overflow-y-auto bg-gray-50/50">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-2xl font-bold text-gray-800">{isEdit ? 'Edit Member' : 'Add New Member'}</h2>
                        <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full transition">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" x2="6" y1="6" y2="18" /><line x1="6" x2="18" y1="6" y2="18" /></svg>
                        </button>
                    </div>

                    <form className="space-y-6" onSubmit={handleSave}>
                        {/* Personal Info */}
                        <div className="space-y-4">
                            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Personal Details</h3>

                            <div>
                                <label className="block text-sm font-semibold text-gray-600 mb-1">Full Name</label>
                                <input
                                    type="text"
                                    className="w-full p-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none transition"
                                    placeholder="e.g. John Doe"
                                    value={formData.name}
                                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-600 mb-1">Phone Number</label>
                                <input
                                    type="tel"
                                    className="w-full p-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none transition"
                                    placeholder="e.g. +91 98765 43210"
                                    value={formData.phone}
                                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-600 mb-1">Age</label>
                                    <input
                                        type="number"
                                        className="w-full p-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none transition"
                                        placeholder="e.g. 25"
                                        value={formData.age}
                                        onChange={e => setFormData({ ...formData, age: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-600 mb-1">Gender</label>
                                    <select
                                        className="w-full p-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none transition"
                                        value={formData.gender}
                                        onChange={e => setFormData({ ...formData, gender: e.target.value })}
                                    >
                                        <option value="male">Male</option>
                                        <option value="female">Female</option>
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-600 mb-1">Height (cm)</label>
                                    <input
                                        type="number"
                                        className="w-full p-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none transition"
                                        placeholder="e.g. 175"
                                        value={formData.height}
                                        onChange={e => setFormData({ ...formData, height: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-600 mb-1">Weight (kg)</label>
                                    <input
                                        type="number"
                                        className="w-full p-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none transition"
                                        placeholder="e.g. 70"
                                        value={formData.weight}
                                        onChange={e => setFormData({ ...formData, weight: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-600 mb-1">Assign Trainer</label>
                                    <select
                                        className="w-full p-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none transition"
                                        value={formData.trainerId}
                                        onChange={e => setFormData({ ...formData, trainerId: e.target.value })}
                                    >
                                        <option value="">Select Trainer</option>
                                        <option value="Sarah Connor">Sarah Connor (Weight Loss)</option>
                                        <option value="Priya Raj">Priya Raj (Yoga/Maintain)</option>
                                        <option value="Mike Tyson">Mike Tyson (Muscle Gain)</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-600 mb-1">Assign Batch</label>
                                    <select
                                        className="w-full p-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none transition"
                                        value={formData.batchId}
                                        onChange={e => setFormData({ ...formData, batchId: e.target.value })}
                                    >
                                        <option value="">Select Batch</option>
                                        <option value="1">Weight Loss Morning (07:00 AM)</option>
                                        <option value="2">Yoga Flow Afternoon (04:00 PM)</option>
                                        <option value="3">Advanced HIIT Evening (07:00 PM)</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        {/* Fitness Info */}
                        <div className="space-y-4">
                            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Fitness Goals</h3>

                            <div>
                                <label className="block text-sm font-semibold text-gray-600 mb-1">Activity Level</label>
                                <select
                                    className="w-full p-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none transition"
                                    value={formData.activity}
                                    onChange={e => setFormData({ ...formData, activity: e.target.value })}
                                >
                                    <option value="1.2">Sedentary (Office job, little exercise)</option>
                                    <option value="1.375">Light (1-3 days/week)</option>
                                    <option value="1.55">Moderate (3-5 days/week)</option>
                                    <option value="1.725">Active (6-7 days/week)</option>
                                    <option value="1.9">Very Active (Physical job + training)</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-600 mb-1">Goal</label>
                                <div className="grid grid-cols-3 gap-2">
                                    <button
                                        onClick={() => setFormData({ ...formData, goal: 'loss' })}
                                        className={`p-3 rounded-xl border text-sm font-bold transition ${formData.goal === 'loss' ? 'bg-brand-leaf text-white border-brand-leaf' : 'bg-white text-gray-600 border-gray-200 hover:border-brand-leaf'}`}
                                    >
                                        Weight Loss
                                    </button>
                                    <button
                                        onClick={() => setFormData({ ...formData, goal: 'maintain' })}
                                        className={`p-3 rounded-xl border text-sm font-bold transition ${formData.goal === 'maintain' ? 'bg-brand-dark text-white border-brand-dark' : 'bg-white text-gray-600 border-gray-200 hover:border-brand-dark'}`}
                                    >
                                        Maintenance
                                    </button>
                                    <button
                                        onClick={() => setFormData({ ...formData, goal: 'gain' })}
                                        className={`p-3 rounded-xl border text-sm font-bold transition ${formData.goal === 'gain' ? 'bg-brand-leaf text-white border-brand-leaf' : 'bg-white text-gray-600 border-gray-200 hover:border-brand-leaf'}`}
                                    >
                                        Muscle Gain
                                    </button>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-600 mb-1">Medical History / Injuries</label>
                                <textarea
                                    className="w-full p-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none transition h-24 resize-none"
                                    placeholder="Any injuries, surgeries, or health conditions to be aware of..."
                                    value={formData.medicalHistory}
                                    onChange={e => setFormData({ ...formData, medicalHistory: e.target.value })}
                                />
                            </div>
                        </div>

                        <button className="w-full py-4 bg-brand-primary text-brand-dark rounded-xl font-bold text-lg hover:brightness-110 transition shadow-lg mt-8">
                            {isEdit ? 'Update Member' : 'Save Member & Plan'}
                        </button>
                    </form>
                </div>

                {/* RIGHT: SMART CALCULATOR PREVIEW */}
                <div className="w-full md:w-1/2 bg-gray-900 p-8 text-white flex flex-col justify-center relative overflow-hidden">
                    {/* Background Accents */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary rounded-full blur-[100px] opacity-20 pointer-events-none"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500 rounded-full blur-[100px] opacity-20 pointer-events-none"></div>

                    <div className="relative z-10 space-y-8">
                        <div className="text-center">
                            <h2 className="text-3xl font-bold mb-2">Nutrition Plan</h2>
                            <p className="text-gray-400">Based on science. Tailored for {formData.name || 'Member'}.</p>
                        </div>

                        {/* Main Calories Circle */}
                        <div className="flex justify-center my-8">
                            <div className="w-48 h-48 rounded-full border-4 border-gray-800 flex flex-col items-center justify-center relative bg-gray-800/50 backdrop-blur-md shadow-2xl">
                                <span className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-1">Target</span>
                                <span className="text-4xl font-extrabold text-white">{results.targetCalories}</span>
                                <span className="text-brand-primary text-sm font-medium mt-1">kcal / day</span>

                                {/* TDEE Label */}
                                <div className="absolute -bottom-6 bg-gray-800 px-4 py-1 rounded-full border border-gray-700">
                                    <span className="text-[10px] text-gray-400">Maintenance: {results.tdee}</span>
                                </div>
                            </div>
                        </div>

                        {/* Macros Grid */}
                        <div className="grid grid-cols-3 gap-4">
                            <div className="bg-gray-800/50 p-4 rounded-2xl border border-gray-700/50 text-center backdrop-blur-sm">
                                <p className="text-blue-400 text-xs font-bold uppercase mb-2">Protein</p>
                                <p className="text-2xl font-bold">{results.protein}g</p>
                                <p className="text-gray-500 text-[10px] mt-1">2.2g/kg</p>
                            </div>
                            <div className="bg-gray-800/50 p-4 rounded-2xl border border-gray-700/50 text-center backdrop-blur-sm">
                                <p className="text-green-400 text-xs font-bold uppercase mb-2">Carbs</p>
                                <p className="text-2xl font-bold">{results.carbs}g</p>
                                <p className="text-gray-500 text-[10px] mt-1">Fuel</p>
                            </div>
                            <div className="bg-gray-800/50 p-4 rounded-2xl border border-gray-700/50 text-center backdrop-blur-sm">
                                <p className="text-yellow-400 text-xs font-bold uppercase mb-2">Fats</p>
                                <p className="text-2xl font-bold">{results.fats}g</p>
                                <p className="text-gray-500 text-[10px] mt-1">1g/kg</p>
                            </div>
                        </div>

                        {/* Tips Section */}
                        <div className="bg-white/5 border border-white/10 p-4 rounded-xl mt-4">
                            <h4 className="text-sm font-bold text-gray-200 mb-2 border-b border-gray-700 pb-2">Coach's Note</h4>
                            <ul className="text-xs text-gray-400 space-y-1 list-disc pl-4">
                                {formData.goal === 'loss' && <li>Consuming 500 kcal below maintenance for healthy weight loss.</li>}
                                {formData.goal === 'gain' && <li>Surplus of 500 kcal to maximize muscle hypertrophy.</li>}
                                {formData.goal === 'maintain' && <li>Balanced intake to maintain current physique.</li>}
                                <li>Protein is set high to support muscle recovery.</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
