"use client";

import { useGym, SubscriptionPlan } from "../context/GymContext";

interface UpgradeModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function UpgradeModal({ isOpen, onClose }: UpgradeModalProps) {
    const { settings, updateSettings } = useGym();

    if (!isOpen) return null;

    const plans: {
        name: SubscriptionPlan,
        price: string,
        features: string[],
        color: string,
        description: string,
        recommended?: boolean
    }[] = [
            {
                name: 'Starter',
                price: "2,999",
                description: "CORE ESSENTIALS",
                color: "bg-white border-gray-100",
                features: ["Dashboard Metrics", "Member Tracking", "Workout Builder", "Diet Planner", "Reports"]
            },
            {
                name: 'Pro',
                price: "5,499",
                description: "BUSINESS SCALE",
                color: "bg-white border-brand-primary shadow-[0_0_40px_-15px_rgba(206,255,5,0.2)]",
                features: ["All Starter features", "Schedule Manager", "Trainer Analytics", "Invoices", "Batch Control"],
                recommended: true
            },
            {
                name: 'Elite',
                price: "8,999",
                description: "THE POWERHOUSE",
                color: "bg-[#0A0A0A] border-white/10 text-white",
                features: ["All Pro features", "POS Store Module", "Inventory Core", "Advanced AI", "Priority Support"]
            }
        ];

    const handleUpgrade = (plan: SubscriptionPlan) => {
        updateSettings({
            currentPlan: plan,
            posEnabled: plan === 'Elite'
        });
        onClose();
    };

    return (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/95 backdrop-blur-2xl" onClick={onClose} />

            {/* Modal Container */}
            <div className="relative w-full max-w-6xl bg-transparent animate-in fade-in zoom-in duration-500 rounded-[3rem]">

                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute -top-4 -right-4 md:top-4 md:right-4 z-[210] p-3 bg-white/5 hover:bg-brand-primary hover:text-brand-dark text-white rounded-full transition-all duration-300 border border-white/10 group active:scale-95 shadow-2xl"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                </button>

                <div className="py-6 px-4">
                    {/* Compact Header */}
                    <div className="relative text-center mb-8 space-y-2">
                        <div className="inline-block bg-brand-primary/10 border border-brand-primary/20 px-4 py-1 rounded-full">
                            <span className="text-[9px] font-black text-brand-primary uppercase tracking-[0.3em]">Imperial Pricing</span>
                        </div>
                        <h2 className="text-3xl md:text-5xl font-black text-white italic tracking-tighter uppercase leading-none">
                            COMMAND YOUR <span className="text-brand-primary">GYM</span>
                        </h2>
                        <p className="text-gray-500 font-bold text-[10px] uppercase tracking-[0.2em]">High-performance digital infrastructure for elite operations.</p>
                    </div>

                    {/* Compact Plans Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
                        {plans.map((plan) => (
                            <div
                                key={plan.name}
                                className={`group relative rounded-[2.5rem] p-6 md:p-8 border-2 transition-all duration-500 flex flex-col hover:border-brand-primary/50 ${plan.color} ${settings.currentPlan === plan.name ? 'ring-4 ring-brand-primary/20' : ''}`}
                            >
                                {plan.recommended && (
                                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-primary text-black px-4 py-1 rounded-full text-[9px] font-black uppercase tracking-widest shadow-lg">
                                        MOST POPULAR
                                    </div>
                                )}

                                <div className="flex justify-between items-center mb-4">
                                    <div>
                                        <h3 className={`text-xl font-black italic uppercase tracking-tighter ${plan.name === 'Elite' ? 'text-white' : 'text-gray-900'}`}>{plan.name}</h3>
                                        <p className="text-[8px] font-bold text-gray-500 tracking-[0.2em]">{plan.description}</p>
                                    </div>
                                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${plan.name === 'Elite' ? 'bg-white/5 border border-white/10' : 'bg-gray-50'}`}>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={plan.name === 'Elite' ? 'text-brand-primary' : 'text-gray-400'}><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" /></svg>
                                    </div>
                                </div>

                                <div className="mb-6 flex items-baseline gap-1">
                                    <span className={`text-[8px] font-black uppercase tracking-widest ${plan.name === 'Elite' ? 'text-gray-500' : 'text-gray-400'}`}>INR</span>
                                    <span className={`text-4xl font-black italic tracking-tighter ${plan.name === 'Elite' ? 'text-white' : 'text-black'}`}>₹{plan.price}</span>
                                    <span className={`text-[8px] font-bold uppercase tracking-widest ${plan.name === 'Elite' ? 'text-gray-500' : 'text-gray-400'}`}>/ Yr</span>
                                </div>

                                <div className="flex-1 space-y-3 mb-8">
                                    {plan.features.map((feature, i) => (
                                        <div key={i} className="flex items-center gap-3">
                                            <div className={`w-4 h-4 rounded-md flex items-center justify-center shrink-0 ${plan.name === 'Elite' ? 'bg-brand-primary text-black' : 'bg-black text-white'}`}>
                                                <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
                                            </div>
                                            <span className={`text-[10px] font-black uppercase tracking-wide ${plan.name === 'Elite' ? 'text-gray-400' : 'text-gray-600'}`}>{feature}</span>
                                        </div>
                                    ))}
                                </div>

                                <button
                                    onClick={() => handleUpgrade(plan.name)}
                                    disabled={settings.currentPlan === plan.name}
                                    className={`w-full py-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] transition-all duration-300 ${plan.name === 'Elite'
                                            ? 'bg-brand-primary text-black hover:scale-[1.02]'
                                            : 'bg-black text-white hover:bg-brand-primary hover:text-black hover:scale-[1.02]'
                                        } disabled:opacity-30 disabled:cursor-not-allowed shadow-xl`}
                                >
                                    {settings.currentPlan === plan.name ? "ACTIVE PLAN" : "UPGRADE NOW"}
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
