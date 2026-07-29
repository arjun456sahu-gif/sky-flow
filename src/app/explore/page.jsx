// src/app/explore/page.jsx
import Header from "@/components/Header";
import JobRow from "@/components/JobRow";

const TECH_STACKS = [
  { title: "⚛️ Trending in React & Web Dev", query: "React intern" },
  { title: "🐍 Fresh Python & AI Opportunities", query: "Python intern" },
  { title: "☕ Java & Software Engineering", query: "Java developer" },
  { title: "🟢 Node.js & Backend Roles", query: "Node.js intern" },
  { title: "📊 Data Science & Analytics", query: "Data Science" },
  { title: "☁️ Cloud, DevOps & Full Stack", query: "Full Stack intern" },
];

export default function ExplorePage() {
  return (
    <>
      {/* Navbar Header Restored */}
      <Header />

      {/* ⚡ PRO FIX: 'overflow-x-hidden w-full' lagane se mobile par poora page left-right hilna completely band ho jayega! */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 overflow-x-hidden w-full">
        
        {/* Premium Header Banner */}
        <div className="mb-10 border-b border-slate-200/80 pb-8">
          <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 font-bold text-[11px] uppercase tracking-wider mb-3">
            ⚡ Live Adzuna Feed • Auto-Refreshes Every 30 Mins
          </span>
          
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Explore by <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-indigo-600">Categories</span>
          </h1>
          
          <p className="mt-1 text-sm text-slate-500 font-medium">
            Browse live internships and jobs divided across 6 major technology stacks.
          </p>
        </div>

        {/* Horizontal Rows Container */}
        <div className="space-y-8">
          {TECH_STACKS.map((stack, index) => (
            <JobRow
              key={index}
              title={stack.title}
              query={stack.query}
            />
          ))}
        </div>

      </main>
    </>
  );
}