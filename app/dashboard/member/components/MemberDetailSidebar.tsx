"use client";

import { useState } from "react";
import { useGym, Bill } from "../../context/GymContext";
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
    const { addBill, updateMember, bills } = useGym();
    const [activeTab, setActiveTab] = useState("Overview");

    // Renewal Flow State
    const [renewalStep, setRenewalStep] = useState<"idle" | "select" | "summary" | "success">("idle");
    const [selectedPlan, setSelectedPlan] = useState<{ name: string, duration: number, price: number, features: string[], icon: string } | null>(null);
    const [paymentMethod, setPaymentMethod] = useState<"Cash" | "UPI" | "Card">("UPI");
    const [lastInvoice, setLastInvoice] = useState<Bill | null>(null);

    const plans = [
        {
            name: "Starter",
            duration: 1,
            price: 1500,
            icon: "🏃",
            features: ["Gym Access", "Locker Room", "1x Trainer Session"]
        },
        {
            name: "Pro",
            duration: 3,
            price: 4000,
            icon: "🔥",
            tag: "Popular",
            features: ["All Starter Features", "Nutrient Plan", "Personal Coach", "Group Classes"]
        },
        {
            name: "Elite",
            duration: 12,
            price: 14000,
            icon: "🏆",
            tag: "Best Value",
            features: ["All Pro Features", "Free Supplements", "VIP Lounge", "Family Pass (1mo)"]
        }
    ];

    if (!member) return null;

    const handleRenewClick = () => setRenewalStep("select");

    const handlePlanSelect = (plan: any) => {
        setSelectedPlan(plan);
        setRenewalStep("summary");
    };

    const handlePaymentComplete = () => {
        if (!selectedPlan) return;

        const invoiceId = `INV-${Date.now().toString().slice(-6)}`;

        // Calculate validity
        const validFrom = new Date();
        const validTo = new Date();
        validTo.setMonth(validTo.getMonth() + selectedPlan.duration);

        const billData = {
            id: Date.now(),
            invoiceNumber: invoiceId,
            memberId: member.id,
            memberName: member.name,
            date: validFrom.toISOString().split('T')[0],
            dueDate: validFrom.toISOString().split('T')[0],
            status: 'Paid',
            totalAmount: selectedPlan.price,
            paymentMethod: paymentMethod,
            items: [{
                id: '1',
                description: `Membership Renewal: ${selectedPlan.name} (${selectedPlan.duration} Mo)`,
                quantity: 1,
                price: selectedPlan.price,
                validFrom: validFrom.toISOString().split('T')[0],
                validTo: validTo.toISOString().split('T')[0]
            }]
        };

        addBill(billData);
        updateMember(member.id, {
            expiry: validTo.toISOString().split('T')[0],
            status: 'Active',
            plan: selectedPlan.name
        });

        setLastInvoice(billData as any);
        setRenewalStep("success");
    };

    const handleWhatsAppShare = () => {
        if (!lastInvoice) return;
        const message = `Hi ${member.name}, your payment of ₹${lastInvoice.totalAmount} for ${selectedPlan?.name} renewal is successful. Invoice: ${lastInvoice.invoiceNumber}. Thank you!`;
        window.open(`https://wa.me/${member.phone}?text=${encodeURIComponent(message)}`, '_blank');
    };

    const handleDownloadPDF = () => {
        window.print();
    };

    const memberBills = bills.filter(b => b.memberId === member.id);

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
                <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 md:space-y-8">

                    {activeTab === "Overview" && (
                        <div className="space-y-6">
                            {/* Renewal Reminder */}
                            {(() => {
                                const expiryDate = new Date(member.expiry);
                                const today = new Date();
                                const diffDays = Math.ceil((expiryDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
                                if (diffDays <= 7) {
                                    return (
                                        <div className="p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center justify-between animate-pulse">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 bg-red-100 text-red-600 rounded-full flex items-center justify-center">
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>
                                                </div>
                                                <div>
                                                    <p className="text-sm font-bold text-red-800">Plan Expiring Soon!</p>
                                                    <p className="text-xs text-red-600">{diffDays < 0 ? 'Expired' : `Expires in ${diffDays} days`}</p>
                                                </div>
                                            </div>
                                            <button
                                                onClick={() => setRenewalStep("select")}
                                                className="px-4 py-2 bg-red-600 text-white text-xs font-bold rounded-xl shadow-lg hover:bg-red-700 transition-all"
                                            >
                                                Renew Now
                                            </button>
                                        </div>
                                    );
                                }
                                return null;
                            })()}

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="p-4 bg-orange-50 rounded-2xl border border-orange-100">
                                    <p className="text-xs font-bold text-orange-400 uppercase tracking-widest mb-1">Current Plan</p>
                                    <p className="text-lg font-bold text-gray-800">{member.plan} Package</p>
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
                                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 bg-white border border-gray-100 rounded-xl hover:shadow-md transition gap-4">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 bg-green-50 text-green-600 rounded-lg shrink-0">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /><rect x="8" y="2" width="8" height="4" rx="1" ry="1" /></svg>
                                            </div>
                                            <div>
                                                <p className="font-bold text-gray-800 text-sm">Advanced Fat Loss Diet</p>
                                                <p className="text-[10px] text-gray-500">Updated 2 days ago</p>
                                            </div>
                                        </div>
                                        <button className="text-brand-dark font-bold text-xs uppercase tracking-wider w-full sm:w-auto p-2 sm:p-0 bg-gray-50 sm:bg-transparent rounded-lg">View Chart</button>
                                    </div>
                                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 bg-white border border-gray-100 rounded-xl hover:shadow-md transition gap-4">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 bg-purple-50 text-purple-600 rounded-lg shrink-0">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 18h8" /><path d="M3 22h18" /><path d="M14 22a7 7 0 1 0 0-14h-1" /><path d="M9 14h5" /><path d="M9 12v2.5" /><path d="M12 10.5V12" /><path d="M7 8v12" /></svg>
                                            </div>
                                            <div>
                                                <p className="font-bold text-gray-800 text-sm">Push-Pull-Legs V2</p>
                                                <p className="text-[10px] text-gray-500">Duration: 12 Weeks</p>
                                            </div>
                                        </div>
                                        <button className="text-brand-dark font-bold text-xs uppercase tracking-wider w-full sm:w-auto p-2 sm:p-0 bg-gray-50 sm:bg-transparent rounded-lg">View Workout</button>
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
                                <div className="flex justify-between gap-2 overflow-x-auto no-scrollbar pb-2">
                                    {attendanceData.map((d) => (
                                        <div key={d.day} className="flex flex-col items-center gap-2 min-w-[50px]">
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
                                <button
                                    onClick={() => setRenewalStep("select")}
                                    className="text-xs font-bold bg-brand-dark text-white px-3 py-1.5 rounded-lg shadow-sm"
                                >
                                    Record Payment
                                </button>
                            </div>
                            <div className="space-y-3">
                                {memberBills.length > 0 ? memberBills.map((bill, i) => (
                                    <div key={i} className="p-4 bg-white border border-gray-100 rounded-2xl flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="5" width="20" height="14" rx="2" /><line x1="2" y1="10" x2="22" y2="10" /></svg>
                                            </div>
                                            <div>
                                                <p className="font-bold text-gray-800">#{bill.invoiceNumber}</p>
                                                <p className="text-[10px] text-gray-500">{bill.paymentMethod} • {bill.date}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-bold text-gray-800">₹{bill.totalAmount.toLocaleString()}</p>
                                            <span className={`text-[10px] font-bold uppercase ${bill.status === 'Paid' ? 'text-green-500' : 'text-amber-500'}`}>{bill.status}</span>
                                        </div>
                                    </div>
                                )) : (
                                    <div className="text-center py-10">
                                        <p className="text-gray-400 text-xs italic">No payment history found</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>

                {/* Renewal Process Overlays */}
                {renewalStep !== "idle" && (
                    <div className="absolute inset-0 z-[60] bg-white flex flex-col p-8 animate-in slide-in-from-bottom-5 duration-300">
                        <div className="flex justify-between items-center mb-8">
                            <h3 className="text-2xl font-black italic uppercase tracking-tighter">
                                {renewalStep === "select" && "Select Renewal Plan"}
                                {renewalStep === "summary" && "Payment Summary"}
                                {renewalStep === "success" && "Success!"}
                            </h3>
                            {renewalStep !== "success" && (
                                <button onClick={() => setRenewalStep("idle")} className="p-2 hover:bg-gray-100 rounded-full">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" x2="6" y1="6" y2="18" /><line x1="6" x2="18" y1="6" y2="18" /></svg>
                                </button>
                            )}
                        </div>

                        {renewalStep === "select" && (
                            <div className="space-y-4 overflow-y-auto no-scrollbar pb-10">
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-[0.2em] mb-2 text-center">Fuel your progress with an upgrade</p>
                                {plans.map((p, i) => (
                                    <div
                                        key={i}
                                        onClick={() => handlePlanSelect(p)}
                                        className="p-6 bg-white border-2 border-gray-100 hover:border-brand-primary rounded-[2rem] cursor-pointer transition-all group relative overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1"
                                    >
                                        {p.tag && (
                                            <div className="absolute top-0 right-0 bg-brand-primary text-brand-dark px-6 py-1.5 text-[10px] font-black uppercase tracking-widest rounded-bl-2xl shadow-sm">
                                                {p.tag}
                                            </div>
                                        )}
                                        <div className="flex justify-between items-start mb-4">
                                            <div className="flex items-center gap-4">
                                                <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center text-3xl shadow-inner group-hover:scale-110 transition-transform">
                                                    {p.icon}
                                                </div>
                                                <div>
                                                    <h4 className="font-black text-xl text-gray-800 uppercase tracking-tight italic leading-none">{p.name}</h4>
                                                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">{p.duration} Month Unlimited</p>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-3xl font-black text-brand-dark italic leading-none">₹{p.price.toLocaleString()}</p>
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-1 gap-2 border-t border-gray-50 pt-4 mt-2">
                                            {p.features.map((feat, idx) => (
                                                <div key={idx} className="flex items-center gap-2 text-[10px] font-bold text-gray-500 uppercase">
                                                    <svg className="text-brand-primary shrink-0" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                                                    {feat}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {renewalStep === "summary" && selectedPlan && (
                            <div className="flex-1 flex flex-col space-y-8">
                                <div className="bg-gray-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-2xl">
                                    <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-primary rounded-full blur-[80px] opacity-20"></div>
                                    <div className="space-y-6 relative z-10">
                                        <div className="flex justify-between items-center border-b border-white/10 pb-4">
                                            <div className="bg-brand-primary/20 p-3 rounded-2xl text-2xl">{selectedPlan.icon}</div>
                                            <div className="text-right">
                                                <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Selected Plan</p>
                                                <h4 className="text-2xl font-black italic uppercase tracking-tight text-brand-primary">{selectedPlan.name}</h4>
                                            </div>
                                        </div>
                                        <div className="space-y-4">
                                            <div className="flex justify-between items-center text-sm font-bold uppercase tracking-widest text-gray-400">
                                                <span>Base Price</span>
                                                <span className="text-white">₹{selectedPlan.price.toLocaleString()}</span>
                                            </div>
                                            <div className="flex justify-between items-center text-sm font-bold uppercase tracking-widest text-gray-400">
                                                <span>Tax (GST 0%)</span>
                                                <span className="text-white">₹0</span>
                                            </div>
                                            <div className="flex justify-between items-center pt-4 border-t border-white/10">
                                                <span className="text-xl font-black italic uppercase text-brand-primary">Total Payable</span>
                                                <span className="text-3xl font-black italic">₹{selectedPlan.price.toLocaleString()}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 text-center">Payment Method</p>
                                    <div className="grid grid-cols-3 gap-3">
                                        {(['UPI', 'Cash', 'Card'] as const).map(method => (
                                            <button
                                                key={method}
                                                onClick={() => setPaymentMethod(method)}
                                                className={`py-4 rounded-2xl border-2 transition-all font-black uppercase tracking-widest text-[10px] flex flex-col items-center gap-2 ${paymentMethod === method ? 'border-brand-primary bg-brand-primary/5 text-brand-dark' : 'border-gray-100 text-gray-400 hover:border-gray-200'}`}
                                            >
                                                {method === 'UPI' && <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>}
                                                {method === 'Cash' && <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="12" x="2" y="6" rx="2" /><circle cx="12" cy="12" r="2" /><path d="M6 12h.01M18 12h.01" /></svg>}
                                                {method === 'Card' && <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="5" rx="2" /><line x1="2" x2="22" y1="10" y2="10" /></svg>}
                                                {method}
                                            </button>
                                        ))}
                                    </div>
                                    <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 flex justify-between items-center mt-2">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 bg-white rounded-lg shadow-sm">🗓️</div>
                                            <div>
                                                <p className="text-[10px] font-black uppercase text-gray-400 leading-none">Validity Range</p>
                                                <p className="text-xs font-bold text-gray-800 mt-1">
                                                    {new Date().toLocaleDateString('en-GB')} - {(() => {
                                                        const d = new Date();
                                                        d.setMonth(d.getMonth() + selectedPlan.duration);
                                                        return d.toLocaleDateString('en-GB');
                                                    })()}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <button
                                    onClick={handlePaymentComplete}
                                    className="w-full py-5 bg-brand-dark text-white rounded-[2rem] font-black uppercase tracking-[0.2em] shadow-2xl hover:brightness-125 transition-all active:scale-95 flex items-center justify-center gap-3 mt-auto"
                                >
                                    Confirm Transaction
                                </button>
                            </div>
                        )}

                        {renewalStep === "success" && lastInvoice && (
                            <div className="flex-1 flex flex-col space-y-6 overflow-y-auto no-scrollbar">
                                <div className="flex flex-col items-center text-center space-y-4">
                                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center animate-in zoom-in duration-500">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                                    </div>
                                    <div>
                                        <h4 className="text-3xl font-black italic uppercase tracking-tighter text-brand-dark">Transaction Successful</h4>
                                        <p className="text-gray-400 font-bold uppercase text-[10px] tracking-widest mt-1 italic">Generated Invoice #{lastInvoice.invoiceNumber}</p>
                                    </div>
                                </div>

                                {/* Mini Invoice Preview */}
                                <div className="bg-white border-2 border-dashed border-gray-200 rounded-3xl p-6 space-y-4 shadow-inner relative overflow-hidden">
                                    <div className="absolute top-0 right-0 p-2 bg-gray-50 rounded-bl-xl text-[10px] font-black uppercase text-gray-400">Preview</div>
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Plan Details</p>
                                            <h5 className="text-lg font-black text-gray-800 uppercase italic mt-1">{selectedPlan?.name}</h5>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Method</p>
                                            <p className="text-sm font-bold text-gray-800 uppercase mt-1">{lastInvoice.paymentMethod}</p>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4 border-y border-gray-100 py-4 italic">
                                        <div>
                                            <p className="text-[8px] font-black uppercase text-gray-400 tracking-widest">From Date</p>
                                            <p className="text-xs font-black text-gray-700">{new Date(lastInvoice.items[0].validFrom!).toLocaleDateString('en-GB')}</p>
                                        </div>
                                        <div>
                                            <p className="text-[8px] font-black uppercase text-gray-400 tracking-widest">To Date</p>
                                            <p className="text-xs font-black text-gray-700">{new Date(lastInvoice.items[0].validTo!).toLocaleDateString('en-GB')}</p>
                                        </div>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <p className="text-[10px] font-black uppercase text-gray-400">Total Paid</p>
                                        <p className="text-2xl font-black italic text-brand-dark">₹{lastInvoice.totalAmount.toLocaleString()}</p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <button
                                        onClick={handleWhatsAppShare}
                                        className="p-5 bg-green-50 border-2 border-green-100 rounded-[2rem] flex flex-col items-center gap-2 group hover:bg-green-600 transition-all hover:scale-105"
                                    >
                                        <svg className="text-green-600 group-hover:text-white transition-colors" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                                        <span className="text-[10px] font-black uppercase text-green-600 group-hover:text-white transition-colors tracking-widest">Share Info</span>
                                    </button>
                                    <button
                                        onClick={handleDownloadPDF}
                                        className="p-5 bg-blue-50 border-2 border-blue-100 rounded-[2rem] flex flex-col items-center gap-2 group hover:bg-blue-600 transition-all hover:scale-105"
                                    >
                                        <svg className="text-blue-600 group-hover:text-white transition-colors" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" x2="12" y1="15" y2="3" /></svg>
                                        <span className="text-[10px] font-black uppercase text-blue-600 group-hover:text-white transition-colors tracking-widest">Print PDF</span>
                                    </button>
                                </div>

                                <button
                                    onClick={() => { setRenewalStep("idle"); onClose(); }}
                                    className="w-full py-4 bg-gray-900 text-white rounded-[2rem] font-black uppercase tracking-widest mt-auto border-4 border-gray-900 hover:bg-white hover:text-gray-900 transition-all"
                                >
                                    Return to Terminal
                                </button>
                            </div>
                        )}
                    </div>
                )}

                {/* PRINTABLE INVOICE AREA (Hidden normally) */}
                <div id="printable-invoice" className="hidden print:block fixed inset-0 bg-white p-12 z-[9999]">
                    {lastInvoice && (
                        <div className="max-w-4xl mx-auto border-2 border-gray-200 p-10 rounded-3xl">
                            <div className="flex justify-between items-start mb-10 border-b-4 border-brand-dark pb-8">
                                <div>
                                    <h1 className="text-4xl font-black italic text-brand-dark uppercase tracking-tighter">FITGYM CRM</h1>
                                    <p className="text-xs font-bold text-gray-500 uppercase mt-1 tracking-widest">Premium Fitness Solutions</p>
                                </div>
                                <div className="text-right">
                                    <h2 className="text-2xl font-black italic uppercase">Tax Invoice</h2>
                                    <p className="text-xs font-bold text-gray-500 uppercase mt-1">Invoice: #{lastInvoice?.invoiceNumber}</p>
                                    <p className="text-xs font-bold text-gray-500 uppercase mt-1">Date: {lastInvoice?.date}</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-10 mb-10">
                                <div>
                                    <h3 className="text-[10px] font-black uppercase text-gray-400 tracking-[0.3em] mb-2">Member Details</h3>
                                    <p className="text-xl font-black text-gray-800 uppercase italic">{member.name}</p>
                                    <p className="text-sm font-bold text-gray-500 mt-1">{member.phone}</p>
                                    <p className="text-sm font-bold text-gray-500">{member.email || ''}</p>
                                </div>
                                <div className="text-right bg-gray-50 p-6 rounded-2xl border border-gray-100">
                                    <h3 className="text-[10px] font-black uppercase text-gray-400 tracking-[0.3em] mb-2">Membership Status</h3>
                                    <p className="text-lg font-black text-brand-dark uppercase italic">{selectedPlan?.name}</p>
                                    <p className="text-xs font-bold text-gray-600 mt-2 italic shadow-sm bg-white inline-block px-3 py-1 rounded-full border border-gray-100">
                                        Validity: {new Date(lastInvoice.items[0].validFrom!).toLocaleDateString('en-GB')} to {new Date(lastInvoice.items[0].validTo!).toLocaleDateString('en-GB')}
                                    </p>
                                </div>
                            </div>

                            <table className="w-full text-left mb-10">
                                <thead>
                                    <tr className="border-b-2 border-gray-200 text-[10px] font-black uppercase tracking-widest text-gray-400">
                                        <th className="py-4">Description</th>
                                        <th className="py-4 text-center">Duration</th>
                                        <th className="py-4 text-right">Amount</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr className="border-b border-gray-100">
                                        <td className="py-6">
                                            <p className="font-black text-gray-800 uppercase italic">{lastInvoice.items[0].description}</p>
                                            <p className="text-[10px] text-gray-400 font-bold mt-1">From: {new Date(lastInvoice.items[0].validFrom!).toLocaleDateString('en-GB')} To: {new Date(lastInvoice.items[0].validTo!).toLocaleDateString('en-GB')}</p>
                                        </td>
                                        <td className="py-6 text-center font-bold text-gray-600">{selectedPlan?.duration} Months</td>
                                        <td className="py-6 text-right font-black text-lg">₹{lastInvoice.totalAmount.toLocaleString()}</td>
                                    </tr>
                                </tbody>
                            </table>

                            <div className="flex justify-between items-center bg-brand-dark text-white p-6 rounded-2xl">
                                <div>
                                    <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/50">Payment Method</p>
                                    <p className="text-xl font-black italic uppercase text-brand-primary">{lastInvoice.paymentMethod}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/50">Total Amount Received</p>
                                    <p className="text-3xl font-black italic">₹{lastInvoice.totalAmount.toLocaleString()}</p>
                                </div>
                            </div>

                            <div className="mt-10 pt-10 border-t border-gray-100 text-center">
                                <p className="text-[10px] font-black uppercase text-gray-400 tracking-[0.5em]">Thank you for your business!</p>
                                <p className="text-[8px] font-bold text-gray-300 mt-4 italic underline decoration-brand-dark">This is a system-generated invoice</p>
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
                    <button
                        onClick={handleRenewClick}
                        className="flex-1 py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl font-bold shadow-lg transition-all flex items-center justify-center gap-2"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2s10 4.477 10 10z" /><path d="m9 12 2 2 4-4" /></svg>
                        Renew Plan
                    </button>
                </div>
            </div>
        </>
    );
}
