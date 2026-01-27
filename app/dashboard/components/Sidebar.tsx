"use client";

import { useRouter, usePathname } from "next/navigation";
import { useState } from "react";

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
  "Setting": (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.47a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.39a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" /><circle cx="12" cy="12" r="3" /></svg>
  ),
};

interface SidebarProps {
  isCollapsed?: boolean;
  toggleSidebar?: () => void;
}

export default function Sidebar({ isCollapsed, toggleSidebar }: SidebarProps) {
  const router = useRouter();
  const pathname = usePathname();

  // Use internal state if props are not provided (backward compatibility)
  const [internalCollapsed, setInternalCollapsed] = useState(false);

  const collapsed = isCollapsed ?? internalCollapsed;
  const toggle = toggleSidebar ?? (() => setInternalCollapsed(!internalCollapsed));

  const menuItems = [
    "Dashboard",
    "Member",
    "Workout Routine",
    "Diet Chart",
    "Batch Schedule",
    "Trainer List",
    "Billing List",
    "Report",
  ];

  return (
    <aside
      className={`
        relative h-screen bg-[#0d0d0d] text-gray-400
        transition-all duration-300 ease-in-out border-r border-[#1f1f1f]
        flex flex-col
        ${collapsed ? "w-20" : "w-64"}
      `}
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
      <nav className="flex-1 space-y-2 px-3">
        {menuItems.map((item) => {
          // Check for active state
          const isActive =
            (item === "Dashboard" && pathname === "/dashboard") ||
            (item === "Member" && pathname.includes("/dashboard/member")) ||
            (item === "Workout Routine" && pathname.includes("/dashboard/workout-routine")) ||
            (item === "Diet Chart" && pathname.includes("/dashboard/diet-chart")) ||
            (item === "Batch Schedule" && pathname.includes("/dashboard/batch-schedule"));

          return (
            <div
              key={item}
              onClick={() => {
                if (item === "Member") router.push("/dashboard/member");
                else if (item === "Dashboard") router.push("/dashboard");
                else if (item === "Workout Routine") router.push("/dashboard/workout-routine");
                else if (item === "Diet Chart") router.push("/dashboard/diet-chart");
                else if (item === "Batch Schedule") router.push("/dashboard/batch-schedule");
              }}
              className={`
                group flex items-center gap-3 rounded-lg px-3 py-3 cursor-pointer transition-colors
                ${isActive
                  ? "bg-white/10 text-white"
                  : "hover:bg-white/5 hover:text-white"
                }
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
            </div>
          );
        })}

        {/* SETTING ITEM SEPARATE */}
        <div
          className={`
                group flex items-center gap-3 rounded-lg px-3 py-3 cursor-pointer transition-colors mt-4
                hover:bg-white/5 hover:text-white
                ${collapsed ? "justify-center" : ""}
              `}
        >
          <span className="text-gray-400 group-hover:text-white">
            {Icons["Setting"]}
          </span>

          <span
            className={`text-sm font-medium transition-opacity duration-200 overflow-hidden whitespace-nowrap ${collapsed ? "opacity-0 w-0 hidden" : "opacity-100 w-auto"
              }`}
          >
            Setting
          </span>
        </div>
      </nav>

      {/* FOOTER / UPGRADE / LOGOUT */}
      <div className="p-4 space-y-4">

        {/* UPGRADE CARD - only show full if expanded */}
        {!collapsed && (
          <div className="rounded-xl bg-gradient-to-br from-gray-800 to-gray-900 p-4 border border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold text-white">Basic</span>
              <span className="text-[10px] font-bold bg-brand-primary text-brand-dark px-2 py-0.5 rounded-full">
                PRO
              </span>
            </div>
            <p className="text-xs text-gray-400 mb-3">21 Days Left</p>
            <button className="w-full py-2 text-xs font-semibold rounded-lg bg-white/10 hover:bg-white/20 text-white transition border border-white/10">
              Upgrade Plan
            </button>
          </div>
        )}

        {/* LOGOUT */}
        <button
          onClick={() => router.push("/login")}
          className={`
            flex items-center gap-3 w-full rounded-lg px-3 py-2 text-sm text-gray-500 hover:text-red-400 transition
             ${collapsed ? "justify-center" : ""}
          `}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" x2="9" y1="12" y2="12" /></svg>

          {!collapsed && <span>Log Out</span>}
        </button>
      </div>
    </aside>
  );
}
