"use client";

import { useState } from "react";
import MemberStats from "./components/MemberStats";
import MemberTable from "./components/MemberTable";
import AddMemberModal from "./components/AddMemberModal";

export default function MemberPage() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div className="p-8 space-y-8 max-w-[1600px] mx-auto min-h-screen">
            {/* HEADER & ACTIONS */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">Member Management</h1>
                    <p className="text-gray-500 mt-1">Manage your gym members, track nutrition, and monitor progress.</p>
                </div>

                <button
                    onClick={() => setIsModalOpen(true)}
                    className="bg-brand-dark hover:brightness-125 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-brand-dark/20 transition-all flex items-center gap-2"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="M12 5v14" /></svg>
                    Add New Member
                </button>
            </div>

            {/* STATS ROW */}
            <MemberStats />

            {/* MAIN TABLE */}
            <MemberTable />

            {/* MODAL */}
            <AddMemberModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </div>
    );
}
