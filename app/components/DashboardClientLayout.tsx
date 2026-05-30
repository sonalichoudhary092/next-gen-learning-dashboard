"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import CourseCard from "./CourseCard";
import Sidebar from "./Sidebar";
import Header from "./Header";
import ProgressChart from "./ProgressChart";
import { Course } from "../page";
import { Plus, X, Clock, TrendingUp, Trophy, GraduationCap, User, Mail, Shield, Settings as SettingsIcon } from "lucide-react";
import { Variants } from "framer-motion";

// Framer Motion Animations
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
};

const viewVariants : Variants = {
  initial: { opacity: 0, y: 15 },
  animate: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 25 } },
  exit: { opacity: 0, y: -15, transition: { duration: 0.15 } }
};

type Props = {
  courses: Course[];
  errorMsg: string | null;
};

export default function DashboardClientLayout({ courses: initialCourses, errorMsg }: Props) {
  const [activeTab, setActiveTab] = useState("dash");
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  
  // Modal (पॉप-अप फॉर्म) स्टेट्स
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [formTitle, setFormTitle] = useState("");
  const [formProgress, setFormProgress] = useState(50);
  const [formIcon, setFormIcon] = useState("BookOpen");

  // Settings Toggle State
  const [settingsState, setSettingsState] = useState([true, true, false]);

  const openModal = (course: Course | null = null) => {
    if (course) {
      setEditingCourse(course);
      setFormTitle(course.title);
      setFormProgress(course.progress);
      setFormIcon(course.icon_name);
    } else {
      setEditingCourse(null);
      setFormTitle("");
      setFormProgress(50);
      setFormIcon("Code");
    }
    setIsModalOpen(true);
  };

  const handleSaveCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim()) return;

    if (editingCourse) {
      setCourses(courses.map(c => c.id === editingCourse.id 
        ? { ...c, title: formTitle, progress: Number(formProgress), icon_name: formIcon }
        : c
      ));
    } else {
      const newCourse: Course = {
        id: Date.now().toString(),
        title: formTitle,
        progress: Number(formProgress),
        icon_name: formIcon
      };
      setCourses([newCourse, ...courses]);
    }
    setIsModalOpen(false);
  };

  const handleDeleteCourse = (id: string) => {
    setCourses(courses.filter(c => c.id !== id));
  };

  const toggleSetting = (index: number) => {
    setSettingsState(prev => prev.map((item, i) => i === index ? !item : item));
  };

  return (
    <div className="flex min-h-screen bg-zinc-950 text-zinc-50 font-sans overflow-hidden">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <Header />

        <AnimatePresence mode="wait">
          
          {/* 1. DASHBOARD VIEW */}
          {activeTab === "dash" && (
            <motion.section 
              key="dash-view"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[minmax(160px,_auto)]"
            >
              {/* HERO TILE */}
              <div className="md:col-span-2 lg:col-span-3 relative overflow-hidden rounded-2xl border border-zinc-800 bg-gradient-to-br from-zinc-900 via-zinc-900 to-indigo-950/30 p-8 shadow-2xl flex flex-col justify-between md:flex-row md:items-center gap-6">
                <div>
                  <span className="text-xs font-semibold tracking-widest text-indigo-400 uppercase bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
                    ⚡ Next-Gen Learning Platform
                  </span>
                  <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mt-4 text-white">
                    Welcome back, Dev!
                  </h1>
                  <p className="text-zinc-400 mt-2 max-w-md text-sm">
                    Manage your custom frontend curriculum using the interactive controls below.
                  </p>
                </div>
                <button
                  onClick={() => openModal(null)}
                  className="flex items-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm transition-all shadow-lg shadow-indigo-600/20 shrink-0 self-start md:self-center"
                >
                  <Plus size={18} /> Add New Course
                </button>
              </div>

              {/* ACTIVITY TILE */}
              <div className="md:col-span-2 lg:col-span-2 rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 backdrop-blur-xl min-h-[260px] flex flex-col justify-between">
                <h3 className="font-semibold text-base text-zinc-200 mb-4">Activity Insights</h3>
                <div className="flex-1 w-full flex items-center justify-center rounded-xl bg-zinc-950/60 border border-zinc-800/80 p-4">
                  <ProgressChart />
                </div>
              </div>

              {/* DYNAMIC COURSE TILES */}
              {courses.map((course) => (
                <CourseCard 
                  key={course.id} 
                  id={course.id}
                  title={course.title} 
                  progress={course.progress} 
                  iconName={course.icon_name} 
                  onDelete={handleDeleteCourse}
                  onEdit={openModal}
                />
              ))}
            </motion.section>
          )}

          {/* 2. MY COURSES VIEW */}
          {activeTab === "courses" && (
            <motion.section key="courses-view" variants={containerVariants} initial="hidden" animate="visible" exit="exit" className="p-6 md:p-8 flex flex-col gap-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-zinc-100">My Curriculum</h2>
                  <p className="text-sm text-zinc-400">Total active modules: {courses.length}</p>
                </div>
                <button onClick={() => openModal(null)} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-sm transition-colors">
                  <Plus size={16} /> Add Course
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {courses.map((course) => (
                  <CourseCard 
                    key={course.id} 
                    id={course.id}
                    title={course.title} 
                    progress={course.progress} 
                    iconName={course.icon_name} 
                    onDelete={handleDeleteCourse}
                    onEdit={openModal}
                  />
                ))}
              </div>
            </motion.section>
          )}

          {/* 3. ANALYTICS VIEW */}
          {activeTab === "analytics" && (
            <motion.section key="analytics-view" variants={viewVariants} initial="initial" animate="animate" exit="exit" className="p-6 md:p-8 flex flex-col gap-8">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-zinc-100">Performance Analytics</h2>
                <p className="text-sm text-zinc-400">Deep-dive into your learning metrics.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { title: "Total Study Time", value: "42.5 hrs", desc: "+3.2 hrs this week", icon: Clock, color: "text-indigo-400" },
                  { title: "Avg. Progress Rate", value: "63.3%", desc: "Top 12% of students", icon: TrendingUp, color: "text-emerald-400" },
                  { title: "Certificates Earned", value: "2", desc: "HTML & CSS completed", icon: Trophy, color: "text-amber-400" },
                  { title: "Active Track", value: "Frontend Pro", desc: "Next: Next.js 15", icon: GraduationCap, color: "text-purple-400" },
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div key={i} className="p-5 rounded-xl border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm">
                      <div className="flex justify-between items-start mb-3">
                        <span className="text-xs text-zinc-400 font-medium">{item.title}</span>
                        <Icon size={18} className={item.color} />
                      </div>
                      <div className="text-2xl font-bold text-zinc-100 mb-1">{item.value}</div>
                      <div className="text-xs text-zinc-500">{item.desc}</div>
                    </div>
                  );
                })}
              </div>

              <div className="p-6 rounded-2xl border border-zinc-800 bg-zinc-900/30 backdrop-blur-md">
                <h3 className="font-semibold text-base text-zinc-200 mb-6">Daily Commitment Graph</h3>
                <div className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-900 flex items-center justify-center min-h-[220px]">
                  <ProgressChart />
                </div>
              </div>
            </motion.section>
          )}

          {/* 4. PROFILE VIEW */}
          {activeTab === "profile" && (
            <motion.section key="profile-view" variants={viewVariants} initial="initial" animate="animate" exit="exit" className="p-6 md:p-8 max-w-3xl">
              <div className="p-8 rounded-2xl border border-zinc-800 bg-zinc-900/30 backdrop-blur-md relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 blur-3xl rounded-full" />
                
                <div className="flex flex-col sm:flex-row items-center gap-6 pb-6 border-b border-zinc-800/60">
                  <div className="h-20 w-20 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-2xl font-black text-white shadow-xl shadow-indigo-500/10">
                    DEV
                  </div>
                  <div className="text-center sm:text-left">
                    <h2 className="text-2xl font-bold text-zinc-100">Guest Developer</h2>
                    <p className="text-sm text-indigo-400 font-medium">Frontend Engineering Intern Candidate</p>
                    <p className="text-xs text-zinc-500 mt-1">Member since May 2026</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
                  <div className="flex items-center gap-3 text-sm text-zinc-300 bg-zinc-900/60 p-4 rounded-xl border border-zinc-800/40">
                    <User size={18} className="text-zinc-500" />
                    <span>Username: <strong className="text-zinc-100">dev_intern_2026</strong></span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-zinc-300 bg-zinc-900/60 p-4 rounded-xl border border-zinc-800/40">
                    <Mail size={18} className="text-zinc-500" />
                    <span>Email: <strong className="text-zinc-100">intern@example.com</strong></span>
                  </div>
                </div>
              </div>
            </motion.section>
          )}

          {/* 5. SETTINGS VIEW */}
          {activeTab === "settings" && (
            <motion.section key="settings-view" variants={viewVariants} initial="initial" animate="animate" exit="exit" className="p-6 md:p-8 max-w-2xl">
              <div className="flex flex-col gap-6">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-zinc-100">Account Preferences</h2>
                  <p className="text-sm text-zinc-400">Configure your futuristic dashboard workspace settings.</p>
                </div>

                <div className="p-6 rounded-2xl border border-zinc-800 bg-zinc-900/20 backdrop-blur-md flex flex-col gap-4">
                  {[
                    { label: "High-Fidelity Animations", desc: "Toggle spring hardware-acceleration physics" },
                    { label: "Enforce Dark Mode Ecosystem", desc: "Lock background to deep dark tones" },
                    { label: "Live Supabase Sync", desc: "Automate edge database status notifications" },
                  ].map((opt, i) => (
                    <div key={i} className="flex justify-between items-center p-4 rounded-xl bg-zinc-900/60 border border-zinc-800/40">
                      <div>
                        <div className="text-sm font-medium text-zinc-200">{opt.label}</div>
                        <div className="text-xs text-zinc-500">{opt.desc}</div>
                      </div>
                      <button 
                        type="button"
                        onClick={() => toggleSetting(i)}
                        className={`h-6 w-11 rounded-full p-0.5 transition-colors duration-200 focus:outline-none ${settingsState[i] ? 'bg-indigo-500' : 'bg-zinc-800'}`}
                      >
                        <div className={`h-5 w-5 rounded-full bg-white transition-transform duration-200 ${settingsState[i] ? 'translate-x-5' : 'translate-x-0'}`} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </motion.section>
          )}

        </AnimatePresence>
      </main>

      {/* POPUP MODAL FORM FOR CRUD */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} className="bg-zinc-900 border border-zinc-800 w-full max-w-md rounded-2xl p-6 relative shadow-2xl">
              <button onClick={() => setIsModalOpen(false)} className="absolute top-4 right-4 text-zinc-400 hover:text-zinc-200">
                <X size={18} />
              </button>

              <h2 className="text-xl font-bold text-white mb-6">
                {editingCourse ? "✏️ Edit Course Blueprint" : "🚀 Create New Course"}
              </h2>

              <form onSubmit={handleSaveCourse} className="flex flex-col gap-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">Course Title</label>
                  <input type="text" value={formTitle} onChange={(e) => setFormTitle(e.target.value)} placeholder="e.g., Advanced JavaScript" className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-zinc-100 focus:outline-none focus:border-indigo-500 transition-colors" />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">Progress ({formProgress}%)</label>
                  <input type="range" min="0" max="100" value={formProgress} onChange={(e) => setFormProgress(Number(e.target.value))} className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-indigo-500" />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">Select Icon</label>
                  <select value={formIcon} onChange={(e) => setFormIcon(e.target.value)} className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-zinc-100 focus:outline-none focus:border-indigo-500 transition-colors">
                    <option value="Braces">Braces / JavaScript</option>
                    <option value="Atom">Atom / React</option>
                    <option value="Layers">Layers / Next.js</option>
                    <option value="Palette">Palette / CSS</option>
                    <option value="FileCode">FileCode / HTML</option>
                    <option value="ShieldAlert">Shield / TypeScript</option>
                  </select>
                </div>

                <button type="submit" className="mt-2 w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl text-sm transition-colors shadow-lg">
                  {editingCourse ? "Save Changes" : "Deploy Course"}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}