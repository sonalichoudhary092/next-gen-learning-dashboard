"use client";

import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { Edit2, Trash2 } from "lucide-react";
import { Course } from "../page";

interface CourseCardProps {
  id: string;
  title: string;
  progress: number;
  iconName: string;
  onDelete: (id: string) => void;
  onEdit: (course: Course) => void; // यहाँ फिक्स किया: अब यह सीधे `Course` टाइप स्वीकार करेगा
}

export default function CourseCard({ id, title, progress, iconName, onDelete, onEdit }: CourseCardProps) {
  // डायनामिक आइकॉन हैंडलिंग
  const LucideIcon = (Icons as any)[iconName] || Icons.BookOpen;

  return (
    <motion.article
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
      }}
      whileHover={{ scale: 1.02, borderColor: "#6366f1" }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/90 p-6 backdrop-blur-xl shadow-2xl transition-all duration-300 group"
    >
      {/* Background Gradient Glowing Mesh */}
      <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[radial-gradient(circle,_var(--tw-gradient-stops))] from-indigo-500/20 via-transparent to-transparent blur-2xl transition-all duration-500 group-hover:from-indigo-500/30" />

      {/* Action Controls */}
      <div className="absolute top-4 right-4 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-20">
        <button
          onClick={(e) => {
            e.stopPropagation();
            // यहाँ फिक्स किया: सही की-वैल्यू (`icon_name`) पास की है
            onEdit({ id, title, progress, icon_name: iconName }); 
          }}
          className="p-2 rounded-lg bg-zinc-800/80 hover:bg-zinc-700 text-zinc-300 hover:text-indigo-400 border border-zinc-700/50 transition-colors"
          title="Edit Course"
        >
          <Edit2 size={14} />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete(id);
          }}
          className="p-2 rounded-lg bg-zinc-800/80 hover:bg-red-950/60 text-zinc-400 hover:text-red-400 border border-zinc-700/50 hover:border-red-900/50 transition-colors"
          title="Delete Course"
        >
          <Trash2 size={14} />
        </button>
      </div>

      <div className="relative z-10 flex flex-col h-full justify-between">
        <div className="flex items-center gap-4 pr-16">
          <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 group-hover:text-indigo-300 transition-colors flex-shrink-0">
            <LucideIcon size={24} />
          </div>
          <h3 className="font-semibold text-base text-zinc-100 tracking-tight line-clamp-2">{title}</h3>
        </div>

        <div className="mt-6">
          <div className="flex justify-between text-xs font-medium text-zinc-400 mb-1.5">
            <span>Progress</span>
            <span className="text-indigo-400 font-semibold">{progress}%</span>
          </div>
          
          <div className="w-full bg-zinc-950 h-2 rounded-full overflow-hidden border border-zinc-800/60">
            <motion.div
              className="bg-gradient-to-r from-indigo-500 to-purple-500 h-full rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
          </div>
        </div>
      </div>
    </motion.article>
  );
}