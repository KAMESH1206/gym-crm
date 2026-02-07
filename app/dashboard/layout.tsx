"use client";

import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import { useGym } from "./context/GymContext";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const pathname = usePathname();
    const router = useRouter();
    const { currentUser } = useGym();

    useEffect(() => {
        if (!currentUser) {
            router.push("/login");
        }
    }, [currentUser, router]);

    // Close mobile menu on route change
    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [pathname]);

    if (!currentUser) {
        return <div className="h-screen w-full bg-white flex items-center justify-center font-bold text-gray-400">Loading Access...</div>;
    }

    return (
        <div className="h-screen overflow-hidden bg-gray-50 flex">
            {/* SIDEBAR - DESKTOP */}
            <div
                className={`hidden md:block h-screen z-40 transition-all duration-300 shrink-0 ${isSidebarCollapsed ? "w-20" : "w-64"
                    }`}
            >
                <Sidebar
                    isCollapsed={isSidebarCollapsed}
                    toggleSidebar={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
                />
            </div>

            {/* SIDEBAR - MOBILE (DRAWER) */}
            <div
                className={`fixed inset-0 z-50 md:hidden transition-opacity duration-300 ${isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                    }`}
            >
                {/* Overlay */}
                <div
                    className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                    onClick={() => setIsMobileMenuOpen(false)}
                />
                {/* Drawer Content */}
                <div
                    className={`absolute left-0 top-0 h-full w-64 transition-transform duration-300 ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
                        }`}
                >
                    <Sidebar
                        isCollapsed={false}
                        toggleSidebar={() => setIsMobileMenuOpen(false)}
                    />
                </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="flex flex-col flex-1 h-screen overflow-hidden">
                {/* FIXED TOPBAR */}
                <div className="shrink-0">
                    <Topbar onMenuClick={() => setIsMobileMenuOpen(true)} />
                </div>

                {/* SCROLLABLE CONTENT */}
                <main className="flex-1 overflow-y-auto w-full">
                    {children}
                </main>
            </div>
        </div>
    );
}
