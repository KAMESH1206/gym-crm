const members = [
  { name: "Arun", plan: "Gold", status: "Active" },
  { name: "Vijay", plan: "Silver", status: "Inactive" },
];

export default function MembersTable() {
  return (
    <div className="bg-[#cbd5e1]/20 p-6 rounded-3xl text-gray-900 h-full backdrop-blur-sm">
      <h3 className="mb-5 font-bold text-lg text-gray-800">Recent Members</h3>

      <div className="space-y-4">
        {members.map((m, i) => (
          <div key={i} className="flex items-center justify-between group cursor-pointer hover:bg-white/40 p-2 rounded-xl transition">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-lg font-bold text-gray-400 shadow-sm">
                {m.name[0]}
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-800">{m.name}</p>
                <p className="text-xs text-gray-500">{m.plan} Plan</p>
              </div>
            </div>

            <span className={`text-xs px-2 py-1 rounded-full font-medium ${m.status === 'Active' ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-500'
              }`}>
              {m.status}
            </span>
          </div>
        ))}
        {/* ADDING DUMMY FOR VISUAL FILL like image */}
        <div className="flex items-center justify-between group cursor-pointer hover:bg-white/40 p-2 rounded-xl transition">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-lg font-bold text-gray-400 shadow-sm">
              S
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-800">Sarah Smith</p>
              <p className="text-xs text-gray-500">Diamond Plan</p>
            </div>
          </div>
          <span className="text-xs px-2 py-1 rounded-full font-medium bg-green-100 text-green-600">Active</span>
        </div>
      </div>
    </div>
  );
}
