// src/components/DynamicHero.jsx
"use client";

import { usePathname } from "next/navigation";

export default function DynamicHero() {
  const pathname = usePathname();

  const pageData = {
    "/": {
      badge: "✨ Welcome to skyflow_ui",
      title: "Find Your Dream Role Faster",
      highlight: "Dream Role",
      subtitle: "Aggregated, verified, and premium opportunities for freshers and professionals. Start your tech journey today.",
      gradient: "from-sky-50 via-white to-white",
      badgeColor: "text-sky-600 bg-sky-50 border-sky-100"
    },
    "/explore": {
      badge: "🚀 0-Experience Needed",
      title: "Explore Premium Internships",
      highlight: "Internships",
      subtitle: "Strictly verified, remote-first internships aggregated from top tech sources. Build your resume with real work.",
      gradient: "from-blue-50 via-white to-white",
      badgeColor: "text-blue-600 bg-blue-50 border-blue-100"
    },
    "/jobs": {
      badge: "💼 Full-Time Roles",
      title: "Discover Top Tech Jobs",
      highlight: "Tech Jobs",
      subtitle: "Handpicked full-time roles to accelerate your career growth. Filtered to remove the noise and bring you the best.",
      gradient: "from-slate-100 via-white to-white",
      badgeColor: "text-slate-600 bg-slate-100 border-slate-200"
    },
    "/Settings": {
      badge: "👤 Your Dashboard",
      title: "Manage Your Profile",
      highlight: "Profile",
      subtitle: "Track your applications, saved jobs, and update your resume all in one place.",
      gradient: "from-indigo-50 via-white to-white",
      badgeColor: "text-indigo-600 bg-indigo-50 border-indigo-100"
    },
    "/About": {
      badge: "� About Us",
      title: "Learn More About Our Mission",
      highlight: "Mission",
      subtitle: "Discover the story behind skyflow_ui and how we're revolutionizing the way professionals find their next career step.",
      gradient: "from-green-50 via-white to-white",
      badgeColor: "text-indigo-600 bg-indigo-50 border-indigo-100"
    },

  };

  const defaultData = {
    badge: "Explore Opportunities",
    title: "Find Your Next Opportunity",
    highlight: "Opportunity",
    subtitle: "Browse through our curated list of tech roles.",
    gradient: "from-slate-50 via-white to-white",
    badgeColor: "text-slate-600 bg-slate-50 border-slate-100"
  };

  const current = pageData[pathname] || defaultData;
  const titleParts = current.title.split(current.highlight);

  return (
    <section className={`relative overflow-hidden bg-gradient-to-b ${current.gradient} pt-12 pb-10 sm:pt-20 sm:pb-16 border-b border-slate-100`}>
      
      {/* Background Decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-sky-400/10 blur-[100px] rounded-full pointer-events-none"></div>

      {/* ⚡ FIX 1: Parent container ko flex-col aur items-center de diya taki mobile/desktop dono me sab center me rahe */}
      <div className="relative max-w-5xl mx-auto px-5 sm:px-6 lg:px-8 flex flex-col items-center justify-center text-center">
        
        {/* ⚡ FIX 2: Badge (White Box) me 'w-fit' lagaya taki wo faile nahi, aur margin-bottom ko adjust kiya */}
        <div className={`inline-flex w-fit items-center px-4 py-1.5 rounded-full border text-[13px] sm:text-sm font-bold mb-5 sm:mb-6 ${current.badgeColor} shadow-sm`}>
          {current.badge}
        </div>

        {/* ⚡ FIX 3: Mobile ke liye text size aur line-height (gap) ko perfect kiya (leading-[1.15]) */}
        <h1 className="text-[32px] sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.2] sm:leading-tight">
          {titleParts.length > 1 ? (
            <>
              {titleParts[0]}
              {/* Highlight word ke aas paas thoda gap (px-1) de diya */}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-blue-600 px-1">
                {current.highlight}
              </span>
              {titleParts[1]}
            </>
          ) : (
            current.title
          )}
        </h1>

        {/* ⚡ FIX 4: Subtitle me mt-4 (margin-top) aur relaxed line height lagayi taki saans le sake */}
        <p className="mt-4 sm:mt-6 text-[15px] sm:text-lg md:text-xl text-slate-500 font-medium max-w-2xl leading-relaxed">
          {current.subtitle}
        </p>

      </div>
    </section>
  );
}