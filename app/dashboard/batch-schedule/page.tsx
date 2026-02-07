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
    const { members, batches, addBatch, updateBatch, deleteBatch } = useGym();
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
        return batches.filter(b => b.day === day && b.time === time).map(batch => ({
            ...batch,
            joined: members.filter(m => Number(m.batchId) === batch.id).length
        }));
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
        <div className="p-4 md:p-8 space-y-6 md:space-y-8 max-w-[1600px] mx-auto min-h-screen">
            {/* HEADER & ACTIONS */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-800 tracking-tight">Batch Schedule</h1>
                    <p className="text-gray-500 mt-1 text-sm md:text-base italic">Manage your gym's weekly training sessions and capacity.</p>
                </div>

                <button
                    onClick={() => { resetForm(); setShowForm(true); }}
                    className="w-full md:w-auto bg-brand-dark hover:bg-brand-primary hover:text-brand-dark text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-brand-dark/20 transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
                >
                    {Icons.Plus}
                    Construct New Batch
                </button>
            </div>

            {/* QUICK STATS ROW - Member Style */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Total Sessions</p>
                    <h3 className="text-2xl font-black text-gray-900">{batches.length}</h3>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Active Today</p>
                    <h3 className="text-2xl font-black text-gray-900">{batches.filter(b => b.day === activeDay).length}</h3>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Fully Booked</p>
                    <h3 className="text-2xl font-black text-red-500">{batches.filter(b => b.joined >= b.capacity).length}</h3>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Total Capacity</p>
                    <h3 className="text-2xl font-black text-brand-leaf">{batches.reduce((acc, b) => acc + b.capacity, 0)}</h3>
                </div>
            </div>

            {/* DAY SELECTOR - Clean Style */}
            <div className="flex p-1.5 bg-white rounded-2xl border border-gray-100 overflow-x-auto no-scrollbar shadow-sm">
                {days.map(day => (
                    <button
                        key={day}
                        onClick={() => setActiveDay(day)}
                        className={`flex-1 px-4 md:px-8 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all whitespace-nowrap min-w-[120px] ${activeDay === day ? 'bg-brand-primary text-brand-dark shadow-md ring-4 ring-brand-primary/10' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'}`}
                    >
                        {day}
                    </button>
                ))}
            </div>

            {/* NEW COMPACT AGENDA LIST */}
            <div className="space-y-3 pb-20 max-w-5xl mx-auto">
                {batches.filter(b => b.day === activeDay).length > 0 ? (
                    batches
                        .filter(b => b.day === activeDay)
                        .map(batch => ({
                            ...batch,
                            joined: members.filter(m => Number(m.batchId) === batch.id).length
                        }))
                        .sort((a, b) => timeSlots.indexOf(a.time) - timeSlots.indexOf(b.time))
                        .map(batch => (
                            <div
                                key={batch.id}
                                className="group bg-white hover:bg-gray-50 border border-gray-100 rounded-2xl p-4 flex flex-col sm:flex-row items-center gap-4 transition-all duration-300 shadow-sm hover:shadow-md"
                            >
                                {/* SLIM TIME BOX */}
                                <div className="flex-none bg-brand-dark text-white px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest min-w-[110px] text-center group-hover:bg-brand-primary group-hover:text-brand-dark transition-colors">
                                    {batch.time}
                                </div>

                                {/* SESSION DETAILS */}
                                <div className="flex-1 min-w-0">
                                    <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
                                        <h4 className="text-base font-bold text-gray-900 truncate uppercase tracking-tight">
                                            {batch.name}
                                        </h4>
                                        <div className="flex items-center gap-2">
                                            <span className="w-1 h-1 rounded-full bg-gray-300 hidden sm:block"></span>
                                            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{batch.trainer}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* SLIM CAPACITY INDICATOR */}
                                <div className="flex-none w-full sm:w-44 space-y-1.5">
                                    <div className="flex justify-between items-center text-[9px] font-black uppercase">
                                        <span className="text-gray-400 tracking-widest">Enrollment</span>
                                        <span className={batch.joined >= batch.capacity ? 'text-red-500' : 'text-brand-leaf'}>
                                            {batch.joined} / {batch.capacity}
                                        </span>
                                    </div>
                                    <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden p-[1px]">
                                        <div
                                            className={`h-full rounded-full transition-all duration-700 ${batch.joined >= batch.capacity ? 'bg-red-500' : 'bg-brand-primary shadow-[0_0_8px_rgba(206,255,5,0.4)]'}`}
                                            style={{ width: `${Math.min((batch.joined / batch.capacity) * 100, 100)}%` }}
                                        ></div>
                                    </div>
                                </div>

                                {/* QUICK ACTIONS */}
                                <div className="flex items-center gap-2 ml-auto">
                                    <button
                                        onClick={(e) => { e.stopPropagation(); handleEditBatch(batch); }}
                                        className="p-2.5 bg-gray-50 text-gray-400 hover:text-brand-leaf hover:bg-brand-leaf/5 rounded-xl transition-all"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" /></svg>
                                    </button>
                                    <button
                                        onClick={(e) => { e.stopPropagation(); handleDeleteBatch(batch.id); }}
                                        className="p-2.5 bg-gray-50 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /></svg>
                                    </button>
                                </div>
                            </div>
                        ))
                ) : (
                    <div className="py-20 text-center bg-white rounded-[2rem] border-2 border-dashed border-gray-100 transition-colors">
                        <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-gray-300"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                        </div>
                        <h3 className="text-lg font-bold text-gray-800 uppercase italic tracking-tighter">Agenda Clear</h3>
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">No sessions programmed for {activeDay}</p>
                    </div>
                )}
            </div>

            {/* MODAL - Match Member Modal Style */}
            {showForm && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                    <div className="bg-white rounded-[2.5rem] w-full max-w-xl max-h-[95vh] shadow-2xl overflow-y-auto animate-in zoom-in-95 duration-200">
                        <div className="bg-white p-8 border-b border-gray-50 flex justify-between items-center">
                            <div>
                                <h3 className="text-2xl font-bold text-gray-800">{editingBatch ? "Edit Batch" : "Construct New Batch"}</h3>
                                <p className="text-sm text-gray-400 mt-1">Configure your session parameters.</p>
                            </div>
                            <button onClick={() => setShowForm(false)} className="text-gray-400 hover:text-gray-900 transition-all p-2 bg-gray-50 rounded-full">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                            </button>
                        </div>
                        <div className="p-8">
                            <form onSubmit={handleSaveBatch} className="space-y-6">
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-600 mb-1.5 ml-1">Batch Name</label>
                                        <input
                                            value={formName}
                                            onChange={(e) => setFormName(e.target.value)}
                                            className="w-full bg-white border border-gray-200 p-4 rounded-2xl font-medium text-gray-800 focus:ring-2 focus:ring-brand-primary outline-none transition-all"
                                            placeholder="e.g. Early Morning Shred"
                                            required
                                        />
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-600 mb-1.5 ml-1">Select Day</label>
                                            <select
                                                value={formDay}
                                                onChange={(e) => setFormDay(e.target.value)}
                                                className="w-full bg-white border border-gray-200 p-4 rounded-2xl font-medium text-gray-800 outline-none cursor-pointer"
                                            >
                                                {days.map(d => <option key={d} value={d}>{d}</option>)}
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-600 mb-1.5 ml-1">Select Time</label>
                                            <select
                                                value={formTime}
                                                onChange={(e) => setFormTime(e.target.value)}
                                                className="w-full bg-white border border-gray-200 p-4 rounded-2xl font-medium text-gray-800 outline-none cursor-pointer"
                                            >
                                                {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
                                            </select>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-600 mb-1.5 ml-1">Lead Trainer</label>
                                            <select
                                                value={formTrainer}
                                                onChange={(e) => setFormTrainer(e.target.value)}
                                                className="w-full bg-white border border-gray-200 p-4 rounded-2xl font-medium text-gray-800 outline-none cursor-pointer"
                                            >
                                                <option value="John Wick">John Wick</option>
                                                <option value="Sarah Connor">Sarah Connor</option>
                                                <option value="Mike Tyson">Mike Tyson</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-600 mb-1.5 ml-1">Max Capacity</label>
                                            <input
                                                type="number"
                                                value={formCapacity}
                                                onChange={(e) => setFormCapacity(Number(e.target.value))}
                                                className="w-full bg-white border border-gray-200 p-4 rounded-2xl font-medium text-gray-800 outline-none"
                                                min="1"
                                                required
                                            />
                                        </div>
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-brand-dark text-white p-5 rounded-[2rem] font-bold text-lg shadow-xl shadow-brand-dark/20 hover:bg-brand-primary hover:text-brand-dark transition-all hover:scale-[1.02] active:scale-95 mt-4"
                                >
                                    {editingBatch ? "Update Schedule" : "Authorize New Session"}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );

}
