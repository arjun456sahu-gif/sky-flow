// // import HeroSection from "@/components/HeroSection";
// import JobCard from "@/components/JobCard";
// import Header from "@/components/Header";
// // Ye dummy data hai jo API se aane wale JSON jaisa hai
// const apiJobs = [
//   {
//     id: 1,
//     title: "Senior Next.js & Tailwind Developer",
//     company: "Vercel Ecosystem",
//     location: "Remote (Worldwide)",
//     salary: "$120k - $150k",
//     type: "Full-Time",
//     postedDate: "2h ago",
//     source: "Wellfound",
//     tags: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
//     applyUrl: "https://wellfound.com"
//   },
//   {
//     id: 2,
//     title: "Frontend Engineer (UI/UX Focus)",
//     company: "Stripe",
//     location: "San Francisco, CA / Remote",
//     salary: "$140k - $170k",
//     type: "Full-Time",
//     postedDate: "5h ago",
//     source: "LinkedIn",
//     tags: ["React", "UI/UX", "CSS", "Figma"],
//     applyUrl: "https://linkedin.com"
//   },
//   {
//     id: 3,
//     title: "React Native Mobile Developer",
//     company: "Airbnb",
//     location: "Remote",
//     salary: "$110k - $135k",
//     type: "Contract",
//     postedDate: "1d ago",
//     source: "WeWorkRemotely",
//     tags: ["React Native", "Mobile", "iOS", "Android"],
//     applyUrl: "https://weworkremotely.com"
//   }
// ];

// // Aapka Main Homepage
// export default function HomePage() {
//   return (
//     <>
//       {/* 1. Upar Hero Section dikhega */}
//       <Header/>

//       {/* 2. Hero Section ke just niche ye Jobs Grid dikhega */}
//       <section className="py-16 bg-white">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
//           {/* Section Header */}
//           <div className="flex items-center justify-between mb-8">
//             <div>
//               <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
//                 Latest Aggregated <span className="text-sky-600">Jobs</span>
//               </h2>
//               <p className="text-sm sm:text-base text-slate-500 mt-1">
//                 Showing real-time job drops from top tech platforms.
//               </p>
//             </div>
//           </div>

//           {/* Responsive 3-Column Grid */}
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {apiJobs.map((job) => (
//               <JobCard key={job.id} job={job} />
//             ))}
//           </div>

//         </div>
//       </section>
//     </>
//   );
// }


// live website m data nhi aa rha routes s kyuki page.js m fetch /api/jobs/routes ka url sahi fetch nhi ho pa rha  h, isliye backend m data fetch nhi ho rha, isliye frontend m data show nhi ho rha.
// import JobCard from "@/components/JobCard";
// import Header from "@/components/Header";

// // 1. Data Fetching Function
// async function getJobs() {
//   const API_URL = "/api/jobs"; // Yeh Next.js API route hai jo backend se data fetch karega
//   try {
//     const res = await fetch(API_URL, {
//       next: { revalidate: 300 }
//     });

//     if (!res.ok) return [];

//     const json = await res.json();
//     return (json.data || []).map((job, index) => ({
//       // Math.random() hata diya, ab 'slug' ya 'index' use karenge
//       id: job.slug || `job-${index}`, 
//       title: job.title || "Untitled Position",
//       company: job.company_name || "Unknown Company",
//       location: job.location || "Remote",
//       url: job.url || "#"
//     }));
//   } catch (error) {
//     console.error("Fetch Error:", error);
//     return [];
//   }
// }

// // 2. Default Export Component (Yeh bahut zaroori hai)
// export default async function HomePage() {
//   const apiJobs = await getJobs();

//   return (
//     <>
//       <Header />
//       <main className="py-16 bg-white">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <h1 className="text-3xl font-black text-slate-900 mb-8">
//             Latest <span className="text-sky-600">Tech Jobs</span>
//           </h1>

//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {apiJobs.map((job, index) => (
//               <div 
//                 key={job.id} 
//                 className={index >= 20 ? "hidden md:block" : "block"}
//               >
//                 <JobCard job={job} />
//               </div>
//             ))}
//           </div>
//         </div>
//       </main>
//     </>
//   );
// }


import JobCard from "@/components/JobCard";
import Header from "@/components/Header";

// Local aur Vercel Live dono par sahi path banane ke liye helper
function getBaseUrl() {
  if (process.env.VERCEL_URL) {
    // Vercel live deploy par apna domain automatically deta hai
    return `https://${process.env.VERCEL_URL}`;
  }
  return "http://localhost:3000";
}

// Apne hi backend server (/api/jobs) se data fetch karna
async function getJobs() {
  try {
    const baseUrl = getBaseUrl();
    const API_URL = `${baseUrl}/api/jobs`; // Perfectly configured dynamic path

    const res = await fetch(API_URL, {
      next: { revalidate: 300 }
    });

    if (!res.ok) return [];

    const json = await res.json();
    const jobsData = json.jobs || [];
    
    // UI ke hisaab se format karna
    return jobsData.map((job, index) => ({
      id: job.slug || `job-${index}`, 
      title: job.title || "Untitled Position",
      company: job.company_name || "Unknown Company",
      location: job.location || "Remote",
      url: job.url || "#"
    }));
  } catch (error) {
    console.error("Page fetch error:", error);
    return [];
  }
}

export default async function HomePage() {
  const apiJobs = await getJobs();

  return (
    <>
      <Header />
      <main className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-black text-slate-900 mb-8">
            Latest <span className="text-sky-600">Tech Jobs</span>
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {apiJobs.length > 0 ? (
              apiJobs.map((job, index) => (
                <div 
                  key={job.id} 
                  className={index >= 20 ? "hidden md:block" : "block"}
                >
                  <JobCard job={job} />
                </div>
              ))
            ) : (
              <p className="text-slate-500 col-span-3 text-center py-10">
                No jobs found or server loading...
              </p>
            )}
          </div>
        </div>
      </main>
    </>
  );
}