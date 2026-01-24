"use client";

import React from "react";

interface FoodItem {
    name: string;
    amount: string;
    calories: number;
    protein: number;
    carbs: number;
    fats: number;
}

interface DietCardProps {
    time: string;
    mealName: string;
    foods: FoodItem[];
    image: string;
    accentColor: string;
}

export default function DietCard({ time, mealName, foods, image, accentColor }: DietCardProps) {
    const totalCals = foods.reduce((sum, f) => sum + f.calories, 0);
    const totalProtein = foods.reduce((sum, f) => sum + f.protein, 0);
    const totalCarbs = foods.reduce((sum, f) => sum + f.carbs, 0);
    const totalFats = foods.reduce((sum, f) => sum + f.fats, 0);

    return (
        <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden group">
            {/* MEAL IMAGE */}
            <div className="relative h-48 overflow-hidden">
                <img
                    src={image}
                    alt={mealName}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    onError={(e) => {
                        (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=2070&auto=format&fit=crop";
                    }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-6">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-white ${accentColor}`}>
                        {time}
                    </span>
                    <h3 className="text-xl font-black text-white mt-1">{mealName}</h3>
                </div>
            </div>

            <div className="p-6">
                {/* FOOD ITEMS LIST */}
                <div className="space-y-4 mb-6">
                    {foods.map((food, idx) => (
                        <div key={idx} className="flex items-start justify-between">
                            <div>
                                <p className="text-sm font-bold text-gray-800">{food.name}</p>
                                <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-tighter">{food.amount}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-xs font-black text-gray-700">{food.calories} kcal</p>
                                <div className="flex gap-2 mt-0.5">
                                    <span className="text-[9px] font-bold text-blue-500">P: {food.protein}g</span>
                                    <span className="text-[9px] font-bold text-green-500">C: {food.carbs}g</span>
                                    <span className="text-[9px] font-bold text-orange-500">F: {food.fats}g</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* MEAL TOTALS FOOTER */}
                <div className="pt-4 border-t border-gray-50 flex items-center justify-between">
                    <div>
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none">Meal Total</p>
                        <p className="text-lg font-black text-gray-900 leading-none mt-1">{totalCals} kcal</p>
                    </div>
                    <div className="flex gap-1.5">
                        <div className="bg-blue-50 px-2 py-1 rounded-lg text-center">
                            <span className="block text-[8px] font-black text-blue-400 uppercase">Prot</span>
                            <span className="text-[10px] font-black text-blue-600">{totalProtein}g</span>
                        </div>
                        <div className="bg-green-50 px-2 py-1 rounded-lg text-center">
                            <span className="block text-[8px] font-black text-green-400 uppercase">Carb</span>
                            <span className="text-[10px] font-black text-green-600">{totalCarbs}g</span>
                        </div>
                        <div className="bg-orange-50 px-2 py-1 rounded-lg text-center">
                            <span className="block text-[8px] font-black text-orange-400 uppercase">Fat</span>
                            <span className="text-[10px] font-black text-orange-600">{totalFats}g</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
