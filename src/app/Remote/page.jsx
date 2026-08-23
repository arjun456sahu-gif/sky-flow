// src/app/page.jsx
"use client";

import React, { useEffect, useState } from "react";
import JobCard from "@/components/JobCard";
import Header from "@/components/Header";

export default function HomePage() {
  const [jobs, setJobs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        // ⚡ FIX: Ab hum 'fetchAdzunaJobs' nahi, balki apni us API ko call kar rahe hain jisme Database Priority hai!
        const res = await fetch("/api/jobs?query=Jobs");
        const data = await res.json();
        
        if (data.jobs) {
          setJobs(data.jobs);
        }
      } catch (error) {
        console.error("Failed to fetch jobs:", error);
      } finally {
        setIsLoading(false);
      }
    }

    loadData();
  }, []);

  return (
    <>
      <Header />
      <main className="bg-white min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          
          {isLoading ? (
             <div className="flex justify-center py-24">
               <div className="w-10 h-10 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
             </div>
          ) : !jobs || jobs.length === 0 ? (
            <div className="text-center py-16 bg-slate-50 rounded-3xl border border-dashed border-slate-200">
              <p className="text-slate-500 font-semibold text-sm">
                No internships found. Please check your `.env.local` API keys.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {jobs.map((job) => (
                // ⚡ API se ab seedha map kiya hua data aayega, humein yaha dubara map nahi karna
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          )}
          
        </div>
      </main>
    </>
  );
}