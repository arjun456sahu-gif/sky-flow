// *****************************Statics page *****************************//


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

// *****************************dynamic page *****************************//

// File: src/app/page.js
import JobCard from "@/components/JobCard";
import Header from "@/components/Header";

// 1. Apne Next.js backend (route.js) se data layenge
async function getJobs() {
  try {
    const res = await fetch('http://localhost:3000/api/jobs', { 
      cache: 'no-store' // Hamesha fresh data ke liye
    });
    
    if (!res.ok) {
      return [];
    }

    const data = await res.json();
    return data.jobs || [];
  } catch (error) {
    console.error("Jobs fetch karne me error aayi:", error);
    return []; 
  }
}

// 2. Main HomePage Component
export default async function HomePage() {
  const apiJobs = await getJobs();

  return (
    <>
      {/* 1. Hero Section */}
      <Header/>

      {/* 2. Jobs Grid Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                Latest Aggregated <span className="text-sky-600">Jobs</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-500 mt-1">
                Showing real-time job drops from top tech platforms.
              </p>
            </div>
          </div>

          {/* Responsive 3-Column Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {apiJobs.map((job, index) => (
              /* 🔥 Yahan condition lagi hai: 
                 Shuru ke 20 cards (index 0 se 19) sabhi screens par dikhenge.
                 20 ke baad wale cards mobile par chhip jayenge (hidden) aur laptop par dikhenge (md:block). */
              <div 
                key={job.id} 
                className={index >= 20 ? "hidden md:block" : "block"}
              >
                <JobCard job={job} />
              </div>
            ))}
          </div>

        </div>
      </section>
    </>
  );
}