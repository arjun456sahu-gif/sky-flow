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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
          
          {/* Super Clean Header */}
          <div className="mb-10 max-w-2xl">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 mb-3">
              Latest Internships
            </h1>
            <p className="text-base text-zinc-500 leading-relaxed">
              Discover verified internship opportunities from top startups and companies.
            </p>
          </div>

          {/* Single Grid of 20 Jobs - No Filters, No Rows */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="w-full h-[220px] rounded-2xl bg-zinc-100/80 animate-pulse border border-zinc-200/50" />
              ))}
            </div>
          ) : jobs.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-zinc-300">
              <p className="text-zinc-500 font-medium">No internships found at the moment.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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