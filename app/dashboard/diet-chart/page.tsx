"use client";

import { useState, useEffect } from "react";
import DietCard from "./components/DietCard";
import { useGym } from "../context/GymContext";
import { useSearchParams } from "next/navigation";

const Icons = {
    Loss: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
    ),
    Gain: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
    ),
    Maintain: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 12H6" /><path d="m12 18-6-6 6-6" /><path d="m12 6 6 6-6 6" /></svg>
    ),
    Info: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" /></svg>
    )
};

const members = [
    { id: 1, name: "Kamesh", goal: "loss", targetCals: 1800, p: 140, c: 180, f: 50 },
    { id: 2, name: "Arjun", goal: "gain", targetCals: 3200, p: 180, c: 450, f: 80 },
    { id: 3, name: "Sneha", goal: "maintain", targetCals: 2100, p: 120, c: 250, f: 60 }
];

const dietPlans = {
    loss: [
        {
            time: "08:00 AM",
            mealName: "Breakfast (Light Indian)",
            image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=2070", // Poha
            accentColor: "bg-emerald-500",
            foods: [
                { name: "Poha (Flattened Rice)", amount: "1 medium bowl", calories: 250, protein: 5, carbs: 45, fats: 4 },
                { name: "Green Tea (Unsweetened)", amount: "1 cup", calories: 2, protein: 0, carbs: 0, fats: 0 }
            ]
        },
        {
            time: "11:00 AM",
            mealName: "Mid-Morning Refresh",
            image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?q=80&w=2070", // Fruit
            accentColor: "bg-emerald-500",
            foods: [
                { name: "Papaya / Watermelon", amount: "150g", calories: 60, protein: 1, carbs: 14, fats: 0 }
            ]
        },
        {
            time: "01:30 PM",
            mealName: "Lunch (Fiber Rich)",
            image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=2070", // Dal & Salad
            accentColor: "bg-emerald-500",
            foods: [
                { name: "Double Bean Dal", amount: "1 cup", calories: 150, protein: 12, carbs: 22, fats: 2 },
                { name: "Multi-grain Roti", amount: "1 qty", calories: 95, protein: 3, carbs: 18, fats: 1 },
                { name: "Mixed Green Salad", amount: "1 big bowl", calories: 40, protein: 2, carbs: 8, fats: 0 }
            ]
        },
        {
            time: "08:30 PM",
            mealName: "Dinner (Protein focus)",
            image: "https://images.unsplash.com/photo-1606787366850-de6330128bfc?q=80&w=2070", // Paneer/Grilled
            accentColor: "bg-emerald-500",
            foods: [
                { name: "Steamed Soy Chunks", amount: "50g", calories: 170, protein: 26, carbs: 15, fats: 0.5 },
                { name: "Clear Veg Soup", amount: "1 bowl", calories: 50, protein: 2, carbs: 10, fats: 0 }
            ]
        }
    ],
    gain: [
        {
            time: "07:30 AM",
            mealName: "Breakfast (South Indian Bulk)",
            image: "https://images.unsplash.com/photo-1630383249896-424e482df761?q=80&w=2070", // Idli Sambar
            accentColor: "bg-brand-primary",
            foods: [
                { name: "Idli (Rice cakes)", amount: "4 big qty", calories: 260, protein: 8, carbs: 55, fats: 1 },
                { name: "Sambar & Chutney", amount: "2 bowls", calories: 180, protein: 6, carbs: 32, fats: 8 },
                { name: "Whole Eggs (Boiled)", amount: "3 qty", calories: 230, protein: 18, carbs: 2, fats: 15 }
            ]
        },
        {
            time: "01:30 PM",
            mealName: "Lunch (The Full Thali)",
            image: "https://images.unsplash.com/photo-1546833998-8ecbc6814d22?q=80&w=2070", // Indian Thali
            accentColor: "bg-brand-primary",
            foods: [
                { name: "White Rice (Ponni)", amount: "2 cups", calories: 410, protein: 8, carbs: 90, fats: 1 },
                { name: "Chicken Curry / Paneer", amount: "150g", calories: 280, protein: 35, carbs: 12, fats: 14 },
                { name: "Thick Dal / Paruppu", amount: "1 bowl", calories: 180, protein: 12, carbs: 28, fats: 4 }
            ]
        }
    ],
    maintain: [] // For demo, we'll map to similar structures
};

