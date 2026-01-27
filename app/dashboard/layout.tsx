"use client";

import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";

import { GymProvider } from "./context/GymContext";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

    return (
        <GymProvider>
            <div className="h-screen overflow-hidden bg-gray-50">
                {/* FIXED SIDEBAR */}
                <div
                    className={`fixed left-0 top-0 h-screen z-40 transition-all duration-300 ${isSidebarCollapsed ? "w-20" : "w-64"
                        }`}
                >
                    <Sidebar
                        isCollapsed={isSidebarCollapsed}
                        toggleSidebar={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
                    />
                </div>

                {/* RIGHT SIDE */}
                <div
                    className={`flex flex-col h-screen transition-all duration-300 ${isSidebarCollapsed ? "ml-20" : "ml-64"
                        }`}
                >
                    {/* FIXED TOPBAR */}
                    <div className="shrink-0">
                        <Topbar />
                    </div>

                    {/* SCROLLABLE CONTENT */}
                    <div className="flex-1 overflow-y-auto">
                        {children}
                    </div>
                </div>
            </div>
        </GymProvider>
    );
}
