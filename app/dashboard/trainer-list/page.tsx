"use client";

import { useState } from "react";
import { useGym } from "../context/GymContext";
import TrainerStats from "./components/TrainerStats";
import TrainerCard from "./components/TrainerCard";
import AddTrainerModal from "./components/AddTrainerModal";

export default function TrainerListPage() {
    const { trainers, addTrainer, updateTrainer, deleteTrainer, currentUser } = useGym();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingTrainer, setEditingTrainer] = useState<any>(null);
    const [searchQuery, setSearchQuery] = useState("");

    const isAdmin = currentUser?.role === 'admin';

    const handleAddTrainer = (trainerData: any) => {
        if (editingTrainer) {
            updateTrainer(editingTrainer.id, trainerData);
            setEditingTrainer(null);
        } else {
            addTrainer(trainerData);
        }
        setIsModalOpen(false);
    };

    const handleDeleteTrainer = (id: number) => {
        if (window.confirm("Are you sure you want to delete this trainer? This will also revoke their dashboard access.")) {
            deleteTrainer(id);
        }
    };

    const openEditModal = (trainer: any) => {
        setEditingTrainer(trainer);
        setIsModalOpen(true);
    };

    const openAddModal = () => {
        setEditingTrainer(null);
        setIsModalOpen(true);
    };

    const filteredTrainers = trainers.filter(t =>
        t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.specialization.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    return (
        <div className="p-4 md:p-8 space-y-6 md:space-y-10 max-w-[1600px] mx-auto min-h-screen pb-20">
            {/* HEADER AREA */}
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6">
                <div className="space-y-2">
                    <div className="flex items-center gap-3">
                        <div className="bg-brand-primary p-2 rounded-lg text-brand-dark shadow-lg shadow-brand-primary/20">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="m16 9 2 2 4-4" /></svg>
                        </div>
                        <h1 className="text-3xl md:text-4xl font-black text-gray-800 tracking-tight">Trainer Squad</h1>
                    </div>
                    <p className="text-gray-500 max-w-xl font-medium">Manage your professional trainers, monitor client loads, and configure granular dashboard security permissions.</p>
                </div>

                <div className="flex flex-col sm:flex-row w-full lg:w-auto gap-4">
                    {/* SEARCH BOX */}
                    <div className="relative flex-1 sm:w-80 group">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400 group-focus-within:text-brand-dark transition-colors"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
                        </div>
                        <input
                            type="text"
                            placeholder="Search name or specialization..."
                            className="block w-full bg-white border border-gray-100 rounded-2xl pl-11 pr-4 py-3.5 text-sm font-medium focus:outline-none focus:ring-4 focus:ring-brand-primary/20 focus:border-brand-primary shadow-sm transition-all"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>

                    {isAdmin && (
                        <button
                            onClick={openAddModal}
                            className="bg-brand-dark hover:bg-brand-primary hover:text-brand-dark text-white px-8 py-3.5 rounded-2xl font-bold shadow-xl shadow-brand-dark/20 transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2 whitespace-nowrap"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="M12 5v14" /></svg>
                            Add New Trainer
                        </button>
                    )}
                </div>
            </div>

            {/* STATS OVERVIEW */}
            <TrainerStats trainers={trainers} />

            {/* TRAINERS GRID */}
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                        Member Roster
                        <span className="bg-gray-100 text-gray-500 text-[10px] px-2 py-0.5 rounded-full">{filteredTrainers.length} Results</span>
                    </h2>
                </div>

                {filteredTrainers.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8">
                        {filteredTrainers.map((trainer) => (
                            <TrainerCard
                                key={trainer.id}
                                trainer={trainer}
                                onEdit={openEditModal}
                                onDelete={handleDeleteTrainer}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
                        <div className="bg-white p-6 rounded-full shadow-lg mb-4">
                            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="text-gray-300"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
                        </div>
                        <h3 className="text-xl font-bold text-gray-800">No Trainers Found</h3>
                        <p className="text-gray-500 mt-1">Try adjusting your search or add a new trainer profile.</p>
                    </div>
                )}
            </div>

            {/* MODAL */}
            <AddTrainerModal
                isOpen={isModalOpen}
                onClose={() => { setIsModalOpen(false); setEditingTrainer(null); }}
                onAddTrainer={handleAddTrainer}
                isEdit={!!editingTrainer}
                initialData={editingTrainer}
            />
        </div>
    );
}
