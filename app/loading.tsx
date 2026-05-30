export default function Loading() {
  return (
    <div className="flex min-h-screen bg-zinc-950 text-zinc-50 font-sans overflow-hidden">
      
      {/* 1. Mock Sidebar Skeleton (स्थिर रहेगा, ब्लिंक नहीं करेगा) */}
      <div className="w-64 h-screen bg-zinc-950 border-r border-zinc-900 hidden lg:block p-6 flex-shrink-0">
        <div className="h-8 w-32 bg-zinc-900 rounded-lg animate-pulse mb-8" />
        <div className="space-y-4">
          <div className="h-10 w-full bg-zinc-900/60 rounded-xl animate-pulse" />
          <div className="h-10 w-full bg-zinc-900/60 rounded-xl animate-pulse" />
          <div className="h-10 w-full bg-zinc-900/60 rounded-xl animate-pulse" />
          <div className="h-10 w-full bg-zinc-900/60 rounded-xl animate-pulse" />
        </div>
      </div>
      
      {/* Right Side Area */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden p-6 md:p-8">
        
        {/* 2. Mock Header Skeleton (ताकि Layout Shift न हो) */}
        <div className="mb-6 space-y-2">
          <div className="h-7 w-48 bg-zinc-900 rounded-lg animate-pulse" />
          <div className="h-4 w-64 bg-zinc-900/50 rounded-md animate-pulse" />
        </div>

        {/* 3. Bento Grid Skeleton Area */}
        <div className="flex-1 overflow-y-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[minmax(160px,_auto)]">
          
          {/* Hero Tile Skeleton */}
          <div className="md:col-span-2 lg:col-span-3 h-48 bg-zinc-900/40 rounded-2xl border border-zinc-900 animate-pulse" />
          
          {/* Activity Tile Skeleton */}
          <div className="md:col-span-2 lg:col-span-2 h-[260px] bg-zinc-900/40 rounded-2xl border border-zinc-900 animate-pulse" />
          
          {/* Course Card Skeletons (आपके असली कार्ड्स की तरह ही दिखेंगे) */}
          <div className="h-[210px] bg-zinc-900/40 rounded-2xl border border-zinc-900 animate-pulse" />
          <div className="h-[210px] bg-zinc-900/40 rounded-2xl border border-zinc-900 animate-pulse" />
          <div className="h-[210px] bg-zinc-900/40 rounded-2xl border border-zinc-900 animate-pulse" />
        </div>

      </div>
    </div>
  );
}