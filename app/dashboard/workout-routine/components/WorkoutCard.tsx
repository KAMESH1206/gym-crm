"use client";

import React from "react";

interface WorkoutDetail {
    exercise: string;
    sets: string;
    reps: string;
    rest: string;
}

interface WorkoutCardProps {
    title: string;
    description: string;
    details: WorkoutDetail[];
    icon: React.ReactNode;
    accentColor: string;
    onViewVideo?: () => void;
    onEdit?: () => void;
    onDelete?: () => void;
}

export default function WorkoutCard({ title, description, details, icon, accentColor, onViewVideo, onEdit, onDelete }: WorkoutCardProps) {
    return (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden group">
            <div className={`h-1.5 w-full ${accentColor}`}></div>
            <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-xl bg-gray-50 text-gray-700 group-hover:scale-110 transition-transform`}>
                            {icon}
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-gray-900">{title}</h3>
                            <p className="text-sm text-gray-500 line-clamp-1">{description}</p>
                        </div>
                    </div>
                    {/* Action Buttons */}
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={onEdit} className="p-2 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-blue-600 transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" /></svg>
                        </button>
                        <button onClick={onDelete} className="p-2 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-red-600 transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /></svg>
                        </button>
                    </div>
                </div>

                <div className="space-y-3">
                    {details.map((detail, index) => (
                        <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
                            <div className="flex flex-col">
                                <span className="text-sm font-semibold text-gray-800">{detail.exercise}</span>
                                <span className="text-xs text-gray-500">Rest: {detail.rest}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="flex flex-col items-center">
                                    <span className="text-[10px] uppercase text-gray-400 font-bold">Sets</span>
                                    <span className="text-sm font-bold text-gray-900">{detail.sets}</span>
                                </div>
                                <div className="flex flex-col items-center">
                                    <span className="text-[10px] uppercase text-gray-400 font-bold">Reps</span>
                                    <span className="text-sm font-bold text-gray-900">{detail.reps}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <button
                    onClick={onViewVideo}
                    className="w-full mt-6 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-brand-primary hover:text-brand-dark hover:border-brand-primary transition-all duration-300"
                >
                    View AI Video
                </button>
            </div>
        </div>
    );
}
