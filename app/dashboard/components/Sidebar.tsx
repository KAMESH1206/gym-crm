"use client";

import { useRouter, usePathname } from "next/navigation";
import { useState } from "react";
import { useGym, SubscriptionPlan } from "../context/GymContext";
import UpgradeModal from "./UpgradeModal";

// --- ICONS ---
const Icons = {
  Dashboard: (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="7" height="9" x="3" y="3" rx="1" /><rect width="7" height="5" x="14" y="3" rx="1" /><rect width="7" height="9" x="14" y="12" rx="1" /><rect width="7" height="5" x="3" y="16" rx="1" /></svg>
  ),
  Member: (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
  ),
  "Workout Routine": (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6.5 6.5h11" /><path d="M6.5 17.5h11" /><path d="M6 20v-2a6 6 0 0 1 12 0v2" /><path d="M6 4v2a6 6 0 0 0 12 0V4" /></svg>
  ),
  "Diet Chart": (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.77 10-10 10Z" /><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" /></svg>
  ),
  "Batch Schedule": (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2" /><line x1="16" x2="16" y1="2" y2="6" /><line x1="8" x2="8" y1="2" y2="6" /><line x1="3" x2="21" y1="10" y2="10" /></svg>
  ),
  "Trainer List": (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="m16 9 2 2 4-4" /></svg>
  ),
  "Billing List": (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="5" rx="2" /><line x1="2" x2="22" y1="10" y2="10" /></svg>
  ),
  "Report": (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" /><polyline points="14 2 14 8 20 8" /><path d="M12 18v-4" /><path d="M8 18v-2" /><path d="M16 18v-6" /></svg>
  ),
  Setting: (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.47a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.39a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" /><circle cx="12" cy="12" r="3" /></svg>
  ),
  POS: (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h1.12l1.22 5h13l1.22-5h1.12" /><path d="M4.17 7.05l1.58 6.42A2 2 0 0 0 7.75 15h8.5a2 2 0 0 0 2-1.53l1.58-6.42" /></svg>
  ),
};

interface SidebarProps {
  isCollapsed?: boolean;
  toggleSidebar?: () => void;
}

