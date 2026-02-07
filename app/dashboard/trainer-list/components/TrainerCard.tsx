"use client";

import { Trainer } from "../../context/GymContext";

interface TrainerCardProps {
    trainer: Trainer;
    onEdit: (trainer: Trainer) => void;
    onDelete: (id: number) => void;
}

export default function TrainerCard({ trainer, onEdit, onDelete }: TrainerCardProps) {
    return (
        <div className="group relative bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col">
            {/* TOP DECORATION */}
            <div className="h-2 bg-brand-primary w-full" />

            <div className="p-6 flex-1">
                {/* AVATAR & NAME */}
                <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-full bg-brand-dark text-brand-primary flex items-center justify-center font-bold text-xl shadow-lg">
                            {trainer.name.charAt(0)}
                        </div>
                        <div>
                            <h3 className="font-bold text-gray-800 text-lg group-hover:text-brand-dark transition-colors">{trainer.name}</h3>
                            <p className="text-sm text-gray-500">{trainer.email}</p>
                        </div>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${trainer.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-500'
                        }`}>
                        {trainer.status}
                    </div>
                </div>

                {/* SPECIALIZATIONS */}
                <div className="flex flex-wrap gap-2 mb-6">
                    {trainer.specialization.map((spec: string) => (
                        <span key={spec} className="bg-brand-primary/10 text-brand-dark text-[11px] font-bold px-2 py-0.5 rounded-md border border-brand-primary/20">
                            {spec}
                        </span>
                    ))}
                </div>

                {/* STATS GRID */}
                <div className="grid grid-cols-3 gap-4 py-4 border-t border-b border-gray-50 mb-6">
                    <div className="text-center">
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tight">Exp</p>
                        <p className="text-sm font-bold text-gray-800">{trainer.experience}</p>
                    </div>
                    <div className="text-center border-l border-r border-gray-50">
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tight">Rating</p>
                        <div className="flex items-center justify-center gap-1 text-sm font-bold text-gray-800">
                            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="currentColor" className="text-amber-400"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
                            {trainer.rating}
                        </div>
                    </div>
                    <div className="text-center">
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tight">Clients</p>
                        <p className="text-sm font-bold text-gray-800">{trainer.clientsCount}</p>
                    </div>
                </div>

                {/* PERMISSIONS PREVIEW */}
                <div className="mb-6">
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tight mb-2">Access Rights</p>
                    <div className="flex flex-wrap gap-1">
                        {trainer.permissions.slice(0, 3).map((perm: string) => (
                            <span key={perm} className="text-[10px] bg-gray-50 text-gray-600 px-2 py-0.5 rounded-full border border-gray-100">
                                {perm}
                            </span>
                        ))}
                        {trainer.permissions.length > 3 && (
                            <span className="text-[10px] text-gray-400 font-medium px-1">+{trainer.permissions.length - 3} more</span>
                        )}
                    </div>
                </div>
            </div>

            {/* ACTIONS */}
            <div className="p-4 bg-gray-50 flex gap-2">
                <button
                    onClick={() => onEdit(trainer)}
                    className="flex-1 bg-white hover:bg-brand-primary hover:text-brand-dark text-gray-700 font-bold text-sm py-2 px-4 rounded-xl border border-gray-200 transition-all flex items-center justify-center gap-2 shadow-sm"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" /><path d="m15 5 4 4" /></svg>
                    Edit
                </button>
                <button
                    onClick={() => onDelete(trainer.id)}
                    className="bg-white hover:bg-red-50 text-red-500 p-2 rounded-xl border border-gray-200 transition-all shadow-sm"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /><line x1="10" x2="10" y1="11" y2="17" /><line x1="14" x2="14" y1="11" y2="17" /></svg>
                </button>
            </div>
        </div>
    );
}
