"use client";

import { useState } from "react";
import { useGym, Bill } from "../context/GymContext";
import BillingStats from "./components/BillingStats";
import BillingTable from "./components/BillingTable";
import AddBillModal from "./components/AddBillModal";
import InvoiceView from "./components/InvoiceView";

export default function BillingListPage() {
    const { bills, addBill, deleteBill } = useGym();
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [selectedBill, setSelectedBill] = useState<Bill | null>(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");

    const filteredBills = bills.filter(bill => {
        const matchesSearch = bill.memberName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            bill.invoiceNumber.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = statusFilter === "All" || bill.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const handleAddBill = (data: any) => {
        addBill(data);
        setIsAddModalOpen(false);
    };

    return (
        <div className="p-6 md:p-10 space-y-10 animate-in fade-in duration-500">
            {/* HEADER AREA */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="space-y-1">
                    <h1 className="text-4xl font-black text-gray-800 tracking-tighter italic">FINANCIAL <span className="text-brand-primary">HUB</span></h1>
                    <p className="text-gray-400 font-bold text-xs uppercase tracking-[0.2em]">Manage memberships, sessions & billing logs</p>
                </div>

                <button
                    onClick={() => setIsAddModalOpen(true)}
                    className="group relative flex items-center gap-2 bg-brand-dark text-white px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-widest shadow-2xl hover:bg-brand-primary hover:text-brand-dark transition-all duration-300 active:scale-95"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="M12 5v14" /></svg>
                    New Invoice
                </button>
            </div>

            {/* STATS AREA */}
            <BillingStats bills={bills} />

            {/* FILTER & SEARCH */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white/50 p-4 rounded-[2rem] border border-gray-100 backdrop-blur-sm">
                <div className="relative w-full md:w-96 group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400 group-focus-within:text-brand-primary transition-colors"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
                    </div>
                    <input
                        type="text"
                        placeholder="Search by name or invoice..."
                        className="w-full bg-white border border-gray-200 rounded-[1.2rem] pl-12 pr-4 py-4 text-sm font-bold focus:ring-4 focus:ring-brand-primary/10 focus:border-brand-primary outline-none transition-all shadow-sm"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>

                <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto no-scrollbar pb-1">
                    {['All', 'Paid', 'Pending', 'Overdue'].map((status) => (
                        <button
                            key={status}
                            onClick={() => setStatusFilter(status)}
                            className={`flex-1 md:flex-none px-6 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all whitespace-nowrap ${statusFilter === status
                                ? 'bg-brand-dark text-white shadow-lg'
                                : 'bg-white text-gray-400 hover:bg-gray-50 border border-gray-100'
                                }`}
                        >
                            {status}
                        </button>
                    ))}
                </div>
            </div>

            {/* TABLE AREA */}
            <BillingTable
                bills={filteredBills}
                onView={(bill) => setSelectedBill(bill)}
                onDelete={(id) => deleteBill(id)}
            />

            {/* MODALS */}
            <AddBillModal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
                onAdd={handleAddBill}
            />

            <InvoiceView
                bill={selectedBill}
                onClose={() => setSelectedBill(null)}
            />
        </div>
    );
}
