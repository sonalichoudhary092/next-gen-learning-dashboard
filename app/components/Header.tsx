"use client";

export default function Header() {
  return (
    <header className="w-full border-b border-neutral-900 bg-neutral-950/50 p-6 flex items-center justify-between backdrop-blur-md">
      <div>
        <h2 className="text-xl font-bold text-neutral-100 tracking-tight">Student Dashboard</h2>
        <p className="text-xs text-neutral-500">Overview of your learning progress</p>
      </div>
      <div className="flex items-center gap-4">
        <div className="h-9 w-9 rounded-full bg-neutral-800 border border-neutral-700 flex items-center justify-center text-sm font-semibold text-indigo-400">
          ST
        </div>
      </div>
    </header>
  );
}