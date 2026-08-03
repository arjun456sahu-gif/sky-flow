
import { fetchAdzunaJobs } from "@/lib/adzuna";
// import Ats from "@/components/Ats"; for upcomming api

// ⚡ MAGIC LINE: Is page ko har 1800 seconds (30 mins) me Vercel background me auto-refresh/rebuild karega
export const revalidate = 1800;

// 🕒 THE UNIVERSAL DATE FIXER (Server-Side Safe)
const formatServerDate = (dateString) => {
  if (!dateString) return "New";
  
  try {
    let date;
    
    // Agar format me time nahi hai, sirf date hai (e.g., "2026-08-04")
    if (typeof dateString === 'string' && dateString.includes('-') && !dateString.includes('T')) {
       const parts = dateString.split('T')[0].split('-'); 
       date = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2], 0, 0, 0));
    } else {
       date = new Date(dateString);
    }

    if (isNaN(date.getTime())) return "New"; 

    const now = new Date();
    // Vercel server aur API dono ko strictly UTC midnight par compare karenge
    const todayStrict = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
    const jobDateStrict = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));

    const diffInDays = Math.floor((todayStrict - jobDateStrict) / (1000 * 60 * 60 * 24));
    
    // Future date prevention
    if (diffInDays <= 0) return "Today"; 
    
    if (diffInDays === 1) return "Yesterday";
    if (diffInDays < 30) return `${diffInDays}d ago`;

    // Strict Date Formatting in UTC to prevent timezone shifts
    return jobDateStrict.toLocaleDateString("en-IN", {
      timeZone: "UTC", 
      day: "2-digit",
      month: "short",
    });
  } catch (error) {
    return "New";
  }
};

export default async function HomePage() {
  // 1. Query ko "internship" set kiya hai taaki sirf fresh internships fetch hon
  const jobs = await fetchAdzunaJobs({ query: "internship" });

  return (
    <>
      {/* <Ats /> */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Header */}
        <div className="mb-8">
          <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 font-bold text-[11px] uppercase tracking-wider mb-3">
            ⚡ Live API Feed • Auto-Refreshes Every 30 Mins
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Latest <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-indigo-600">Internships</span>
          </h1>
          <p className="mt-1 text-sm text-slate-500 font-medium">
            Showing the top {jobs.length} freshest internship opportunities fetched in real-time from API.
          </p>
        </div>

        {/* 2. Job / Internship Cards Grid */}
        {jobs.length === 0 ? (
          <div className="text-center py-16 bg-slate-50 rounded-3xl border border-slate-200">
            <p className="text-slate-500 font-semibold text-sm">
              No internships found. Please check your `.env.local` API keys and restart the server (`npm run dev`).
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobs.map((job) => (
              <div 
                key={job.id} 
                className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm hover:shadow-md hover:border-sky-300 transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Company & Date */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-sky-50 text-sky-700 border border-sky-100 truncate max-w-[150px]">
                      {job.company?.display_name || "Verified Company"}
                    </span>
                    
                    {/* FIXED: Date Formatter Lagaya Hai Yahan */}
                    <span 
                      suppressHydrationWarning={true}
                      className="text-[11px] text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-md shrink-0"
                    >
                      {formatServerDate(job.created)}
                    </span>
                  </div>

                  {/* Internship Title */}
                  <a 
                    href={job.redirect_url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block group-hover:text-sky-600 transition-colors"
                  >
                    <h2 className="text-lg font-black text-slate-900 tracking-tight line-clamp-2 mb-2">
                      {job.title}
                    </h2>
                  </a>

                  {/* Location */}
                  <p className="text-xs text-slate-500 font-medium flex items-center gap-1 mb-4">
                    <svg className="w-3.5 h-3.5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {job.location?.display_name || "India"}
                  </p>
                </div>

                {/* Stipend & Apply Button */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-4">
                  <span className="text-xs font-bold text-slate-700 truncate max-w-[140px]">
                    {job.salary_min ? `₹${Math.round(job.salary_min).toLocaleString()} /mo` : "Stipend Disclosed"}
                  </span>
                  <a
                    href={job.redirect_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-slate-900 hover:bg-gradient-to-r hover:from-sky-500 hover:to-indigo-600 transition shadow-sm shrink-0"
                  >
                    Apply &rarr;
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </>
  );
}