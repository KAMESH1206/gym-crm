"use client";

import { useState } from "react";
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area
} from "recharts";

interface MemberDetailSidebarProps {
    member: any;
    isOpen: boolean;
    onClose: () => void;
}

const weightData = [
    { month: "Oct", weight: 85, muscle: 35 },
    { month: "Nov", weight: 82, muscle: 36 },
    { month: "Dec", weight: 80, muscle: 37 },
    { month: "Jan", weight: 78, muscle: 38 },
];

const attendanceData = [
    { day: "Mon", status: "Present" },
    { day: "Tue", status: "Present" },
    { day: "Wed", status: "Absent" },
    { day: "Thu", status: "Present" },
    { day: "Fri", status: "Present" },
    { day: "Sat", status: "Present" },
    { day: "Sun", status: "Absent" },
];

export default function MemberDetailSidebar({ member, isOpen, onClose }: MemberDetailSidebarProps) {
    const [activeTab, setActiveTab] = useState("Overview");

    if (!member) return null;

    return (
        <>
            {/* Backdrop */}
            <div
                className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                onClick={onClose}
            />

            {/* Sidebar */}
            <div className={`fixed right-0 top-0 h-full w-full max-w-2xl bg-white z-50 shadow-2xl transition-transform duration-500 transform ${isOpen ? 'translate-x-0' : 'translate-x-full'} flex flex-col`}>

                {/* Header */}
                <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-brand-dark text-white flex items-center justify-center text-xl font-bold shadow-lg">
                            {member.avatar}
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-gray-800">{member.name}</h2>
                            <div className="flex items-center gap-2 mt-0.5">
                                <span className={`w-2 h-2 rounded-full ${member.status === 'Active' ? 'bg-green-500' : 'bg-red-500'}`}></span>
                                <p className="text-xs font-bold text-gray-500 uppercase tracking-tight">{member.status} • {member.phone}</p>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <button className="p-2 text-green-600 hover:bg-green-50 rounded-full transition-colors" title="WhatsApp">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                        </button>
                        <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" x2="6" y1="6" y2="18" /><line x1="6" x2="18" y1="6" y2="18" /></svg>
                        </button>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex px-6 border-b border-gray-100 gap-6 overflow-x-auto scrollbar-hide">
                    {["Overview", "Transformation", "Nutrition", "Payments", "Attendance"].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`py-4 text-sm font-bold transition-all border-b-2 ${activeTab === tab ? 'border-brand-dark text-brand-dark' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Content Area */}
                <div className="flex-1 overflow-y-auto p-6 space-y-8">

                    {activeTab === "Overview" && (
                        <div className="space-y-6">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-4 bg-orange-50 rounded-2xl border border-orange-100">
                                    <p className="text-xs font-bold text-orange-400 uppercase tracking-widest mb-1">Current Plan</p>
                                    <p className="text-xl font-bold text-gray-800">{member.plan} Package</p>
                                    <p className="text-xs text-orange-600 mt-1">Expires: {member.expiry}</p>
                                </div>
                                <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100">
                                    <p className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-1">Medical Note</p>
                                    <p className="text-sm font-medium text-gray-700">{member.medicalHistory || "None"}</p>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <h3 className="text-lg font-bold text-gray-800">Assigned Routines</h3>
                                <div className="grid grid-cols-1 gap-3">
                                    <div className="flex items-center justify-between p-4 bg-white border border-gray-100 rounded-xl hover:shadow-md transition">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 bg-green-50 text-green-600 rounded-lg">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /><rect x="8" y="2" width="8" height="4" rx="1" ry="1" /></svg>
                                            </div>
                                            <div>
                                                <p className="font-bold text-gray-800">Advanced Fat Loss Diet</p>
                                                <p className="text-xs text-gray-500">Updated 2 days ago</p>
                                            </div>
                                        </div>
                                        <button className="text-brand-dark font-bold text-sm">View Chart</button>
                                    </div>
                                    <div className="flex items-center justify-between p-4 bg-white border border-gray-100 rounded-xl hover:shadow-md transition">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 18h8" /><path d="M3 22h18" /><path d="M14 22a7 7 0 1 0 0-14h-1" /><path d="M9 14h5" /><path d="M9 12v2.5" /><path d="M12 10.5V12" /><path d="M7 8v12" /></svg>
                                            </div>
                                            <div>
                                                <p className="font-bold text-gray-800">Push-Pull-Legs V2</p>
                                                <p className="text-xs text-gray-500">Duration: 12 Weeks</p>
                                            </div>
                                        </div>
                                        <button className="text-brand-dark font-bold text-sm">View Workout</button>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <h3 className="text-lg font-bold text-gray-800">Progress Photos</h3>
                                <div className="grid grid-cols-3 gap-3">
                                    {[1, 2].map(i => (
                                        <div key={i} className="aspect-square bg-gray-100 rounded-xl flex items-center justify-center border-2 border-dashed border-gray-200">
                                            <svg className="text-gray-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2" /><circle cx="8.5" cy="8.5" r="1.5" /><polyline points="21 15 16 10 5 21" /></svg>
                                        </div>
                                    ))}
                                    <button className="aspect-square bg-brand-dark/5 rounded-xl flex flex-col items-center justify-center border-2 border-dashed border-brand-dark/20 text-brand-dark">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12h14" /></svg>
                                        <span className="text-[10px] font-bold mt-1">Upload</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === "Transformation" && (
                        <div className="space-y-8">
                            <div>
                                <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Weight vs Muscle Mass</h4>
                                <div className="h-64 w-full">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <AreaChart data={weightData}>
                                            <defs>
                                                <linearGradient id="colorWeight" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                                </linearGradient>
                                                <linearGradient id="colorMuscle" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                                </linearGradient>
                                            </defs>
                                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                                            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                                            <Tooltip />
                                            <Area type="monotone" dataKey="weight" stroke="#3b82f6" fillOpacity={1} fill="url(#colorWeight)" strokeWidth={3} />
                                            <Area type="monotone" dataKey="muscle" stroke="#10b981" fillOpacity={1} fill="url(#colorMuscle)" strokeWidth={3} />
                                        </AreaChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                                    <h5 className="font-bold text-gray-800 mb-3">Measurement History</h5>
                                    <div className="space-y-2">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-500">Chest</span>
                                            <span className="font-bold">42" (+2")</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-500">Waist</span>
                                            <span className="font-bold">32" (-4")</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-500">Arms</span>
                                            <span className="font-bold">16" (+1")</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                                    <h5 className="font-bold text-gray-800 mb-3">Health Metrics</h5>
                                    <div className="space-y-2">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-500">BMI</span>
                                            <span className="font-bold">24.5 (Normal)</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-500">Body Fat %</span>
                                            <span className="font-bold">18% (-3%)</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === "Nutrition" && (
                        <div className="space-y-8">
                            <div className="bg-gray-900 rounded-3xl p-8 text-white relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary rounded-full blur-[60px] opacity-20"></div>
                                <div className="relative z-10 text-center">
                                    <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">Daily Target</p>
                                    <h3 className="text-5xl font-black mb-2">{member.nutrition?.targetCalories || 0} <span className="text-lg font-normal text-gray-500">kcal</span></h3>
                                    <div className="inline-block px-4 py-1 bg-gray-800 rounded-full border border-gray-700 text-[10px] text-gray-400">
                                        Maintenance: {member.nutrition?.tdee || 0} kcal
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-3 gap-4">
                                <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100 text-center">
                                    <p className="text-blue-500 text-[10px] font-bold uppercase mb-1">Protein</p>
                                    <p className="text-xl font-bold text-gray-800">{member.nutrition?.protein || 0}g</p>
                                </div>
                                <div className="bg-green-50 p-4 rounded-2xl border border-green-100 text-center">
                                    <p className="text-green-500 text-[10px] font-bold uppercase mb-1">Carbs</p>
                                    <p className="text-xl font-bold text-gray-800">{member.nutrition?.carbs || 0}g</p>
                                </div>
                                <div className="bg-yellow-50 p-4 rounded-2xl border border-yellow-100 text-center">
                                    <p className="text-yellow-500 text-[10px] font-bold uppercase mb-1">Fats</p>
                                    <p className="text-xl font-bold text-gray-800">{member.nutrition?.fats || 0}g</p>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <h4 className="font-bold text-gray-800">Parameters Used</h4>
                                <div className="grid grid-cols-2 gap-3">
                                    <div className="p-3 bg-gray-50 rounded-xl border border-gray-100 flex justify-between items-center">
                                        <span className="text-xs text-gray-500">Goal</span>
                                        <span className="text-xs font-bold uppercase text-brand-dark">{member.goal || 'maintain'}</span>
                                    </div>
                                    <div className="p-3 bg-gray-50 rounded-xl border border-gray-100 flex justify-between items-center">
                                        <span className="text-xs text-gray-500">Activity</span>
                                        <span className="text-xs font-bold text-brand-dark">{member.activity || '1.2'}x</span>
                                    </div>
                                    <div className="p-3 bg-gray-50 rounded-xl border border-gray-100 flex justify-between items-center">
                                        <span className="text-xs text-gray-500">Weight</span>
                                        <span className="text-xs font-bold text-brand-dark">{member.weight || '0'} kg</span>
                                    </div>
                                    <div className="p-3 bg-gray-50 rounded-xl border border-gray-100 flex justify-between items-center">
                                        <span className="text-xs text-gray-500">Height</span>
                                        <span className="text-xs font-bold text-brand-dark">{member.height || '0'} cm</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === "Attendance" && (
                        <div className="space-y-6">
                            <div className="bg-gray-50 p-6 rounded-3xl text-center">
                                <p className="text-4xl font-black text-brand-dark">85%</p>
                                <p className="text-sm font-bold text-gray-500 mt-1 uppercase tracking-widest">Attendance Rate</p>
                            </div>

                            <div className="space-y-4">
                                <h4 className="font-bold text-gray-800">Weekly Log</h4>
                                <div className="flex justify-between gap-2">
                                    {attendanceData.map((d) => (
                                        <div key={d.day} className="flex flex-col items-center gap-2">
                                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold ${d.status === 'Present' ? 'bg-green-100 text-green-600 border border-green-200' : 'bg-red-50 text-red-400 border border-red-100'}`}>
                                                {d.status === 'Present' ? '✓' : '×'}
                                            </div>
                                            <span className="text-[10px] font-bold text-gray-400">{d.day}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-3">
                                <h4 className="font-bold text-gray-800">Recent Entry</h4>
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="flex items-center justify-between p-3 border-b border-gray-50">
                                        <div className="flex items-center gap-3">
                                            <div className="w-2 h-2 rounded-full bg-green-500"></div>
                                            <span className="text-sm font-medium text-gray-700">Jan {24 - i}, 2026</span>
                                        </div>
                                        <span className="text-xs text-gray-400 font-mono">06:30 PM - 08:15 PM</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === "Payments" && (
                        <div className="space-y-6">
                            <div className="flex justify-between items-center">
                                <h4 className="font-bold text-gray-800">Payment History</h4>
                                <button className="text-xs font-bold bg-brand-dark text-white px-3 py-1.5 rounded-lg shadow-sm">Record Payment</button>
                            </div>
                            <div className="space-y-3">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="p-4 bg-white border border-gray-100 rounded-2xl flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="5" width="20" height="14" rx="2" /><line x1="2" y1="10" x2="22" y2="10" /></svg>
                                            </div>
                                            <div>
                                                <p className="font-bold text-gray-800">Subscription - {member.plan}</p>
                                                <p className="text-[10px] text-gray-500">Method: Hand Cash • Jan 0{i}, 2026</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-bold text-gray-800">₹{i === 1 ? '4,500' : '3,500'}</p>
                                            <span className="text-[10px] text-green-500 font-bold uppercase">Success</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer Actions */}
                <div className="p-6 border-t border-gray-100 bg-gray-50/50 flex gap-4">
                    <button className="flex-1 py-3 bg-brand-dark hover:brightness-125 text-white rounded-xl font-bold shadow-lg transition-all flex items-center justify-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                        Call Member
                    </button>
                    <button className="flex-1 py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl font-bold shadow-lg transition-all flex items-center justify-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2s10 4.477 10 10z" /><path d="m9 12 2 2 4-4" /></svg>
                        Renew Plan
                    </button>
                </div>
            </div>
        </>
    );
}
