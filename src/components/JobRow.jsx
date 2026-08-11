

// src/components/JobRow.jsx
"use client";

import React, { useState, useEffect, useRef } from "react";
import JobCard from "./JobCard";
import Link from "next/link";

export default React.memo(function JobRow({ title, query, index = 0 }) {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [shouldFetch, setShouldFetch] = useState(false);
  
  const rowRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldFetch(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" } 
    );

    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!shouldFetch) return;

    let isMounted = true;
    const delay = index * 300; 

    const loadTimer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/jobs?query=${encodeURIComponent(query)}&limit=7`, {
          cache: 'no-store' 
        });
        
        if (!res.ok) throw new Error("API Issue");
        const data = await res.json();

        if (isMounted) {
          const formattedJobs = (data.jobs || []).slice(0, 7).map(job => ({
            id: job.id,
            title: job.title || "Software Engineer",
            company: job.company?.display_name || "Tech Corp",
            location: job.location?.display_name || "Remote",
            salary: job.salary_min ? `₹${Math.round(job.salary_min).toLocaleString()} /mo` : "Not Disclosed",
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
    <div ref={containerRef} className="mb-8 sm:mb-10 w-full max-w-full"> 
      
      <div className="flex items-end justify-between gap-3 mb-4 px-1 sm:px-0">
        <div className="flex-1">
          <h2 className="text-lg sm:text-2xl md:text-3xl font-black text-slate-900 leading-tight">
            {title}
          </h2>
          <p className="text-[11px] sm:text-sm text-slate-500 font-medium mt-1">
            Top live opportunities
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden md:flex items-center gap-1.5">
            <button onClick={() => handleScroll(-350)} className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold flex items-center justify-center transition">&#8592;</button>
            <button onClick={() => handleScroll(350)} className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold flex items-center justify-center transition">&#8594;</button>
          </div>
          <Link href={`/?stack=${encodeURIComponent(title)}`} className="text-[11px] sm:text-sm px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl font-bold text-blue-600 bg-blue-50 hover:bg-blue-100 transition whitespace-nowrap">
            View All &rarr;
          </Link>
        </div>
      </div>

      {/* ⚡ THE HYDRATION FIX: Tailwind classes used instead of <style jsx> ⚡ */}
      <div
        ref={rowRef}
        className="flex gap-4 sm:gap-6 overflow-x-auto overflow-y-hidden pb-6 pt-2 px-1 sm:px-2 w-full [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{
          WebkitOverflowScrolling: "touch", /* iOS Mobile Momentum */
        }}
      >
        {loading ? (
          [1, 2, 3, 4].map((n) => (
            <div key={n} className="w-[280px] sm:w-[320px] md:w-[340px] h-[180px] sm:h-[200px] bg-slate-100 animate-pulse rounded-2xl sm:rounded-3xl shrink-0" />
          ))
        ) : jobs.length === 0 ? (
          <div className="w-full shrink-0 py-8 sm:py-10 text-center bg-slate-50 rounded-2xl sm:rounded-3xl border border-dashed border-slate-200">
            <p className="text-xs sm:text-sm font-semibold text-slate-400">
              No active opportunities found.
            </p>
          </div>
        ) : (
          jobs.map((job) => (
            <div 
              key={job.id} 
              className="w-[280px] sm:w-[320px] md:w-[340px] shrink-0"
            >
              <JobCard job={job} />
            </div>
          ))
        )}
      </div>

    </div>
  );
});