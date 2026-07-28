// src/components/JobRow.jsx
"use client";

import React, { useState, useEffect, useRef } from "react";
import JobCard from "./JobCard";
import Link from "next/link";

export default function JobRow({ title, query }) {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const rowRef = useRef(null);

  // 1. DATA FETCHING & AUTO-REFRESH (Unchanged logic)
  useEffect(() => {
    let isMounted = true;

    async function loadJobs() {
      try {
        setLoading(true);
        const res = await fetch(`/api/jobs?query=${encodeURIComponent(query)}&limit=40`);
        
        const text = await res.text();
        let data = { jobs: [] };
        
        if (text && text.trim().length > 0) {
          try {
            data = JSON.parse(text);
          } catch (e) {
            console.warn(`Incomplete JSON response skipped for ${query}`);
          }
        }

        if (isMounted) {
          setJobs(data.jobs || []);
        }
      } catch (err) {
        if (isMounted) setJobs([]);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadJobs();
    
    // 30 min auto-refresh timer
    const timer = setInterval(loadJobs, 30 * 60 * 1000);
    return () => { isMounted = false; clearInterval(timer); };
  }, [query]);

  // Desktop Left/Right arrow scroll handle
  const handleScroll = (offset) => {
    rowRef.current?.scrollBy({ left: offset, behavior: "smooth" });
  };

  return (
    // Responsive outer margin
    <div className="mb-8 sm:mb-12">
      
      {/* 1. RESPONSIVE HEADER SECTION */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 sm:mb-6">
        <div>
          {/* Fluid Font Sizing: text-lg -> text-xl -> text-2xl */}
          <h2 className="text-lg sm:text-xl md:text-2xl font-black text-slate-900 tracking-tight">
            {title}
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 font-medium mt-0.5">
            Showing top live opportunities
          </p>
        </div>

        {/* Action Buttons (Arrows hidden on mobile, View All always visible) */}
        <div className="flex items-center justify-between sm:justify-end gap-2 w-full sm:w-auto">
          <div className="flex items-center gap-1.5 hidden sm:flex">
            <button
              onClick={() => handleScroll(-350)}
              aria-label="Scroll left"
              className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 active:scale-95 text-slate-700 font-bold flex items-center justify-center transition shadow-xs"
            >
              &#8592;
            </button>
            <button
              onClick={() => handleScroll(350)}
              aria-label="Scroll right"
              className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 active:scale-95 text-slate-700 font-bold flex items-center justify-center transition shadow-xs"
            >
              &#8594;
            </button>
          </div>

          <Link
            href={`/?stack=${encodeURIComponent(title)}`}
            className="w-full sm:w-auto text-center px-4 py-2 sm:py-1.5 rounded-xl text-xs font-bold text-blue-600 bg-blue-50 hover:bg-blue-100 transition shrink-0"
          >
            View All &rarr;
          </Link>
        </div>
      </div>

      {/* 2. RESPONSIVE LOADING SKELETON */}
      {loading ? (
        <div className="flex gap-4 sm:gap-6 overflow-hidden py-2">
          {[1, 2, 3, 4].map((n) => (
            /* Responsive Skeleton Widths matching actual cards */
            <div 
              key={n} 
              className="w-[82vw] max-w-[300px] sm:max-w-none sm:w-[320px] md:w-[350px] h-[240px] bg-slate-100 animate-pulse rounded-[24px] sm:rounded-[28px] shrink-0" 
            />
          ))}
        </div>
      ) : jobs.length === 0 ? (
        <div className="py-10 text-center bg-slate-50 rounded-[24px] sm:rounded-[28px] border border-dashed border-slate-200 p-4">
          <p className="text-xs sm:text-sm font-semibold text-slate-400">
            No active opportunities found for this category right now.
          </p>
        </div>
      ) : (
        /* 3. ULTRA-RESPONSIVE HORIZONTAL SCROLL TRACK */
        <div
          ref={rowRef}
          className="flex gap-4 sm:gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-6 pt-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden touch-pan-x"
        >
          {jobs.map((job) => {
            const formattedJob = {
              id: job.id,
              title: job.title || "Senior UX Designer",
              company: job.company?.display_name || "Verified Tech Co.",
              location: job.location?.display_name || "India (Remote)",
              salary: job.salary_min ? `₹${Math.round(job.salary_min).toLocaleString()} /mo` : "Stipend Disclosed on Site",
              postedDate: job.created 
                ? new Date(job.created).toLocaleDateString("en-GB", { day: '2-digit', month: 'short' }) 
                : "New",
              applyUrl: job.redirect_url || "#",
            };

            return (
              /* ⚡ THE MAGIC RESPONSIVE WIDTH:
                 - Mobile: w-[82vw] max-w-[300px] (Leaves 18% space for next card to peek out!)
                 - Tablet (sm): w-[320px]
                 - Desktop (md+): w-[350px] (Perfect wide proportion)
              */
              <div 
                key={job.id} 
                className="w-[82vw] max-w-[300px] sm:max-w-none sm:w-[320px] md:w-[350px] shrink-0 snap-start sm:snap-align-none"
              >
                <JobCard job={formattedJob} />
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}