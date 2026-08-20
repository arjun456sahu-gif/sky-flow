import { fetchAdzunaJobs } from "@/lib/adzuna";
import JobCard from "@/components/JobCard";
import Header from "@/components/Header";


// ⚡ MAGIC LINE: Is page ko har 1800 seconds (30 mins) me Vercel background me auto-refresh/rebuild karega
export const revalidate = 1800;

export default async function HomePage() {
  // 1. Query ko "internship" set kiya hai taaki sirf fresh internships fetch hon
  const jobs = await fetchAdzunaJobs({ query: "internship" });

  return (
    <>
    <Header/>
    <main className="bg-white min-h-screen">
     
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* 2. Job / Internship Cards Grid */}
        {!jobs || jobs.length === 0 ? (
          <div className="text-center py-16 bg-slate-50 rounded-3xl border border-dashed border-slate-200">
            <p className="text-slate-500 font-semibold text-sm">
              No internships found. Please check your `.env.local` API keys.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobs.map((job) => {
              
              // ⚡ SMART MAPPING: Naye JobCard k hisaab se exact fields set kiye hain
              const mappedJob = {
                id: job.id,
                title: job.title,
                company: job.company?.display_name || "Verified Company",
                location: job.location?.display_name || "India",
                salary: job.salary_min ? `₹${Math.round(job.salary_min).toLocaleString()} /mo` : "Stipend Disclosed",
                created: job.created, // 👈 'postedDate' ko 'created' kar diya naye JobCard k liye
                url: job.redirect_url, // 👈 'applyUrl' ko 'url' kar diya
                source: "Adzuna"
              };

              return <JobCard key={job.id} job={mappedJob} />;
            })}
          </div>
        )}
      </div>
    </main>
    </>
  );
}