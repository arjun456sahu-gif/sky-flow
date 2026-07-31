
// // // src/components/JobRow.jsx
// // "use client";

// // import React, { useState, useEffect, useRef } from "react";
// // import JobCard from "./JobCard";
// // import Link from "next/link";

// // // ⚡ OPTIMIZATION 1: React.memo() add kiya! Ab jab nayi row aayegi, toh purani rows dubara render nahi hongi (Massive CPU saver).
// // export default React.memo(function JobRow({ title, query }) {
// //   const [jobs, setJobs] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const rowRef = useRef(null);

// //   // API FETCH LOGIC
// //   useEffect(() => {
// //     let isMounted = true;

// //     async function loadJobs() {
// //       try {
// //         setLoading(true);
// //         const res = await fetch(`/api/jobs?query=${encodeURIComponent(query)}&limit=20`, {
// //           cache: 'no-store' // Hamesha fresh data layega
// //         });
        
// //         if (!res.ok) throw new Error("API Issue");
        
// //         const data = await res.json();

// //         if (isMounted) {
// //           setJobs(data.jobs || []);
// //         }
// //       } catch (err) {
// //         if (isMounted) setJobs([]);
// //       } finally {
// //         if (isMounted) setLoading(false);
// //       }
// //     }

// //     loadJobs();
// //   }, [query]);

// //   const handleScroll = (offset) => {
// //     rowRef.current?.scrollBy({ left: offset, behavior: "smooth" });
// //   };

// //   return (
// //     <div className="mb-8 sm:mb-12 w-full">
// //       <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 sm:mb-6">
// //         <div>
// //           <h2 className="text-lg sm:text-xl md:text-2xl font-black text-slate-900 tracking-tight">
// //             {title}
// //           </h2>
// //           <p className="text-xs sm:text-sm text-slate-400 font-medium mt-0.5">
// //             Showing top live opportunities
// //           </p>
// //         </div>

// //         <div className="flex items-center justify-between sm:justify-end gap-2 w-full sm:w-auto">
// //           <div className="flex items-center gap-1.5 hidden sm:flex">
// //             <button onClick={() => handleScroll(-350)} className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 active:scale-95 text-slate-700 font-bold flex items-center justify-center transition shadow-xs">&#8592;</button>
// //             <button onClick={() => handleScroll(350)} className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 active:scale-95 text-slate-700 font-bold flex items-center justify-center transition shadow-xs">&#8594;</button>
// //           </div>
// //           <Link href={`/?stack=${encodeURIComponent(title)}`} className="w-full sm:w-auto text-center px-4 py-2 sm:py-1.5 rounded-xl text-xs font-bold text-blue-600 bg-blue-50 hover:bg-blue-100 transition shrink-0">
// //             View All &rarr;
// //           </Link>
// //         </div>
// //       </div>

// //       {loading ? (
// //         <div className="flex gap-4 sm:gap-6 overflow-hidden py-2 w-full">
// //           {[1, 2, 3, 4].map((n) => (
// //             <div key={n} className="w-[280px] sm:w-[320px] md:w-[350px] h-[240px] bg-slate-100 animate-pulse rounded-[24px] sm:rounded-[28px] shrink-0" />
// //           ))}
// //         </div>
// //       ) : jobs.length === 0 ? (
// //         <div className="py-10 text-center bg-slate-50 rounded-[24px] sm:rounded-[28px] border border-dashed border-slate-200 p-4">
// //           <p className="text-xs sm:text-sm font-semibold text-slate-400">
// //             No active opportunities found for this category right now.
// //           </p>
// //         </div>
// //       ) : (
// //         /* ⚡ OPTIMIZATION 2: 'transform-gpu' lagaya hai jisse swiping/scrolling seedha graphic card handle karega. No UI stutter! */
// //         <div
// //           ref={rowRef}
// //           className="flex gap-4 sm:gap-6 overflow-x-auto overflow-y-hidden overscroll-x-contain scroll-smooth snap-x snap-mandatory pb-6 pt-1 w-full [scrollbar-width:none] [&::-webkit-scrollbar]:hidden touch-pan-x transform-gpu"
// //         >
// //           {jobs.map((job) => {
// //             const formattedJob = {
// //               id: job.id,
// //               title: job.title || "Senior UX Designer",
// //               company: job.company?.display_name || "Verified Tech Co.",
// //               location: job.location?.display_name || "India (Remote)",
// //               salary: job.salary_min ? `₹${Math.round(job.salary_min).toLocaleString()} /mo` : "Stipend Disclosed on Site",
// //               postedDate: job.created ? new Date(job.created).toLocaleDateString("en-GB", { day: '2-digit', month: 'short' }) : "New",
// //               applyUrl: job.redirect_url || "#",
// //             };

// //             return (
// //               <div key={job.id} className="w-[280px] sm:w-[320px] md:w-[350px] shrink-0 snap-start sm:snap-align-none">
// //                 <JobCard job={formattedJob} />
// //               </div>
// //             );
// //           })}
// //         </div>
// //       )}
// //     </div>
// //   );
// // });

