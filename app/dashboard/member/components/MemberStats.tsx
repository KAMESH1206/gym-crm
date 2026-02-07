"use client";

function StatCard({ title, value, subtext, color, icon }: { title: string, value: string, subtext: string, color: string, icon: React.ReactNode }) {
    return (
        <div className="bg-white p-6 rounded-3xl border border-gray-100/50 shadow-sm hover:shadow-md transition-all group">
            <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-2xl ${color} bg-opacity-10 transition-all duration-300 group-hover:scale-110 group-hover:bg-brand-primary group-hover:text-brand-dark flex items-center justify-center`}>
                    {icon}
                </div>
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider bg-gray-50 px-2 py-1 rounded-md">This Month</span>
            </div>
            <div>
                <h3 className="text-3xl font-bold text-gray-800 mb-1">{value}</h3>
                <p className="text-sm font-medium text-gray-500">{title}</p>
                <p className="text-xs mt-3 font-semibold text-gray-400 flex items-center gap-1">
                    {subtext}
                </p>
            </div>
        </div>
    )
}

export default function MemberStats({ members = [] }: { members?: any[] }) {
    const totalMembers = members.length;
    const activeMembers = members.filter(m => m.status === 'Active').length;
    const expiringMembers = members.filter(m => m.status === 'Expiring').length;
    const newJoiners = members.length;

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
                title="Total Members"
                value={totalMembers.toLocaleString()}
                subtext="+12% from last month"
                color="text-brand-primary"
                icon={<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>}
            />
            <StatCard
                title="Active Members"
                value={activeMembers.toLocaleString()}
                subtext={`${Math.round((activeMembers / (totalMembers || 1)) * 100)}% retention rate`}
                color="text-green-500"
                icon={<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>}
            />
            <StatCard
                title="Expiring Soon"
                value={expiringMembers.toLocaleString()}
                subtext="Action required"
                color="text-red-500"
                icon={<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>}
            />
            <StatCard
                title="New Joiners"
                value={newJoiners.toLocaleString()}
                subtext="+{current total}"
                color="text-blue-500"
                icon={<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><line x1="19" y1="8" x2="19" y2="14" /><line x1="22" y1="11" x2="16" y2="11" /></svg>}
            />
        </div>
    );
}
