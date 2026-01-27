"use client";

function StatCard({ title, value, subtext, color }: { title: string, value: string, subtext: string, color: string }) {
    return (
        <div className="bg-white p-6 rounded-3xl border border-gray-100/50 shadow-sm hover:shadow-md transition-all group">
            <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-2xl ${color} bg-opacity-10 text-opacity-100 group-hover:scale-110 transition-transform`}>
                    {/* Simple Dots Icon as placeholder for now, color controlled by prop */}
                    <div className={`w-6 h-6 rounded-full ${color.replace('text-', 'bg-')}`}></div>
                </div>
                <span className="text-xs text-gray-400 font-medium bg-gray-50 px-2 py-1 rounded-md">This Month</span>
            </div>
            <div>
                <h3 className="text-3xl font-bold text-gray-800 mb-1">{value}</h3>
                <p className="text-sm font-medium text-gray-500">{title}</p>
                <p className={`text-xs mt-3 font-semibold ${color}`}>{subtext}</p>
            </div>
        </div>
    )
}

export default function MemberStats({ members = [] }: { members?: any[] }) {
    const totalMembers = members.length;
    const activeMembers = members.filter(m => m.status === 'Active').length;
    const expiringMembers = members.filter(m => m.status === 'Expiring').length;
    const newJoiners = members.length; // Treatment: All current list are joiners

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
                title="Total Members"
                value={totalMembers.toLocaleString()}
                subtext="+12% from last month"
                color="text-brand-primary"
            />
            <StatCard
                title="Active Members"
                value={activeMembers.toLocaleString()}
                subtext={`${Math.round((activeMembers / (totalMembers || 1)) * 100)}% retention rate`}
                color="text-green-500"
            />
            <StatCard
                title="Expiring Soon"
                value={expiringMembers.toLocaleString()}
                subtext="Action required"
                color="text-red-500"
            />
            <StatCard
                title="New Joiners"
                value={newJoiners.toLocaleString()}
                subtext="+{current total}"
                color="text-blue-500"
            />
        </div>
    );
}