export default function Sidebar({ isCollapsed, toggleSidebar }: SidebarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { settings, updateSettings, currentUser, setCurrentUser } = useGym();

  const [internalCollapsed, setInternalCollapsed] = useState(false);
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);

  const collapsed = isCollapsed ?? internalCollapsed;
  const toggle = toggleSidebar ?? (() => setInternalCollapsed(!internalCollapsed));

  // SUBSCRIPTION PLAN ACCESS LOGIC
  const getAllowedItemsForPlan = (plan: SubscriptionPlan) => {
    const starterItems = ["Dashboard", "Member", "Workout Routine", "Diet Chart", "Report"];
    const proItems = [...starterItems, "Batch Schedule", "Trainer List", "Billing List"];
    const eliteItems = [...proItems, "POS"];

    if (plan === 'Starter') return starterItems;
    if (plan === 'Pro') return proItems;
    return eliteItems;
  };

  const menuItems = getAllowedItemsForPlan(settings.currentPlan).filter(item => {
    // Basic POS toggle check
    if (item === "POS" && !settings.posEnabled) return false;

    // RBAC Check
    if (currentUser?.role === 'admin') return true;
    return currentUser?.permissions?.includes(item) ?? false;
  });

  return (
    <aside
      className={`relative h-screen flex flex-col bg-[#0d0d0d] text-gray-400 border-r border-[#1f1f1f] transition-all duration-300 ${collapsed ? "w-20" : "w-64"
        }`}
    >
      {/* TOGGLE BUTTON */}
      <button
        onClick={toggle}
        className="absolute -right-3 top-9 z-50 flex h-6 w-6 items-center justify-center rounded-full bg-white text-black shadow-md hover:scale-110 transition-transform cursor-pointer"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`transition-transform duration-300 ${collapsed ? "rotate-180" : ""}`}
        >
          <path d="m15 18-6-6 6-6" />
        </svg>
      </button>

      {/* LOGO */}
      <div className={`flex items-center gap-3 px-6 py-8 ${collapsed ? "justify-center px-0" : ""}`}>
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-primary font-bold text-brand-dark shrink-0">
          S
        </div>
        <h1
          className={`text-xl font-semibold text-white transition-opacity duration-200 overflow-hidden whitespace-nowrap ${collapsed ? "opacity-0 w-0 hidden" : "opacity-100 w-auto"
            }`}
        >
          SPOTTER
        </h1>
      </div>

      {/* MAIN MENU */}
      <nav className="flex-1 space-y-2 px-3 overflow-y-auto overflow-x-hidden no-scrollbar">
        {menuItems.map((item) => {
          const isActive =
            (item === "Dashboard" && pathname === "/dashboard") ||
            (item === "Member" && pathname.includes("/dashboard/member")) ||
            (item === "Workout Routine" && pathname.includes("/dashboard/workout-routine")) ||
            (item === "Diet Chart" && pathname.includes("/dashboard/diet-chart")) ||
            (item === "Batch Schedule" && pathname.includes("/dashboard/batch-schedule")) ||
            (item === "Trainer List" && pathname.includes("/dashboard/trainer-list")) ||
            (item === "Billing List" && pathname.includes("/dashboard/billing-list")) ||
            (item === "Report" && pathname.includes("/dashboard/report")) ||
            (item === "POS" && pathname.includes("/dashboard/pos"));

          return (
            <div
              key={item}
              onClick={() => {
                if (item === "Member") router.push("/dashboard/member");
                else if (item === "Dashboard") router.push("/dashboard");
                else if (item === "Workout Routine") router.push("/dashboard/workout-routine");
                else if (item === "Diet Chart") router.push("/dashboard/diet-chart");
                else if (item === "Batch Schedule") router.push("/dashboard/batch-schedule");
                else if (item === "Trainer List") router.push("/dashboard/trainer-list");
                else if (item === "Billing List") router.push("/dashboard/billing-list");
                else if (item === "Report") router.push("/dashboard/report");
                else if (item === "POS") router.push("/dashboard/pos");

                // Close drawer on mobile after clicking
                if (toggleSidebar && window.innerWidth < 768) {
                  toggleSidebar();
                }
              }}
              className={`
                group relative flex items-center gap-3 rounded-lg px-3 py-3 cursor-pointer transition-colors
                ${isActive ? "bg-white/10 text-white" : "hover:bg-white/5 hover:text-white"}
                ${collapsed ? "justify-center" : ""}
              `}
            >
              <span className={`${isActive ? "text-brand-primary" : "text-gray-400 group-hover:text-white"}`}>
                {Icons[item as keyof typeof Icons] || <span className="w-5 h-5 rounded-full bg-gray-600 block" />}
              </span>
              <span
                className={`text-sm font-medium transition-opacity duration-200 overflow-hidden whitespace-nowrap ${collapsed ? "opacity-0 w-0 hidden" : "opacity-100 w-auto"
                  }`}
              >
                {item}
              </span>
              {collapsed && (
                <div className="absolute left-full ml-4 px-3 py-1.5 bg-white text-black text-xs font-bold rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-[100] shadow-xl pointer-events-none">
                  {item}
                  <div className="absolute top-1/2 -left-1 -translate-y-1/2 w-2 h-2 bg-white rotate-45" />
                </div>
              )}
            </div>
          );
        })}

        {/* POS TOGGLE SECTION */}
        <div className={`mx-3 mt-6 mb-2 rounded-2xl transition-all duration-300 ${collapsed ? "p-2 bg-transparent" : "p-4 bg-white/5 border border-white/10"}`}>
          <div className={`flex items-center gap-2 ${collapsed ? "justify-center" : "justify-between"}`}>
            {!collapsed && (
              <div className="flex flex-col">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">Store Module</span>
                <span className="text-[9px] font-bold text-brand-primary/60">{settings.posEnabled ? "ACTIVE" : "DISABLED"}</span>
              </div>
            )}
            <button
              onClick={() => updateSettings({ posEnabled: !settings.posEnabled })}
              className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-300 focus:outline-none shadow-lg ${settings.posEnabled ? 'bg-brand-primary' : 'bg-gray-700'}`}
              title={collapsed ? `POS: ${settings.posEnabled ? 'ON' : 'OFF'}` : ""}
            >
              <span className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition duration-300 ease-in-out ${settings.posEnabled ? 'translate-x-4' : 'translate-x-0'}`} />
            </button>
          </div>
        </div>
      </nav>

      {/* FOOTER */}
      <div className="p-3 space-y-3">
        {/* UPGRADE BOX */}
        <div
          onClick={() => setIsUpgradeModalOpen(true)}
          className={`rounded-2xl transition-all duration-300 relative overflow-hidden group/upgrade cursor-pointer
          ${collapsed
              ? "p-2 bg-brand-primary/10 border border-brand-primary/20 flex justify-center hover:bg-brand-primary/20 cursor-pointer"
              : "p-4 bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] border border-white/5 shadow-2xl"
            }`}
        >
          {collapsed ? (
            <div className="relative group/tooltip">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-brand-primary animate-pulse"><path d="m12 14 4-4" /><path d="M3.34 19a10 10 0 1 1 17.32 0" /></svg>
              {/* Tooltip */}
              <div className="absolute left-full ml-4 px-3 py-2 bg-white text-black text-[10px] font-bold rounded-lg opacity-0 invisible group-hover/tooltip:opacity-100 group-hover/tooltip:visible transition-all duration-200 whitespace-nowrap z-[100] shadow-2xl">
                Upgrade to PREMIUM
                <div className="absolute top-1/2 -left-1 -translate-y-1/2 w-2 h-2 bg-white rotate-45" />
              </div>
            </div>
          ) : (
            <>
              {/* Subtle glow */}
              <div className="absolute -top-6 -right-6 w-16 h-16 bg-brand-primary/5 rounded-full blur-xl group-hover/upgrade:bg-brand-primary/10 transition-colors" />

              <div className="flex items-center justify-between mb-2 relative z-10">
                <span className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">Plan Status</span>
                <span className="text-[9px] font-black bg-brand-primary text-brand-dark px-2 py-0.5 rounded-md shadow-sm">
                  PRO
                </span>
              </div>

              <div className="mb-3 relative z-10">
                <h4 className="text-white font-bold text-sm">Basic Plan</h4>
                <p className="text-gray-500 text-[10px] font-medium mt-0.5">21 Days remaining</p>
              </div>

              <div className="w-full h-1 bg-white/5 rounded-full mb-4 overflow-hidden">
                <div className="h-full bg-brand-primary/80 w-2/3 rounded-full" />
              </div>

              <button className="w-full py-1.5 text-[10px] font-black rounded-xl bg-white/5 hover:bg-brand-primary hover:text-brand-dark text-white/80 transition-all duration-300 border border-white/10 hover:border-brand-primary relative z-10 uppercase tracking-widest">
                Upgrade
              </button>
            </>
          )}
        </div>

        <button
          onClick={() => {
            setCurrentUser(null);
            router.push("/login");
          }}
          className={`
            group relative flex items-center gap-3 w-full rounded-lg px-3 py-2 text-sm text-gray-500 hover:text-red-400 transition
             ${collapsed ? "justify-center" : ""}
          `}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" x2="9" y1="12" y2="12" /></svg>
          {!collapsed && <span>Log Out</span>}
        </button>
      </div>
      <UpgradeModal
        isOpen={isUpgradeModalOpen}
        onClose={() => setIsUpgradeModalOpen(false)}
      />
    </aside>
  );
}
