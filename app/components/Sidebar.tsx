"use client";

import { motion } from "framer-motion";
import { LayoutDashboard, BookOpen, BarChart3, Settings, User } from "lucide-react";

const menuItems = [
  { id: "dash", name: "Dashboard", icon: LayoutDashboard },
  { id: "courses", name: "My Courses", icon: BookOpen },
  { id: "analytics", name: "Analytics", icon: BarChart3 },
  { id: "profile", name: "Profile", icon: User },
  { id: "settings", name: "Settings", icon: Settings },
];

// Props टाइप डिफाइन किया ताकि activeTab ऊपर से कंट्रोल हो सके
interface SidebarProps {
  activeTab: string;
  setActiveTab: (id: string) => void;
}

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  return (
    <nav className="sticky top-0 left-0 h-screen w-20 lg:w-64 bg-zinc-950 border-r border-zinc-900 flex flex-col justify-between py-6 transition-all duration-300 z-30 shrink-0 select-none">
      <div className="flex flex-col gap-8 px-4">
        {/* Logo */}
        <div className="flex items-center gap-3 h-10 px-2">
          <div className="h-8 w-8 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-indigo-600/30">
            N
          </div>
          <span className="font-bold text-lg tracking-tight hidden lg:block text-zinc-100">
            NextLearn
          </span>
        </div>

        {/* Menu Grid */}
        <ul className="flex flex-col gap-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <li key={item.id} className="relative">
                <button
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl text-sm font-medium transition-colors relative z-10 ${
                    isActive ? "text-indigo-400" : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  <Icon size={20} className="shrink-0" />
                  <span className="hidden lg:block tracking-wide">{item.name}</span>
                  
                  {/* Micro-interaction Spring Highlight */}
                  {isActive && (
                    <motion.div
                      layoutId="sidebar-active-pill"
                      className="absolute inset-0 bg-indigo-500/10 border-l-2 border-indigo-500 rounded-xl -z-10"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}