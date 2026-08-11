


import { fetchAdzunaJobs } from "@/lib/adzuna";
import JobCard from "@/components/JobCard"; // 👈 ADDED: Apne smart component ko import kiya

// ⚡ MAGIC LINE: Is page ko har 1800 seconds (30 mins) me Vercel background me auto-refresh/rebuild karega
export const revalidate = 1800;

export default async function HomePage() {
  // 1. Query ko "internship" set kiya hai taaki sirf fresh internships fetch hon
  const jobs = await fetchAdzunaJobs({ query: "internship" });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      
      {/* Header */}
      <div className="mb-8">
        <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 font-bold text-[11px] uppercase tracking-wider mb-3">
          ⚡ Live API Feed • Auto-Refreshes Every 30 Mins
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          Latest <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-indigo-600">JOBS</span>
        </h1>
        <p className="mt-1 text-sm text-slate-500 font-medium">
          Showing the top {jobs?.length || 0} freshest internship opportunities fetched in real-time from API.
        </p>
      </div>

      {/* 2. Job / Internship Cards Grid */}
      {!jobs || jobs.length === 0 ? (
        <div className="text-center py-16 bg-slate-50 rounded-3xl border border-slate-200">
          <p className="text-slate-500 font-semibold text-sm">
            No internships found. Please check your `.env.local` API keys and restart the server (`npm run dev`).
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {jobs.map((job) => {
            
            // ⚡ SMART MAPPING: Adzuna API ke data ko JobCard ke required format me set karna
            const mappedJob = {
              id: job.id,
              title: job.title,
              company: job.company?.display_name || "Verified Company",
              location: job.location?.display_name || "India",
              salary: job.salary_min ? `₹${Math.round(job.salary_min).toLocaleString()} /mo` : "Stipend Disclosed",
              postedDate: job.created,
              applyUrl: job.redirect_url, // JobCard isko handle kar lega smart modal ke sath
            };

            return <JobCard key={job.id} job={mappedJob} />;
          })}
        </div>
      )}

    </div>
  );
}