// // src/components/JobRow.jsx
// "use client";

// import React, { useState, useEffect, useRef } from "react";
// import JobCard from "./JobCard";
// import Link from "next/link";

// // ⚡ index prop receive kar rahe hain
// export default React.memo(function JobRow({ title, query, index = 0 }) {
//   const [jobs, setJobs] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const rowRef = useRef(null);

//   useEffect(() => {
//     let isMounted = true;
    
//     // ⚡ THE MAGIC: Har row apne index ke hisab se wait karegi (0s, 0.8s, 1.6s...)
//     // API 429 block nahi hogi aur Page freeze nahi hoga!
//     const delay = index * 800; 

//     const loadTimer = setTimeout(async () => {
//       try {
//         const res = await fetch(`/api/jobs?query=${encodeURIComponent(query)}&limit=20`, {
//           cache: 'no-store' 
//         });
        
//         if (!res.ok) throw new Error("API Issue");
        
//         const data = await res.json();

//         if (isMounted) {
//           setJobs(data.jobs || []);
//           setLoading(false);
//         }
//       } catch (err) {
//         if (isMounted) {
//           setJobs([]);
//           setLoading(false);
//         }
//       }
//     }, delay);

//     return () => {
//       isMounted = false;
//       clearTimeout(loadTimer); // Cleanup zaroori hai
//     };
//   }, [query, index]);

//   const handleScroll = (offset) => {
//     rowRef.current?.scrollBy({ left: offset, behavior: "smooth" });
//   };

//   return (
//     <div className="mb-8 sm:mb-12 w-full">
//       <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 sm:mb-6">
//         <div>
//           <h2 className="text-lg sm:text-xl md:text-2xl font-black text-slate-900 tracking-tight">
//             {title}
//           </h2>
//           <p className="text-xs sm:text-sm text-slate-400 font-medium mt-0.5">
//             Showing top live opportunities
//           </p>
//         </div>

//         <div className="flex items-center justify-between sm:justify-end gap-2 w-full sm:w-auto">
//           <div className="flex items-center gap-1.5 hidden sm:flex">
//             <button onClick={() => handleScroll(-350)} className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 active:scale-95 text-slate-700 font-bold flex items-center justify-center transition shadow-xs">&#8592;</button>
//             <button onClick={() => handleScroll(350)} className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 active:scale-95 text-slate-700 font-bold flex items-center justify-center transition shadow-xs">&#8594;</button>
//           </div>
//           <Link href={`/?stack=${encodeURIComponent(title)}`} className="w-full sm:w-auto text-center px-4 py-2 sm:py-1.5 rounded-xl text-xs font-bold text-blue-600 bg-blue-50 hover:bg-blue-100 transition shrink-0">
//             View All &rarr;
//           </Link>
//         </div>
//       </div>

//       {loading ? (
//         <div className="flex gap-4 sm:gap-6 overflow-hidden py-2 w-full">
//           {[1, 2, 3, 4].map((n) => (
//             <div key={n} className="w-[280px] sm:w-[320px] md:w-[350px] h-[240px] bg-slate-100 animate-pulse rounded-[24px] sm:rounded-[28px] shrink-0" />
//           ))}
//         </div>
//       ) : jobs.length === 0 ? (
//         <div className="py-10 text-center bg-slate-50 rounded-[24px] sm:rounded-[28px] border border-dashed border-slate-200 p-4">
//           <p className="text-xs sm:text-sm font-semibold text-slate-400">
//             No active opportunities found for this category right now.
//           </p>
//         </div>
//       ) : (
//         <div
//           ref={rowRef}
//           // ⚡ CSS FIX: will-change-transform add kiya taaki scroll super smooth rahe
//           className="flex gap-4 sm:gap-6 overflow-x-auto overflow-y-hidden overscroll-x-contain scroll-smooth snap-x snap-mandatory pb-6 pt-1 w-full [scrollbar-width:none] [&::-webkit-scrollbar]:hidden touch-pan-x transform-gpu will-change-transform"
//         >
//           {jobs.map((job) => {
//             const formattedJob = {
//               id: job.id,
//               title: job.title || "Senior UX Designer",
//               company: job.company?.display_name || "Verified Tech Co.",
//               location: job.location?.display_name || "India (Remote)",
//               salary: job.salary_min ? `₹${Math.round(job.salary_min).toLocaleString()} /mo` : "Stipend Disclosed on Site",
//               postedDate: job.created ? new Date(job.created).toLocaleDateString("en-GB", { day: '2-digit', month: 'short' }) : "New",
//               applyUrl: job.redirect_url || "#",
//             };

//             return (
//               <div key={job.id} className="w-[280px] sm:w-[320px] md:w-[350px] shrink-0 snap-start sm:snap-align-none">
//                 <JobCard job={formattedJob} />
//               </div>
//             );
//           })}
//         </div>
//       )}
//     </div>
//   );
// });


