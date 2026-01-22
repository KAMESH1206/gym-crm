"use client";



export default function Topbar() {
  return (
    <div className="flex justify-between items-center px-8 py-6 bg-transparent">
      {/* GREETING */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Welcome Back, Emon</h1>
      </div>

      <div className="flex items-center gap-6">

        {/* ICONS */}
        <div className="flex items-center gap-4 text-gray-400">
          {/* Calendar */}
          <button className="p-2 hover:bg-white rounded-full transition hover:text-gray-600">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2" /><line x1="16" x2="16" y1="2" y2="6" /><line x1="8" x2="8" y1="2" y2="6" /><line x1="3" x2="21" y1="10" y2="10" /></svg>
          </button>

          {/* Chat */}
          <button className="p-2 hover:bg-white rounded-full transition hover:text-gray-600">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" /></svg>
          </button>

          {/* Bell */}
          <button className="relative p-2 hover:bg-white rounded-full transition hover:text-gray-600">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" /><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" /></svg>
            <span className="absolute top-2 right-2.5 h-2 w-2 rounded-full bg-red-500 border border-white"></span>
          </button>
        </div>

        {/* PROFILE */}
        <div className="flex items-center gap-3 cursor-pointer pl-4 border-l border-gray-300">
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-sm">
            <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="User" className="w-full h-full object-cover" />
          </div>
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500"><path d="m6 9 6 6 6-6" /></svg>
        </div>
      </div>
    </div>
  );
}
