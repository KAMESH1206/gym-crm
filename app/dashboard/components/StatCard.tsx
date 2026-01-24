export default function StatCard({
  title,
  value,
  change,
  prefix = "",
  icon,
}: {
  title: string;
  value: string | number;
  change: string;
  prefix?: string;
  icon?: React.ReactNode;
}) {
  return (
    <div className="bg-white p-5 rounded-3xl text-gray-900 shadow-sm border border-gray-100/50 hover:shadow-md transition flex flex-col justify-between h-40 relative group">

      <div className="flex justify-between items-start">
        {/* ICON CIRCLE */}
        <div className="w-10 h-10 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-leaf group-hover:bg-brand-primary group-hover:text-brand-dark transition-colors">
          {icon}
        </div>

        {/* MENU DOTS */}
        <button className="text-gray-300 hover:text-gray-500">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1" /><circle cx="12" cy="5" r="1" /><circle cx="12" cy="19" r="1" /></svg>
        </button>
      </div>

      <div className="mt-4">
        <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
          {prefix}{value}
        </h2>
        <p className="text-sm font-medium text-gray-500 mt-1">
          {title}
        </p>
      </div>
    </div>
  );
}
