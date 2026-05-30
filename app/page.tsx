import DashboardClientLayout from "./components/DashboardClientLayout";

export interface Course {
  id: string;
  title: string;
  progress: number;
  icon_name: string;
}

export default async function Page() {
  // आपके बताए गए सभी कोर्सेस यहाँ ऐड कर दिए हैं (प्रॉपर Lucide Icons के साथ)
  const mockCourses: Course[] = [
    { id: "1", title: "HTML5 & Semantic Web", progress: 95, icon_name: "FileCode" },
    { id: "2", title: "CSS3 Advanced Architecture", progress: 80, icon_name: "Palette" },
    { id: "3", title: "JavaScript ES6+ Core", progress: 70, icon_name: "Braces" },
    { id: "4", title: "React.js Component Design", progress: 60, icon_name: "Atom" },
    { id: "5", title: "Next.js 15 App Router", progress: 45, icon_name: "Layers" },
    { id: "6", title: "TypeScript Production Pro", progress: 30, icon_name: "ShieldAlert" },
  ];

  return (
    <DashboardClientLayout 
      courses={mockCourses} 
      errorMsg={null} 
    />
  );
}