export default function DietChartPage() {
    const { members, updateMemberDiet } = useGym();
    const searchParams = useSearchParams();
    const memberId = searchParams.get('id');

    const [selectedMember, setSelectedMember] = useState(members[0] || { id: 0, name: "No Member", goal: "loss", nutrition: { targetCalories: 2000, protein: 150, carbs: 250, fats: 60 } });
    const [isEditMode, setIsEditMode] = useState(false);
    const [showMealModal, setShowMealModal] = useState(false);
    const [editingMeal, setEditingMeal] = useState<any>(null);
    const [mealForm, setMealForm] = useState({ time: "08:00 AM", mealName: "", foods: [] as any[] });
    const [searchQuery, setSearchQuery] = useState("");
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [recentMembers, setRecentMembers] = useState<any[]>([]);

    // Sync selected member from URL query param
    useEffect(() => {
        if (memberId && members.length > 0) {
            const member = members.find(m => m.id.toString() === memberId);
            if (member) {
                updateSelectedMember(member);
            }
        }
    }, [memberId, members]);

    const updateSelectedMember = (member: any) => {
        setSelectedMember(member);
        setIsDropdownOpen(false);
        setSearchQuery("");
        // Update recent members (limit to 3)
        setRecentMembers(prev => {
            const filtered = prev.filter(m => m.id !== member.id);
            return [member, ...filtered].slice(0, 3);
        });
    };

    const filteredMembers = members.filter(m =>
        m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (m.phone && m.phone.includes(searchQuery))
    );

    const activePlan = selectedMember.dietPlan || dietPlans[selectedMember.goal as keyof typeof dietPlans] || dietPlans.loss;

    const handleSaveMeal = (e: React.FormEvent) => {
        e.preventDefault();
        const currentDiet = [...activePlan];
        if (editingMeal !== null) {
            currentDiet[editingMeal] = mealForm;
        } else {
            currentDiet.push(mealForm);
        }
        updateMemberDiet(selectedMember.id, currentDiet, "Admin/Trainer"); // Assuming static for now or from context
        setShowMealModal(false);
        setEditingMeal(null);
    };

    const handleDeleteMeal = (index: number) => {
        if (confirm("Delete this meal?")) {
            const currentDiet = activePlan.filter((_: any, i: number) => i !== index);
            updateMemberDiet(selectedMember.id, currentDiet, "Admin/Trainer");
        }
    };

    // Use nutrition from context if available, else fall back to calc or defaults
    const nutrition = selectedMember.nutrition || { targetCalories: 2000, protein: 150, carbs: 250, fats: 60 };
    const targetCals = nutrition.targetCalories;
    const targetP = nutrition.protein;
    const targetC = nutrition.carbs;
    const targetF = nutrition.fats;

    // Calculate current progress
    const consumedCals = activePlan.reduce((acc: number, meal: any) => acc + meal.foods.reduce((mAcc: number, f: any) => mAcc + f.calories, 0), 0);
    const consumedP = activePlan.reduce((acc: number, meal: any) => acc + meal.foods.reduce((mAcc: number, f: any) => mAcc + f.protein, 0), 0);
    const consumedC = activePlan.reduce((acc: number, meal: any) => acc + meal.foods.reduce((mAcc: number, f: any) => mAcc + f.carbs, 0), 0);
    const consumedF = activePlan.reduce((acc: number, meal: any) => acc + meal.foods.reduce((mAcc: number, f: any) => mAcc + f.fats, 0), 0);

    const calProgress = (consumedCals / targetCals) * 100;

    return (
        <div className="p-4 md:p-8 max-w-7xl mx-auto pb-24">
            {/* HEADER & MEMBER SELECTION */}
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-8 md:mb-12">
                <div className="flex-1">
                    <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 tracking-tight">Personalized Diet Chart</h1>
                    <div className="flex items-center gap-2 mt-1">
                        <p className="text-gray-500 font-normal italic text-sm md:text-base">Premium Indian & South Indian meal planning.</p>
                        {selectedMember.dietUpdatedBy && (
                            <span className="text-[10px] font-bold text-brand-leaf bg-brand-leaf/5 px-2 py-0.5 rounded-full border border-brand-leaf/10">
                                Updated by {selectedMember.dietUpdatedBy} • {selectedMember.dietUpdatedAt}
                            </span>
                        )}
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full lg:w-auto relative">
                    {/* RECENT MEMBERS QUICK SWITCHER */}
                    {recentMembers.length > 1 && (
                        <div className="flex -space-x-2 mr-4">
                            {recentMembers.map(m => (
                                <button
                                    key={m.id}
                                    onClick={() => updateSelectedMember(m)}
                                    title={`Switch to ${m.name}`}
                                    className={`w-10 h-10 rounded-full border-2 border-white flex items-center justify-center text-[10px] font-black transition-all hover:scale-110 hover:z-10 shadow-lg ${selectedMember.id === m.id ? 'bg-brand-primary text-brand-dark' : 'bg-gray-800 text-white'}`}
                                >
                                    {m.name.charAt(0)}
                                </button>
                            ))}
                        </div>
                    )}

                    {/* SMART SEARCH SELECTOR */}
                    <div className="relative w-full sm:w-72 lg:w-80">
                        <div className={`flex items-center gap-3 bg-white border ${isDropdownOpen ? 'border-brand-primary ring-4 ring-brand-primary/10' : 'border-gray-200'} p-3 rounded-2xl shadow-sm transition-all`}>
                            <svg className="w-5 h-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                            <input
                                type="text"
                                placeholder="Search by name..."
                                className="bg-transparent outline-none w-full font-bold text-gray-800 text-sm placeholder:text-gray-300"
                                value={searchQuery}
                                onFocus={() => setIsDropdownOpen(true)}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                            {selectedMember.id !== 0 && !searchQuery && (
                                <span className="absolute right-4 text-[10px] font-black text-brand-primary bg-brand-dark px-2 py-1 rounded-lg uppercase tracking-widest hidden md:block">Active</span>
                            )}
                        </div>

                        {/* DROPDOWN MENU */}
                        {isDropdownOpen && (
                            <>
                                <div className="fixed inset-0 z-10" onClick={() => setIsDropdownOpen(false)}></div>
                                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-3xl border border-gray-100 shadow-2xl z-20 py-2 max-h-80 overflow-y-auto animate-in fade-in slide-in-from-top-2 duration-200">
                                    <div className="px-4 py-2 border-b border-gray-50 mb-1">
                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Available Members</p>
                                    </div>
                                    {filteredMembers.length > 0 ? (
                                        filteredMembers.map(m => (
                                            <button
                                                key={m.id}
                                                onClick={() => updateSelectedMember(m)}
                                                className={`w-full flex items-center gap-4 px-4 py-3 text-left transition-colors ${selectedMember.id === m.id ? 'bg-brand-primary/5' : 'hover:bg-gray-50'}`}
                                            >
                                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm shadow-inner ${selectedMember.id === m.id ? 'bg-brand-primary text-brand-dark' : 'bg-gray-100 text-gray-500'}`}>
                                                    {m.name.charAt(0)}
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="font-bold text-gray-900 text-sm truncate">{m.name}</p>
                                                    <p className={`text-[10px] font-black uppercase tracking-tighter ${m.goal === 'loss' ? 'text-emerald-500' : 'text-amber-500'}`}>
                                                        {m.goal} Goal
                                                    </p>
                                                </div>
                                                {selectedMember.id === m.id && (
                                                    <div className="w-2 h-2 rounded-full bg-brand-primary shadow-[0_0_8px_#CEFF05]"></div>
                                                )}
                                            </button>
                                        ))
                                    ) : (
                                        <div className="p-8 text-center">
                                            <p className="text-sm font-bold text-gray-400">No members found.</p>
                                        </div>
                                    )}
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>

            {/* TOP STATS - THE REACH METER */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-12">
                {/* BIG CALORIE CIRCLE */}
                <div className="lg:col-span-1 bg-gray-900 rounded-[3rem] p-8 text-white flex flex-col items-center justify-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary rounded-full blur-[60px] opacity-20"></div>

                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-primary mb-6">Reach Meter</p>
                    <div className="relative w-40 h-40 flex flex-col items-center justify-center">
                        <svg className="w-full h-full transform -rotate-90">
                            <circle cx="80" cy="80" r="74" stroke="currentColor" strokeWidth="4" fill="transparent" className="text-gray-800" />
                            <circle
                                cx="80"
                                cy="80"
                                r="74"
                                stroke="currentColor"
                                strokeWidth="8"
                                fill="transparent"
                                strokeDasharray={465}
                                strokeDashoffset={465 - (465 * Math.min(calProgress, 100)) / 100}
                                strokeLinecap="round"
                                className="text-brand-primary transition-all duration-1000"
                            />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <div className="flex items-center gap-1 mb-1">
                                <span className="text-[8px] font-black bg-brand-primary text-brand-dark px-1.5 py-0.5 rounded-full uppercase tracking-tighter">Calculated</span>
                            </div>
                            <span className="text-4xl font-black">{Math.round(consumedCals)}</span>
                            <span className="text-[10px] font-bold text-gray-500 uppercase">of {targetCals} kcal</span>
                        </div>
                    </div>

                    <div className="mt-8 text-center">
                        <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${selectedMember.goal === 'loss' ? 'bg-emerald-500 text-white' : 'bg-brand-primary text-brand-dark'
                            }`}>
                            {selectedMember.goal === 'loss' ? 'Deficit Target' : 'Surplus Target'}
                        </span>
                    </div>
                </div>

                {/* MACRO PROGRESS BARS - PREMIUM REDESIGN */}
                <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Protein Card */}
                    <div className="bg-white rounded-[3rem] border border-gray-100 p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group relative overflow-hidden">
                        <div className="absolute -right-4 -top-4 w-24 h-24 bg-blue-500/5 rounded-full blur-2xl group-hover:bg-blue-500/10 transition-colors"></div>
                        <div className="relative">
                            <div className="flex justify-between items-start mb-6">
                                <div className="p-3 bg-blue-50 rounded-2xl text-blue-600">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 2v10" /><path d="M18.4 4.6a9 9 0 1 1-12.8 0" /></svg>
                                </div>
                                <div className="text-right">
                                    <span className="text-[10px] font-black text-blue-500 uppercase tracking-widest bg-blue-50 px-2 py-1 rounded-lg">Protein</span>
                                    <p className="text-2xl font-black text-gray-900 mt-1">{consumedP}g</p>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <div className="h-2.5 bg-gray-50 rounded-full overflow-hidden border border-gray-100 p-0.5">
                                    <div
                                        className="h-full bg-gradient-to-r from-blue-400 to-blue-600 rounded-full transition-all duration-1000 shadow-[0_0_10px_rgba(59,130,246,0.3)]"
                                        style={{ width: `${Math.min((consumedP / targetP) * 100, 100)}%` }}
                                    ></div>
                                </div>
                                <div className="flex justify-between items-center text-[10px] font-bold">
                                    <span className="text-gray-400 uppercase tracking-tighter">Goal: {targetP}g</span>
                                    <span className="text-blue-600">{Math.round((consumedP / targetP) * 100)}%</span>
                                </div>
                            </div>
                            <p className="mt-4 text-[9px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-1.5 border-t border-gray-50 pt-4">
                                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
                                Muscle Recovery Fuel
                            </p>
                        </div>
                    </div>

                    {/* Carbs Card */}
                    <div className="bg-white rounded-[3rem] border border-gray-100 p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group relative overflow-hidden">
                        <div className="absolute -right-4 -top-4 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl group-hover:bg-emerald-500/10 transition-colors"></div>
                        <div className="relative">
                            <div className="flex justify-between items-start mb-6">
                                <div className="p-3 bg-emerald-50 rounded-2xl text-emerald-600">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" /></svg>
                                </div>
                                <div className="text-right">
                                    <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest bg-emerald-50 px-2 py-1 rounded-lg">Carbs</span>
                                    <p className="text-2xl font-black text-gray-900 mt-1">{consumedC}g</p>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <div className="h-2.5 bg-gray-50 rounded-full overflow-hidden border border-gray-100 p-0.5">
                                    <div
                                        className="h-full bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full transition-all duration-1000 shadow-[0_0_10px_rgba(16,185,129,0.3)]"
                                        style={{ width: `${Math.min((consumedC / targetC) * 100, 100)}%` }}
                                    ></div>
                                </div>
                                <div className="flex justify-between items-center text-[10px] font-bold">
                                    <span className="text-gray-400 uppercase tracking-tighter">Goal: {targetC}g</span>
                                    <span className="text-emerald-600">{Math.round((consumedC / targetC) * 100)}%</span>
                                </div>
                            </div>
                            <p className="mt-4 text-[9px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-1.5 border-t border-gray-50 pt-4">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                                Daily Energy Source
                            </p>
                        </div>
                    </div>

                    {/* Fats Card */}
                    <div className="bg-white rounded-[3rem] border border-gray-100 p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group relative overflow-hidden">
                        <div className="absolute -right-4 -top-4 w-24 h-24 bg-brand-primary/10 rounded-full blur-2xl group-hover:bg-brand-primary/20 transition-colors"></div>
                        <div className="relative">
                            <div className="flex justify-between items-start mb-6">
                                <div className="p-3 bg-brand-primary/10 rounded-2xl text-brand-dark">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                                </div>
                                <div className="text-right">
                                    <span className="text-[10px] font-black text-brand-dark uppercase tracking-widest bg-brand-primary px-2 py-1 rounded-lg">Fats</span>
                                    <p className="text-2xl font-black text-gray-900 mt-1">{consumedF}g</p>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <div className="h-2.5 bg-gray-50 rounded-full overflow-hidden border border-gray-100 p-0.5">
                                    <div
                                        className="h-full bg-brand-primary rounded-full transition-all duration-1000 shadow-[0_0_10px_rgba(206,255,5,0.3)]"
                                        style={{ width: `${Math.min((consumedF / targetF) * 100, 100)}%` }}
                                    ></div>
                                </div>
                                <div className="flex justify-between items-center text-[10px] font-bold">
                                    <span className="text-gray-400 uppercase tracking-tighter">Goal: {targetF}g</span>
                                    <span className="text-brand-dark">{Math.round((consumedF / targetF) * 100)}%</span>
                                </div>
                            </div>
                            <p className="mt-4 text-[9px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-1.5 border-t border-gray-50 pt-4">
                                <span className="w-1.5 h-1.5 rounded-full bg-brand-primary animate-pulse"></span>
                                Hormone Health
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* MEAL SCHEDULE HEADER & ACTIONS */}
            <div className="flex justify-between items-center mb-8 ml-2">
                <h2 className="text-2xl font-black text-gray-900">Daily Meal Schedule</h2>
                <div className="flex gap-4">
                    <button
                        onClick={() => {
                            setEditingMeal(null);
                            setMealForm({ time: "08:00 AM", mealName: "", foods: [] });
                            setShowMealModal(true);
                        }}
                        className="flex items-center gap-2 bg-brand-primary text-brand-dark px-6 py-3 rounded-2xl font-black text-sm shadow-lg hover:scale-105 transition-all uppercase tracking-tighter"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                        Add Meal
                    </button>
                    <button
                        onClick={() => setIsEditMode(!isEditMode)}
                        className={`px-6 py-3 rounded-2xl font-black text-sm transition-all uppercase tracking-tighter ${isEditMode ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-400 hover:bg-gray-200'}`}
                    >
                        {isEditMode ? 'Exit Edit Mode' : 'Edit Plan'}
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8">
                {activePlan.map((meal: any, index: number) => (
                    <div key={index} className="relative group">
                        <DietCard
                            time={meal.time}
                            mealName={meal.mealName}
                            foods={meal.foods}
                            image={meal.image || "https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=2071"}
                            accentColor={meal.accentColor || "bg-emerald-500"}
                        />
                        {isEditMode && (
                            <div className="absolute top-4 right-4 z-10 flex gap-2">
                                <button
                                    onClick={() => {
                                        setEditingMeal(index);
                                        setMealForm(meal);
                                        setShowMealModal(true);
                                    }}
                                    className="p-2 bg-white text-brand-dark rounded-xl shadow-xl hover:bg-brand-primary transition-colors"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                                </button>
                                <button
                                    onClick={() => handleDeleteMeal(index)}
                                    className="p-2 bg-white text-red-500 rounded-xl shadow-xl hover:bg-red-500 hover:text-white transition-colors"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path></svg>
                                </button>
                            </div>
                        )}
                    </div>
                ))}

                {/* ADD MEAL MODAL */}
                {showMealModal && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-xl p-4">
                        <div className="bg-white rounded-[2.5rem] w-full max-w-lg overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
                            <div className="bg-brand-dark p-8 text-white flex justify-between items-center">
                                <h3 className="text-xl font-black uppercase italic tracking-tighter text-brand-primary">Configure Meal</h3>
                                <button onClick={() => setShowMealModal(false)} className="text-white/20 hover:text-white">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                                </button>
                            </div>
                            <form onSubmit={handleSaveMeal} className="p-8 space-y-6">
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-[10px] font-black text-gray-400 uppercase mb-1">Time</label>
                                        <input
                                            type="text"
                                            className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl font-bold outline-none focus:border-brand-primary transition-all"
                                            value={mealForm.time}
                                            onChange={e => setMealForm({ ...mealForm, time: e.target.value })}
                                            placeholder="08:00 AM"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-black text-gray-400 uppercase mb-1">Meal Title</label>
                                        <input
                                            type="text"
                                            className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl font-bold outline-none focus:border-brand-primary transition-all"
                                            value={mealForm.mealName}
                                            onChange={e => setMealForm({ ...mealForm, mealName: e.target.value })}
                                            placeholder="e.g. Breakfast"
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="space-y-4 max-h-48 overflow-y-auto pr-2 no-scrollbar">
                                    <p className="text-[10px] font-black text-gray-400 uppercase mb-1">Food Items</p>
                                    <button
                                        type="button"
                                        onClick={() => setMealForm({ ...mealForm, foods: [...mealForm.foods, { name: "", amount: "", calories: 0, protein: 0, carbs: 0, fats: 0 }] })}
                                        className="w-full p-3 border-2 border-dashed border-gray-100 rounded-2xl text-[10px] font-black uppercase text-gray-400 hover:border-brand-primary hover:text-brand-primary transition-all"
                                    >
                                        + Add Food Item
                                    </button>
                                    {mealForm.foods.map((food: any, idx: number) => (
                                        <div key={idx} className="p-3 bg-gray-50 rounded-2xl flex flex-col gap-2">
                                            <input
                                                className="bg-transparent font-bold text-sm outline-none"
                                                placeholder="Food Name"
                                                value={food.name}
                                                onChange={e => {
                                                    const newFoods = [...mealForm.foods];
                                                    newFoods[idx].name = e.target.value;
                                                    setMealForm({ ...mealForm, foods: newFoods });
                                                }}
                                            />
                                            <div className="grid grid-cols-4 gap-2">
                                                <input type="number" className="bg-white p-1 rounded-md text-[9px] font-bold outline-none border border-gray-100" placeholder="Cal" value={food.calories} onChange={e => { const f = [...mealForm.foods]; f[idx].calories = Number(e.target.value); setMealForm({ ...mealForm, foods: f }); }} />
                                                <input type="number" className="bg-white p-1 rounded-md text-[9px] font-bold outline-none border border-gray-100" placeholder="P" value={food.protein} onChange={e => { const f = [...mealForm.foods]; f[idx].protein = Number(e.target.value); setMealForm({ ...mealForm, foods: f }); }} />
                                                <input type="number" className="bg-white p-1 rounded-md text-[9px] font-bold outline-none border border-gray-100" placeholder="C" value={food.carbs} onChange={e => { const f = [...mealForm.foods]; f[idx].carbs = Number(e.target.value); setMealForm({ ...mealForm, foods: f }); }} />
                                                <input type="number" className="bg-white p-1 rounded-md text-[9px] font-bold outline-none border border-gray-100" placeholder="F" value={food.fats} onChange={e => { const f = [...mealForm.foods]; f[idx].fats = Number(e.target.value); setMealForm({ ...mealForm, foods: f }); }} />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <button type="submit" className="w-full bg-brand-primary text-brand-dark p-5 rounded-[2rem] font-black text-sm shadow-xl hover:scale-105 transition-all uppercase tracking-tighter font-italic">
                                    Save Meal Logic
                                </button>
                            </form>
                        </div>
                    </div>
                )}

                {/* PROACTIVE TIP CARD */}
                <div className="bg-gradient-to-br from-brand-primary to-brand-primary/80 rounded-[2.5rem] p-8 text-brand-dark flex flex-col justify-between shadow-xl shadow-brand-primary/20">
                    <div>
                        <div className="bg-white/20 w-12 h-12 rounded-2xl flex items-center justify-center mb-6">
                            {Icons.Info}
                        </div>
                        <h3 className="text-2xl font-black leading-tight">Coach's <br /> Nutrition Tip</h3>
                        <p className="mt-4 text-brand-dark/80 text-sm font-medium leading-relaxed">
                            "To maximize {selectedMember.goal === 'loss' ? 'fat burn' : 'muscle mass'}, ensure you stay hydrated. Aim for 3.5 Litres of water daily and prioritize fiber intake."
                        </p>
                    </div>
                    <button className="mt-8 bg-brand-leaf text-white py-3 rounded-2xl font-black text-sm hover:brightness-110 transition-colors shadow-lg">
                        View Full Guide
                    </button>
                </div>
            </div>
        </div>
    );
}
