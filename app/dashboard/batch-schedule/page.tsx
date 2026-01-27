"use client";

import { useState } from "react";

const Icons = {
    Plus: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="M12 5v14" /></svg>
    ),
    Clock: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
    ),
    Users: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
    ),
    Trainer: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="m16 9 2 2 4-4" /></svg>
    ),
    ChevronLeft: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
    ),
    ChevronRight: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
    )
};

import { useGym } from "../context/GymContext";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const timeSlots = ["06:00 AM", "07:00 AM", "08:00 AM", "09:00 AM", "10:00 AM", "04:00 PM", "05:00 PM", "06:00 PM", "07:00 PM", "08:00 PM"];

export default function BatchSchedulePage() {
    const { batches, addBatch, updateBatch, deleteBatch } = useGym();
    const [showForm, setShowForm] = useState(false);
    const [activeDay, setActiveDay] = useState("Monday");
    const [editingBatch, setEditingBatch] = useState<any>(null);

    // FORM STATE
    const [formName, setFormName] = useState("");
    const [formDay, setFormDay] = useState("Monday");
    const [formTime, setFormTime] = useState(timeSlots[0]);
    const [formTrainer, setFormTrainer] = useState("John Wick");
    const [formCapacity, setFormCapacity] = useState(15);
    const [formColor, setFormColor] = useState("bg-brand-primary text-brand-dark border-brand-primary/20");

    const getBatchesForSlot = (day: string, time: string) => {
        return batches.filter(b => b.day === day && b.time === time);
    };

    const handleSaveBatch = (e: React.FormEvent) => {
        e.preventDefault();
        const batchData = {
            name: formName,
            day: formDay,
            time: formTime,
            trainer: formTrainer,
            capacity: Number(formCapacity),
            joined: editingBatch ? editingBatch.joined : 0,
            color: formColor
        };

        if (editingBatch) {
            updateBatch(editingBatch.id, batchData);
        } else {
            addBatch(batchData);
        }
        setShowForm(false);
        setEditingBatch(null);
        resetForm();
    };

    const handleEditBatch = (batch: any) => {
        setEditingBatch(batch);
        setFormName(batch.name);
        setFormDay(batch.day);
        setFormTime(batch.time);
        setFormTrainer(batch.trainer);
        setFormCapacity(batch.capacity);
        setFormColor(batch.color);
        setShowForm(true);
    };

    const handleDeleteBatch = (id: number) => {
        if (confirm("Are you sure you want to delete this batch?")) {
            deleteBatch(id);
        }
    };

    const resetForm = () => {
        setFormName("");
        setFormDay("Monday");
        setFormTime(timeSlots[0]);
        setFormTrainer("John Wick");
        setFormCapacity(15);
        setFormColor("bg-brand-primary text-brand-dark border-brand-primary/20");
    };

    return (
        <div className="p-8 max-w-[1600px] mx-auto min-h-screen bg-brand-dark pb-20 rounded-[3rem] my-4 shadow-2xl">
            {/* HEADER */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                <div>
                    <h1 className="text-5xl font-black text-brand-primary tracking-tighter uppercase italic">Batch Schedules</h1>
                    <p className="text-white/40 mt-2 font-bold uppercase text-xs tracking-[0.2em]">Manage group classes, capacity, and trainers.</p>
                </div>
                <div className="flex items-center gap-4">
                    <button className="flex items-center gap-2 bg-white/5 border border-white/10 text-white px-6 py-3.5 rounded-2xl font-black hover:bg-white/10 transition-all shadow-sm uppercase text-xs tracking-wider">
                        Export PDF
                    </button>
                    <button
                        onClick={() => { resetForm(); setShowForm(true); }}
                        className="flex items-center gap-2 bg-brand-primary text-brand-dark px-8 py-4 rounded-2xl font-black shadow-2xl shadow-brand-primary/20 hover:scale-105 active:scale-95 transition-all uppercase text-sm tracking-tighter"
                    >
                        {Icons.Plus}
                        Create New Batch
                    </button>
                </div>
            </div>

            {/* QUICK STATS */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
                {[
                    { label: "Total Batches", value: batches.length, color: "text-brand-primary", bg: "bg-brand-primary/10" },
                    { label: "Active Today", value: "4", color: "text-white", bg: "bg-white/10" },
                    { label: "Total Capacity", value: batches.reduce((acc, b) => acc + b.capacity, 0), color: "text-brand-primary", bg: "bg-brand-primary/10" },
                    { label: "Full Batches", value: batches.filter(b => b.joined >= b.capacity).length, color: "text-red-400", bg: "bg-red-500/10" },
                ].map((stat, i) => (
                    <div key={i} className="bg-white/5 p-8 rounded-[2.5rem] border border-white/5 flex items-center justify-between group hover:bg-white/[0.08] transition-all">
                        <div>
                            <p className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] mb-2">{stat.label}</p>
                            <p className={`text-4xl font-black tracking-tighter ${stat.color}`}>{stat.value}</p>
                        </div>
                        <div className={`w-14 h-14 rounded-2xl ${stat.bg} flex items-center justify-center border border-white/5 shadow-inner`}>
                            <div className={`w-2 h-2 rounded-full ${stat.color.replace('text-', 'bg-')}`}></div>
                        </div>
                    </div>
                ))}
            </div>

            {/* DAY SELECTOR (MOBILE) */}
            {/* MOBILE DAY SELECTOR */}
            <div className="flex md:hidden gap-2 mb-6 overflow-x-auto pb-2 no-scrollbar">
                {days.map(d => (
                    <button
                        key={d}
                        onClick={() => setActiveDay(d)}
                        className={`px-6 py-3 rounded-xl font-bold text-sm whitespace-nowrap transition-all ${activeDay === d ? "bg-brand-primary text-brand-dark shadow-lg" : "bg-white/5 text-white/40 border border-white/10"}`}
                    >
                        {d}
                    </button>
                ))}
            </div>

            {/* SCHEDULE GRID */}
            <div className="bg-white/5 rounded-[3rem] border border-white/10 shadow-3xl overflow-hidden backdrop-blur-3xl">
                <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                        <thead>
                            <tr className="bg-black/40">
                                <th className="p-8 text-left text-[10px] font-black text-white/40 uppercase tracking-[0.2em] border-r border-white/5 w-40">Time Schedule</th>
                                {days.map(day => (
                                    <th key={day} className={`p-8 text-center text-[11px] font-black uppercase tracking-[0.2em] border-r border-white/5 min-w-[240px] transition-all ${activeDay === day ? "text-brand-primary bg-brand-primary/5" : "text-white/60"}`}>
                                        <div className="flex flex-col items-center gap-1">
                                            {day}
                                            {activeDay === day && <div className="w-1.5 h-1.5 rounded-full bg-brand-primary mt-1 shadow-[0_0_10px_rgba(206,255,5,0.8)]"></div>}
                                        </div>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {timeSlots.map((time, timeIdx) => (
                                <tr key={time} className={timeIdx % 2 === 0 ? "bg-transparent" : "bg-white/[0.02]"}>
                                    <td className="p-8 border-r border-white/5 text-[11px] font-black text-white/30 whitespace-nowrap uppercase tracking-widest">
                                        {time}
                                    </td>
                                    {days.map(day => {
                                        const dayBatches = getBatchesForSlot(day, time);
                                        return (
                                            <td key={`${day}-${time}`} className={`p-4 border-r border-white/5 min-h-[160px] vertical-top transition-all ${activeDay === day ? "bg-brand-primary/[0.02]" : ""}`}>
                                                <div className="space-y-4">
                                                    {dayBatches.map(batch => (
                                                        <div
                                                            key={batch.id}
                                                            onClick={() => handleEditBatch(batch)}
                                                            className={`p-6 rounded-[2.5rem] border ${batch.color.includes('bg-brand-primary') ? 'bg-brand-primary border-brand-primary' : 'bg-white/5 border-white/10'} group/card cursor-pointer hover:scale-[1.03] hover:shadow-2xl transition-all duration-300 relative overflow-hidden min-h-[160px] flex flex-col justify-between shadow-lg`}
                                                        >
                                                            {/* Glow Effect */}
                                                            <div className={`absolute -right-4 -top-4 w-20 h-20 rounded-full blur-3xl opacity-20 ${batch.color.includes('bg-brand-primary') ? 'bg-brand-dark' : 'bg-brand-primary'}`}></div>

                                                            {/* Status & Actions */}
                                                            <div className="absolute top-5 right-5 flex gap-2 items-center z-10">
                                                                <button
                                                                    onClick={(e) => { e.stopPropagation(); handleDeleteBatch(batch.id); }}
                                                                    className={`p-2 rounded-xl transition-all ${batch.color.includes('bg-brand-primary') ? 'bg-brand-dark/10 hover:bg-brand-dark hover:text-white text-brand-dark' : 'bg-white/10 hover:bg-red-500 hover:text-white text-white/60'} opacity-0 group-hover/card:opacity-100`}
                                                                >
                                                                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /></svg>
                                                                </button>
                                                                {batch.joined >= batch.capacity ? (
                                                                    <span className="text-[9px] bg-red-500 text-white px-3 py-1.5 rounded-full font-black uppercase tracking-widest shadow-lg">Full</span>
                                                                ) : (
                                                                    <span className={`text-[9px] ${batch.color.includes('bg-brand-primary') ? 'bg-brand-dark text-white' : 'bg-brand-primary text-brand-dark'} px-3 py-1.5 rounded-full font-black uppercase tracking-widest shadow-lg`}>Live</span>
                                                                )}
                                                            </div>

                                                            <div className="relative">
                                                                <h4 className={`font-black text-xl leading-tight mb-2 uppercase italic tracking-tighter ${batch.color.includes('bg-brand-primary') ? 'text-brand-dark' : 'text-white'}`}>{batch.name}</h4>
                                                                <div className="flex flex-wrap gap-3">
                                                                    <div className={`flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest ${batch.color.includes('bg-brand-primary') ? 'text-brand-dark/60' : 'text-white/40'}`}>
                                                                        <span className="opacity-50">{Icons.Trainer}</span>
                                                                        {batch.trainer}
                                                                    </div>
                                                                </div>
                                                            </div>

                                                            <div className="mt-6 relative">
                                                                <div className="flex items-center justify-between mb-2.5">
                                                                    <span className={`text-[9px] font-black uppercase tracking-[0.2em] ${batch.color.includes('bg-brand-primary') ? 'text-brand-dark/40' : 'text-white/30'}`}>Capacity</span>
                                                                    <span className={`text-xs font-black ${batch.color.includes('bg-brand-primary') ? 'text-brand-dark' : 'text-white'}`}>{batch.joined} / {batch.capacity}</span>
                                                                </div>
                                                                {/* Batch Progress Bar */}
                                                                <div className={`h-2 rounded-full overflow-hidden ${batch.color.includes('bg-brand-primary') ? 'bg-brand-dark/10' : 'bg-white/10'}`}>
                                                                    <div
                                                                        className={`h-full transition-all duration-500 rounded-full ${batch.color.includes('bg-brand-primary') ? 'bg-brand-dark' : 'bg-brand-primary shadow-[0_0_10px_#CEFF05]'}`}
                                                                        style={{ width: `${(batch.joined / batch.capacity) * 100}%` }}
                                                                    ></div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                    {dayBatches.length === 0 && (
                                                        <div className="h-full min-h-[100px] flex items-center justify-center group pointer-events-none">
                                                            <div className="w-10 h-10 rounded-full border border-dashed border-white/10 flex items-center justify-center text-white/5 opacity-0 group-hover:opacity-100 transition-all">
                                                                {Icons.Plus}
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                            </td>
                                        );
                                    })}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* CONFIGURE BATCH MODAL */}
            {showForm && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-2xl p-6">
                    <div className="bg-brand-dark rounded-[3.5rem] w-full max-w-2xl shadow-[0_0_100px_rgba(0,0,0,0.5)] overflow-hidden animate-in zoom-in-95 border border-white/5">
                        <div className="bg-white/[0.03] p-12 text-white relative border-b border-white/5">
                            <button onClick={() => setShowForm(false)} className="absolute top-10 right-10 text-white/20 hover:text-brand-primary hover:rotate-90 transition-all duration-300">
                                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                            </button>
                            <h3 className="text-4xl font-black italic uppercase tracking-tighter text-brand-primary">Configure Batch</h3>
                            <p className="text-white/40 mt-3 font-bold uppercase text-[10px] tracking-[0.3em]">Design recurring professional group sessions</p>
                        </div>
                        <div className="p-12 space-y-8">
                            <form onSubmit={handleSaveBatch} className="space-y-8">
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase text-white/30 ml-1 tracking-[0.2em]">Batch Title</label>
                                        <input
                                            value={formName}
                                            onChange={(e) => setFormName(e.target.value)}
                                            className="w-full bg-white/5 border border-white/10 p-5 rounded-2xl font-bold text-white focus:border-brand-primary focus:bg-white/10 outline-none transition-all placeholder:text-white/10"
                                            placeholder="e.g. MORNING VELOCITY"
                                            required
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase text-white/30 ml-1 tracking-[0.2em]">Select Day</label>
                                        <select
                                            value={formDay}
                                            onChange={(e) => setFormDay(e.target.value)}
                                            className="w-full bg-white/5 border border-white/10 p-5 rounded-2xl font-bold text-white focus:border-brand-primary focus:bg-white/10 outline-none transition-all appearance-none cursor-pointer"
                                        >
                                            {days.map(d => <option key={d} value={d} className="bg-brand-dark">{d}</option>)}
                                        </select>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase text-white/30 ml-1 tracking-[0.2em]">Select Time</label>
                                        <select
                                            value={formTime}
                                            onChange={(e) => setFormTime(e.target.value)}
                                            className="w-full bg-white/5 border border-white/10 p-5 rounded-2xl font-bold text-white focus:border-brand-primary focus:bg-white/10 outline-none transition-all appearance-none cursor-pointer"
                                        >
                                            {timeSlots.map(t => <option key={t} value={t} className="bg-brand-dark">{t}</option>)}
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase text-white/30 ml-1 tracking-[0.2em]">Expert Trainer</label>
                                        <select
                                            value={formTrainer}
                                            onChange={(e) => setFormTrainer(e.target.value)}
                                            className="w-full bg-white/5 border border-white/10 p-5 rounded-2xl font-bold text-white focus:border-brand-primary focus:bg-white/10 outline-none transition-all appearance-none cursor-pointer"
                                        >
                                            <option value="John Wick" className="bg-brand-dark">John Wick</option>
                                            <option value="Sarah Connor" className="bg-brand-dark">Sarah Connor</option>
                                            <option value="Mike Tyson" className="bg-brand-dark">Mike Tyson</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase text-white/30 ml-1 tracking-[0.2em]">Max Capacity</label>
                                        <input
                                            type="number"
                                            value={formCapacity}
                                            onChange={(e) => setFormCapacity(Number(e.target.value))}
                                            className="w-full bg-white/5 border border-white/10 p-5 rounded-2xl font-bold text-white focus:border-brand-primary focus:bg-white/10 outline-none transition-all"
                                            min="1"
                                            required
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase text-white/30 ml-1 tracking-[0.2em]">Theme Style</label>
                                        <div className="flex gap-4 p-2 bg-white/5 rounded-2xl border border-white/10">
                                            {[
                                                { value: 'bg-brand-primary text-brand-dark border-brand-primary/20', bg: 'bg-brand-primary', label: 'Lime' },
                                                { value: 'bg-white/5 text-white border-white/10', bg: 'bg-white/10', label: 'Dark' },
                                                { value: 'bg-blue-600 text-white border-blue-400/20', bg: 'bg-blue-600', label: 'Electric' }
                                            ].map(color => (
                                                <button
                                                    key={color.value}
                                                    type="button"
                                                    onClick={() => setFormColor(color.value)}
                                                    className={`w-10 h-10 rounded-xl transition-all ${formColor === color.value ? 'ring-4 ring-white/20 scale-110' : 'opacity-40 hover:opacity-100'} ${color.bg}`}
                                                    title={color.label}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-brand-primary text-brand-dark p-6 rounded-[2rem] font-black text-lg shadow-2xl shadow-brand-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all uppercase italic tracking-tighter mt-4"
                                >
                                    {editingBatch ? "Update Batch Protocol" : "Initialize New Batch"}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