// src/components/JobRow.jsx
"use client";

import React, { useState, useEffect, useRef } from "react";
import JobCard from "./JobCard";
import Link from "next/link";

export default React.memo(function JobRow({ title, query, index = 0 }) {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [shouldFetch, setShouldFetch] = useState(false); // ⚡ Lazy Load trigger
  
  const rowRef = useRef(null);
  const containerRef = useRef(null); 

  // 1. Intersection Observer: जब Row स्क्रीन के पास आएगी, तभी API कॉल होगा
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldFetch(true);
          observer.disconnect(); 
        }
      },
      { rootMargin: "300px" } 
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // 2. Data Fetching (सिर्फ 7 कार्ड्स के लिए)
  useEffect(() => {
    if (!shouldFetch) return;

    let isMounted = true;
    const delay = index * 300; // स्क्रॉल स्मूथ रखने के लिए हल्का सा डिले

    const loadTimer = setTimeout(async () => {
      try {
        // ⚡ limit=7 कर दिया गया है
        const res = await fetch(`/api/jobs?query=${encodeURIComponent(query)}&limit=7`, {
          cache: 'no-store' 
        });
        
        if (!res.ok) throw new Error("API Issue");
        
        const data = await res.json();

        if (isMounted) {
          // ⚡ .slice(0, 7) लगाकर सुनिश्चित कर रहे हैं कि सिर्फ 7 जॉब्स ही रेंडर हों
          const formattedJobs = (data.jobs || []).slice(0, 7).map(job => ({
            id: job.id,
            title: job.title || "Senior UX Designer",
            company: job.company?.display_name || "Verified Tech Co.",
            location: job.location?.display_name || "India (Remote)",
            salary: job.salary_min ? `₹${Math.round(job.salary_min).toLocaleString()} /mo` : "Stipend Disclosed on Site",
            postedDate: job.created ? new Date(job.created).toLocaleDateString("en-GB", { day: '2-digit', month: 'short' }) : "New",
            applyUrl: job.redirect_url || "#",
          }));

          setJobs(formattedJobs);
          setLoading(false);
        }
      } catch (err) {
        if (isMounted) {
          setJobs([]);
          setLoading(false);
        }
      }
    }, delay);

    return () => {
      isMounted = false;
      clearTimeout(loadTimer);
    };
  }, [query, index, shouldFetch]);

  const handleScroll = (offset) => {
    rowRef.current?.scrollBy({ left: offset, behavior: "smooth" });
  };

  return (
    <div ref={containerRef} className="mb-8 sm:mb-12 w-full [content-visibility:auto]"> 
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 sm:mb-6">
        <div>
          <h2 className="text-lg sm:text-xl md:text-2xl font-black text-slate-900 tracking-tight">
            {title}
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 font-medium mt-0.5">
            Showing top live opportunities
          </p>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-2 w-full sm:w-auto">
          <div className="flex items-center gap-1.5 hidden sm:flex">
            <button onClick={() => handleScroll(-350)} className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 active:scale-95 text-slate-700 font-bold flex items-center justify-center transition shadow-xs">&#8592;</button>
            <button onClick={() => handleScroll(350)} className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 active:scale-95 text-slate-700 font-bold flex items-center justify-center transition shadow-xs">&#8594;</button>
          </div>
          <Link href={`/?stack=${encodeURIComponent(title)}`} className="w-full sm:w-auto text-center px-4 py-2 sm:py-1.5 rounded-xl text-xs font-bold text-blue-600 bg-blue-50 hover:bg-blue-100 transition shrink-0">
            View All &rarr;
          </Link>
        </div>
      </div>

      {loading ? (
        <div className="flex gap-4 sm:gap-6 overflow-hidden py-2 w-full">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="w-[280px] sm:w-[320px] md:w-[350px] h-[240px] bg-slate-100 animate-pulse rounded-[24px] sm:rounded-[28px] shrink-0" />
          ))}
        </div>
      ) : jobs.length === 0 ? (
        <div className="py-10 text-center bg-slate-50 rounded-[24px] sm:rounded-[28px] border border-dashed border-slate-200 p-4">
          <p className="text-xs sm:text-sm font-semibold text-slate-400">
            No active opportunities found for this category right now.
          </p>
        </div>
      ) : (
        <div
          ref={rowRef}
          className="flex gap-4 sm:gap-6 overflow-x-auto overflow-y-hidden overscroll-x-contain scroll-smooth snap-x snap-mandatory pb-6 pt-1 w-full [scrollbar-width:none] [&::-webkit-scrollbar]:hidden touch-pan-x transform-gpu will-change-transform"
        >
          {jobs.map((job) => (
            <div key={job.id} className="w-[280px] sm:w-[320px] md:w-[350px] shrink-0 snap-start sm:snap-align-none">
              <JobCard job={job} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
});