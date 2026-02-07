"use client";

import StatCard from "./components/StatCard";
import LineChartBox from "./components/LineChartBox";
import MembersTable from "./components/MembersTable";
import PieChartBox from "./components/PieChartBox";
import GaugeCard from "./components/GaugeCard";

export default function Dashboard() {
  return (
    <div className="p-4 md:p-8 space-y-6 md:space-y-8 max-w-[1600px] mx-auto">
      {/* HEADER SECTION */}
      <div className="mb-2">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 tracking-tight">Welcome back, Coach!</h1>
        <p className="text-gray-500 font-normal mt-1 text-sm md:text-base">Here's what's happening in your fitness club today.</p>
      </div>

      {/* ROW 1: STAT CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Current Members"
          value="5,890"
          prefix=""
          change="+26.8%"
          icon={
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
          }
        />
        <StatCard
          title="New Members"
          value="2,000"
          prefix=""
          change="+8.38%"
          icon={
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><line x1="19" x2="19" y1="8" y2="14" /><line x1="22" x2="16" y1="11" y2="11" /></svg>
          }
        />
        <StatCard
          title="Today Visitor"
          value="500"
          prefix=""
          change="+8.38%"
          icon={
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12h10" /><path d="M9 4v16" /><path d="m3 9 3 3-3 3" /><path d="M14 8V7c0-1.1.9-2 2-2h6" /><path d="M14 12v-2c0-1.1.9-2 2-2h6" /><path d="M14 16v-2c0-1.1.9-2 2-2h6" /><path d="M14 20v-2c0-1.1.9-2 2-2h6" /></svg>
          }
        />
        <StatCard
          title="Member Satisfaction"
          value="98%"
          prefix=""
          change="+2.4%"
          icon={
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M8 14s1.5 2 4 2 4-2 4-2" /><line x1="9" x2="9.01" y1="9" y2="9" /><line x1="15" x2="15.01" y1="9" y2="9" /></svg>
          }
        />
      </div>

      {/* MAIN CONTENT GRID (2 Cols: Left Wide, Right Narrow) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

        {/* LEFT COLUMN (Charts & Tables) */}
        <div className="lg:col-span-2 space-y-8">

          {/* ROW 2: Charts Area */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Small Chart / Card */}
            <div className="md:col-span-1 h-[280px]">
              <PieChartBox />
            </div>
            {/* Big Chart */}
            <div className="md:col-span-2 h-[280px]">
              <LineChartBox />
            </div>
          </div>

          {/* ROW 3: Invoices / Recent (Mapped to MembersTable) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-3xl border border-gray-100/50 shadow-sm h-48 flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-bold text-gray-800 text-lg">Invoices overdue</p>
                </div>
                <span className="bg-red-100 text-red-500 text-xs px-2 py-1 rounded-md font-bold">+2.7%</span>
              </div>
              <h2 className="text-4xl font-extrabold text-gray-900">6</h2>
              <p className="text-xs text-gray-400">Total value: <span className="text-gray-700 font-bold">$12,300</span></p>
            </div>
            {/* Placeholder for another card or list */}
            <div className="bg-[#eff6ff] p-6 rounded-3xl border border-blue-100 h-48 flex flex-col justify-center items-center text-center">
              <h3 className="text-blue-900 font-bold text-lg mb-2">Upgrade to Pro</h3>
              <p className="text-blue-700 text-xs mb-4">Get more features and analytics.</p>
              <button className="bg-brand-primary text-brand-dark px-6 py-2 rounded-xl text-sm font-semibold shadow-lg shadow-brand-primary/20 hover:brightness-90 transition">Upgrade Now</button>
            </div>
          </div>

          {/* ROW 4: Recent Emails (MembersTable) */}
          <div className="h-auto">
            <MembersTable />
          </div>

        </div>

        {/* RIGHT COLUMN (Side widgets) */}
        <div className="lg:col-span-1 space-y-6">

          {/* Dark Widget */}
          <div className="h-64">
            <GaugeCard />
          </div>

          {/* To-Do List Mock */}
          <div className="bg-transparent p-0 space-y-4">
            <h3 className="font-medium text-lg text-gray-800 px-2">Your to-Do list</h3>

            {[
              { title: "Run payroll", time: "Mar 4 at 6:00 pm", icon: "💰" },
              { title: "Review time off", time: "Mar 7 at 6:00 pm", icon: "⏰" },
              { title: "Sign board resolution", time: "Mar 12 at 6:00 pm", icon: "📝" },
              { title: "Finish onboarding Tony", time: "Mar 12 at 6:00 pm", icon: "✅" },
            ].map((task, i) => (
              <div key={i} className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-gray-100/50 hover:shadow-md transition cursor-pointer">
                <div className="w-10 h-10 rounded-full bg-gray-900 text-white flex items-center justify-center text-lg">
                  {task.icon}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 text-sm">{task.title}</h4>
                  <p className="text-xs text-gray-400 font-normal">{task.time}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Board Meeting Card (Dark) */}
          <div className="bg-black rounded-3xl p-6 text-white shadow-lg relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-20 h-20 bg-green-500 rounded-full blur-3xl opacity-20 -ml-10 -mt-10"></div>
            <h3 className="font-bold text-lg mb-1">Board meeting</h3>
            <p className="text-green-400 text-xs font-semibold mb-3">Feb 22 at 6:00 PM</p>
            <p className="text-gray-400 text-xs leading-relaxed">
              You have been invited to attend a meeting of the Board Directors.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}
