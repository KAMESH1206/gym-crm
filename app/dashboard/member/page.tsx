"use client";

import { useState } from "react";
import MemberStats from "./components/MemberStats";
import MemberTable from "./components/MemberTable";
import AddMemberModal from "./components/AddMemberModal";
import { useGym } from "../context/GymContext";

export default function MemberPage() {
    const { members, addMember, updateMember, deleteMember } = useGym();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingMember, setEditingMember] = useState<any>(null);

    const handleAddMember = (newMemberData: any) => {
        if (editingMember) {
            updateMember(editingMember.id, newMemberData);
            setEditingMember(null);
        } else {
            addMember(newMemberData);
        }
        setIsModalOpen(false);
    };

    const handleDeleteMember = (id: number) => {
        if (window.confirm("Are you sure you want to delete this member?")) {
            deleteMember(id);
        }
    };

    const openEditModal = (member: any) => {
        setEditingMember(member);
        setIsModalOpen(true);
    };

    const openAddModal = () => {
        setEditingMember(null);
        setIsModalOpen(true);
    };

    return (
        <div className="p-4 md:p-8 space-y-6 md:space-y-8 max-w-[1600px] mx-auto min-h-screen">
            {/* HEADER & ACTIONS */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Member Management</h1>
                    <p className="text-gray-500 mt-1 text-sm md:text-base">Manage your gym members, track nutrition, and monitor progress.</p>
                </div>

                <button
                    onClick={openAddModal}
                    className="w-full md:w-auto bg-brand-dark hover:bg-brand-primary hover:text-brand-dark text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-brand-dark/20 transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="M12 5v14" /></svg>
                    Add New Member
                </button>
            </div>

            {/* STATS ROW */}
            <MemberStats members={members} />

            {/* MAIN TABLE */}
            <MemberTable
                members={members}
                onDelete={handleDeleteMember}
                onEdit={openEditModal}
            />

            {/* MODAL */}
            <AddMemberModal
                isOpen={isModalOpen}
                onClose={() => { setIsModalOpen(false); setEditingMember(null); }}
                onAddMember={handleAddMember}
                isEdit={!!editingMember}
                initialData={editingMember}
            />
        </div>
    );
}
