"use client";

import { useState } from "react";
import DietCard from "./components/DietCard";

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
    const [selectedMember, setSelectedMember] = useState(members[0]);
    const activePlan = dietPlans[selectedMember.goal as keyof typeof dietPlans] || dietPlans.loss;

    // Calculate current progress
    const consumedCals = activePlan.reduce((acc, meal) => acc + meal.foods.reduce((mAcc, f) => mAcc + f.calories, 0), 0);
    const consumedP = activePlan.reduce((acc, meal) => acc + meal.foods.reduce((mAcc, f) => mAcc + f.protein, 0), 0);
    const consumedC = activePlan.reduce((acc, meal) => acc + meal.foods.reduce((mAcc, f) => mAcc + f.carbs, 0), 0);
    const consumedF = activePlan.reduce((acc, meal) => acc + meal.foods.reduce((mAcc, f) => mAcc + f.fats, 0), 0);

    const calProgress = (consumedCals / selectedMember.targetCals) * 100;

    return (
        <div className="p-8 max-w-7xl mx-auto pb-24">
            {/* HEADER & MEMBER SELECTION */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                <div>
                    <h1 className="text-4xl font-bold text-gray-900 tracking-tight">Personalized Diet Chart</h1>
                    <p className="text-gray-500 mt-1 font-normal italic">Premium Indian & South Indian meal planning.</p>
                </div>

                <div className="flex items-center gap-4 bg-gray-100 p-2 rounded-3xl border border-gray-200">
                    <span className="pl-4 text-xs font-black text-gray-400 uppercase">Select Member</span>
                    <div className="flex gap-1">
                        {members.map(m => (
                            <button
                                key={m.id}
                                onClick={() => setSelectedMember(m)}
                                className={`px-6 py-2.5 rounded-2xl font-medium text-sm transition-all ${selectedMember.id === m.id
                                    ? "bg-brand-dark text-white shadow-xl shadow-brand-dark/20"
                                    : "text-gray-400 hover:text-gray-600"
                                    }`}
                            >
                                {m.name}
                            </button>
                        ))}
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
                            <span className="text-4xl font-black">{Math.round(consumedCals)}</span>
                            <span className="text-[10px] font-bold text-gray-500 uppercase">of {selectedMember.targetCals} kcal</span>
                        </div>
                    </div>

                    <div className="mt-8 text-center">
                        <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${selectedMember.goal === 'loss' ? 'bg-emerald-500 text-white' : 'bg-brand-primary text-brand-dark'
                            }`}>
                            {selectedMember.goal === 'loss' ? 'Deficit Target' : 'Surplus Target'}
                        </span>
                    </div>
                </div>

                {/* MACRO PROGRESS BARS */}
                <div className="lg:col-span-3 bg-white rounded-[3rem] border border-gray-100 p-10 shadow-sm flex flex-col justify-center">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {/* Protein */}
                        <div className="space-y-4">
                            <div className="flex justify-between items-end">
                                <span className="text-sm font-black text-gray-900">Protein</span>
                                <span className="text-xs font-bold text-blue-500">{consumedP}g / {selectedMember.p}g</span>
                            </div>
                            <div className="h-4 bg-gray-50 rounded-full overflow-hidden border border-gray-100">
                                <div className="h-full bg-blue-500 rounded-full transition-all duration-1000" style={{ width: `${(consumedP / selectedMember.p) * 100}%` }}></div>
                            </div>
                            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest flex items-center gap-1">
                                {Icons.Info} Recovery Fuel
                            </p>
                        </div>

                        {/* Carbs */}
                        <div className="space-y-4">
                            <div className="flex justify-between items-end">
                                <span className="text-sm font-black text-gray-900">Carbs</span>
                                <span className="text-xs font-bold text-green-600">{consumedC}g / {selectedMember.c}g</span>
                            </div>
                            <div className="h-4 bg-gray-50 rounded-full overflow-hidden border border-gray-100">
                                <div className="h-full bg-green-500 rounded-full transition-all duration-1000" style={{ width: `${(consumedC / selectedMember.c) * 100}%` }}></div>
                            </div>
                            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest flex items-center gap-1">
                                {Icons.Info} Energy Source
                            </p>
                        </div>

                        {/* Fats */}
                        <div className="space-y-4">
                            <div className="flex justify-between items-end">
                                <span className="text-sm font-black text-gray-900">Fats</span>
                                <span className="text-xs font-bold text-brand-primary">{consumedF}g / {selectedMember.f}g</span>
                            </div>
                            <div className="h-4 bg-gray-50 rounded-full overflow-hidden border border-gray-100">
                                <div className="h-full bg-brand-primary rounded-full transition-all duration-1000" style={{ width: `${(consumedF / selectedMember.f) * 100}%` }}></div>
                            </div>
                            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest flex items-center gap-1">
                                {Icons.Info} Hormone Balance
                            </p>
                        </div>
                    </div>

                    {/* TOTAL SUMMARY NOTE */}
                    <div className="mt-12 pt-8 border-t border-gray-50 flex items-center gap-4">
                        <div className="p-3 bg-gray-900 text-white rounded-2xl">
                            {Icons.Maintain}
                        </div>
                        <div>
                            <p className="text-sm font-black text-gray-900">Status: {Math.abs(selectedMember.targetCals - consumedCals) < 100 ? 'On Track' : (consumedCals < selectedMember.targetCals ? 'Under Limit' : 'Over Limit')}</p>
                            <p className="text-xs text-gray-400 font-medium">Your current meal plan is designed to {selectedMember.goal === 'loss' ? 'lose weight' : 'gain muscle'} efficiently.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* MEAL SCHEDULE GRID */}
            <h2 className="text-2xl font-black text-gray-900 mb-8 ml-2">Daily Meal Schedule</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8">
                {activePlan.map((meal, index) => (
                    <DietCard
                        key={index}
                        time={meal.time}
                        mealName={meal.mealName}
                        foods={meal.foods}
                        image={meal.image}
                        accentColor={meal.accentColor}
                    />
                ))}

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
