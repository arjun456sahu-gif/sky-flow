

// // // src/app/explore/page.jsx
// // "use client"; // ⚡ OPTIMIZATION 1: Client component zaroori hai staggered loading (timers) ke liye

// // import React, { useState, useEffect } from "react";
// // import JobRow from "@/components/JobRow";

// // const TECH_STACKS = [
// //   { title: "Trending in React & Web Dev", query: "React intern" },
// //   { title: "Fresh Python & AI Opportunities", query: "Python intern" },
// //   { title: "Java & Software Engineering", query: "Java developer" },
// //   { title: "Node.js & Backend Roles", query: "Node.js intern" },
// //   { title: "Data Science & Analytics", query: "Data Science" },
// //   { title: "Cloud, DevOps & Full Stack", query: "Full Stack intern" },
// // ];

// // export default function ExplorePage() {
// //   // ⚡ OPTIMIZATION 2: Waterfall State. Page load par sirf 1 row load hogi.
// //   const [visibleCount, setVisibleCount] = useState(1);

// //   // ⚡ OPTIMIZATION 3: Har 800ms me ek nayi row aayegi (API spam ruk jayega aur UI freeze nahi hoga)
// //   useEffect(() => {
// //     if (visibleCount < TECH_STACKS.length) {
// //       const timer = setTimeout(() => {
// //         setVisibleCount((prev) => prev + 1);
// //       }, 800);
// //       return () => clearTimeout(timer);
// //     }
// //   }, [visibleCount]);

// //   return (
// //     <>
   

// //       {/* ⚡ OPTIMIZATION 4: transform-gpu lagaya hai taaki main layout render fast ho */}
// //       <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 overflow-x-hidden w-full transform-gpu">
        
// //         {/* Premium Header Banner */}
// //         <div className="mb-10 border-b border-slate-200/80 pb-8">
// //           <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 font-bold text-[11px] uppercase tracking-wider mb-3">
// //             ⚡ Live Adzuna Feed • Auto-Refreshes Every 30 Mins
// //           </span>
          
// //           <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
// //             Explore by <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-indigo-600">Categories</span>
// //           </h1>
          
// //           <p className="mt-1 text-sm text-slate-500 font-medium">
// //             Browse live internships and jobs divided across 6 major technology stacks.
// //           </p>
// //         </div>

// //         {/* Horizontal Rows Container */}
// //         <div className="space-y-8">
// //           {/* ⚡ OPTIMIZATION 5: Array ko slice kiya aur key={index} hatakar unique query lagayi (React ki memory fast karne ke liye) */}
// //           {TECH_STACKS.slice(0, visibleCount).map((stack) => (
// //             <JobRow
// //               key={stack.query} 
// //               title={stack.title}
// //               query={stack.query}
// //             />
// //           ))}
// //         </div>

// //       </main>
// //     </>
// //   );
// // }

// // src/app/explore/page.jsx
// "use client";

// import React from "react";
// import Header from "@/components/Header";
// import JobRow from "@/components/JobRow";

// const TECH_STACKS = [
//   { title: "Trending in React & Web Dev", query: "React intern" },
//   { title: "Fresh Python & AI Opportunities", query: "Python intern" },
//   { title: "Java & Software Engineering", query: "Java developer" },
//   { title: "Node.js & Backend Roles", query: "Node.js intern" },
//   { title: "Data Science & Analytics", query: "Data Science" },
//   { title: "Cloud, DevOps & Full Stack", query: "Full Stack intern" },
// ];

// export default function ExplorePage() {
//   // ⚡ FIX: Yahan se State aur Timer hata diya! Ab parent page lag nahi karega.
//   return (
//     <>
//       <Header />
//       <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 overflow-x-hidden w-full">
//         <div className="mb-10 border-b border-slate-200/80 pb-8">
//           <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 font-bold text-[11px] uppercase tracking-wider mb-3">
//             ⚡ Live Adzuna Feed • Auto-Refreshes Every 30 Mins
//           </span>
//           <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
//             Explore by <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-indigo-600">Categories</span>
//           </h1>
//           <p className="mt-1 text-sm text-slate-500 font-medium">
//             Browse live internships and jobs divided across 6 major technology stacks.
//           </p>
//         </div>

//         <div className="space-y-8">
//           {TECH_STACKS.map((stack, index) => (
//             <JobRow
//               key={stack.query}
//               title={stack.title}
//               query={stack.query}
//               index={index} // ⚡ NAYA: Har row ko uska index number bhej rahe hain
//             />
//           ))}
//         </div>
//       </main>
//     </>
//   );
// }


// src/app/page.jsx (या explore/page.jsx)
"use client";

import React from "react";
import JobRow from "@/components/JobRow"; // अपने हिसाब से पाथ चेक कर लेना

export default function HomeLayout() {
  // ⚡ बिल्कुल तुम्हारे वीडियो वाली कैटेगरीज
  const categories = [
    { title: "Trending in React & Web Dev", query: "React Web Developer" },
    { title: "Fresh Python & AI Opportunities", query: "Python AI" },
    { title: "Node.js & Backend Roles", query: "Node Backend" },
    { title: "Data Science & Analytics", query: "Data Science Analytics" },
    { title: "Cloud, DevOps & Full Stack", query: "DevOps Full Stack" },
    { title: "Java & Software Engineering", query: "Java Software Engineer" }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 overflow-x-hidden">
      
      {/* ⚡ अगर हेडर सेक्शन रखना है तो (ऑप्शनल) */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
          Explore by <span className="text-blue-600">Categories</span>
        </h1>
        <p className="text-sm sm:text-base text-slate-500 mt-2">
          Browse live internships and jobs divided across major technology stacks.
        </p>
      </div>

      {/* ⚡ तुम्हारे हॉरिजॉन्टल Rows यहाँ रेंडर होंगे */}
      <div className="flex flex-col gap-2">
        {categories.map((category, index) => (
          <JobRow 
            key={index} 
            title={category.title} 
            query={category.query} 
            index={index} 
          />
        ))}
      </div>

    </div>
  );
}