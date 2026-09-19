"use client";

import React, { useState, useEffect } from "react";
import JobCard from "@/components/JobCard";
import Header from "@/components/Header";

export default function ExplorePage() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchJobs() {
      try {
        const res = await fetch(`/api/internships`);
        const data = await res.json();
        setJobs(data.jobs || []);
      } catch (error) {
        console.error("Error fetching jobs:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchJobs();
  }, []);

  return (
    <div className="min-h-screen bg-[#FAFAFA] selection:bg-zinc-200">
      <Header />
      
      <main className="w-full">
        {/* ⚡ CONTAINER KO THODA NARROW KIYA HAI TAKI ROW ACHI DIKHE (max-w-4xl) */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
          
          {/* Super Clean Header */}
          <div className="mb-10">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 mb-3">
              Latest Internships
            </h1>
            <p className="text-base text-zinc-500 leading-relaxed">
              Discover verified internship opportunities from top startups and companies.
            </p>
          </div>

          {/* ⚡ 1-COLUMN LIST (Ek ke niche ek jobs) */}
          {loading ? (
            <div className="flex flex-col gap-4">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="w-full h-[100px] rounded-2xl bg-zinc-100/80 animate-pulse border border-zinc-200/50" />
              ))}
            </div>
          ) : jobs.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-zinc-300">
              <p className="text-zinc-500 font-medium">No internships found at the moment.</p>
            </div>
          ) : (
            // ⚡ GRID HATA KAR FLEX-COL LAGA DIYA HAI
            <div className="flex flex-col gap-4">
              {jobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          )}

        </div>
      </main>
    </div>
  );
}