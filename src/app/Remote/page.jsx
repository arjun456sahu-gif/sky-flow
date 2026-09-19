// "use client";

// import React, { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import Header from "@/components/Header";
 

// const aestheticImages = [
//   "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800", 
//   "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800", 
//   "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=800", 
//   "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=800", 
// ];

// export default function HomePage() {
//   const router = useRouter();
//   const [jobs, setJobs] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);

//   useEffect(() => {
//     async function loadData() {
//       try {
//         const res = await fetch("/api/jobs?query=Jobs");
//         const data = await res.json();
        
//         if (data.jobs) {
//           setJobs(data.jobs);
//         }
//       } catch (error) {
//         console.error("Failed to fetch jobs:", error);
//       } finally {
//         setIsLoading(false);
//       }
//     }

//     loadData();
//   }, []);

//   return (
//     <div className="min-h-screen bg-white text-zinc-900 font-sans selection:bg-zinc-200">
//       <Header />
      
     

//       <main className="relative z-10 pb-32">
//         {/* Container thoda choda kar diya taki bade text ko jagah mile */}
//         <div className="max-w-5xl mx-auto px-5 sm:px-8 pt-10">
          
//           <div className="flex items-center justify-between pb-6 mb-4 border-b-2 border-zinc-100">
//             <h2 className="text-lg sm:text-2xl font-bold text-zinc-900 tracking-wide">
//               Roles Board
//             </h2>
//             <span className="text-base font-medium text-zinc-500">
//               {isLoading ? "Loading..." : `${jobs.length} Available`}
//             </span>
//           </div>
          
//           {isLoading ? (
//             <div className="min-h-[40vh]"></div>
//           ) : !jobs || jobs.length === 0 ? (
//             <div className="py-24 text-center">
//               <h3 className="text-2xl font-semibold text-zinc-900">No roles available</h3>
//               <p className="text-zinc-500 mt-3 text-lg">Please check back later.</p>
//             </div>
//           ) : (
            
//             <div className="flex flex-col">
//               {jobs.map((job, index) => {
//                 const isEven = index % 2 === 0;
//                 const imageUrl = aestheticImages[index % aestheticImages.length];
//                 const date = job.postedDate ? new Date(job.postedDate).toLocaleDateString("en-US", { month: "short", day: "numeric" }) : "Recent";

//                 return (
//                   <div 
//                     key={job.id} 
//                     onClick={() => router.push(`/role/${job.id}`)}
//                     // Gap aur padding bada di hai (py-12, gap-8)
//                     className={`group flex ${isEven ? 'flex-row' : 'flex-row-reverse'} items-center justify-between gap-6 sm:gap-20 py-12 border-b border-zinc-100 last:border-b-0 cursor-pointer`}
//                   >
                    
//                     <div className="flex-1 min-w-0">
                      
//                       {/* Bada aur saaf Company Name & Date */}
//                       <div className="text-base sm:text-lg font-medium text-zinc-500 mb-3 sm:mb-4 flex items-center flex-wrap gap-2.5">
//                         <span className="font-bold text-zinc-900">{job.company || job.company_name}</span>
//                         <span className="text-zinc-300">•</span>
//                         <span>{date}</span>
//                       </div>

//                       {/* Job Title: Ab text-2xl aur text-4xl hai (Bahut Bada aur clear) */}
//                       <h3 className="text-2xl sm:text-4xl font-extrabold text-zinc-900 leading-[1.2] group-hover:underline decoration-2 underline-offset-4 decoration-zinc-300 transition-all">
//                         {job.title || job.position}
//                       </h3>

//                       {/* Location & Salary: text-base aur text-lg */}
//                       <div className="mt-5 flex flex-wrap items-center gap-3 sm:gap-4 text-base sm:text-lg text-zinc-600 font-medium">
//                         <span>{job.location}</span>
//                         <span className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></span>
//                         <span>{job.salary || "Competitive"}</span>
//                       </div>

//                     </div>

//                     {/* Image ab aur badi aur saaf hai */}
//                     <div className="shrink-0 w-32 h-32 sm:w-72 sm:h-48 bg-zinc-100 overflow-hidden rounded-xl border border-zinc-200/60 shadow-sm">
//                       <img 
//                         src={imageUrl} 
//                         alt="Workspace" 
//                         className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
//                         loading="lazy"
//                       />
//                     </div>

//                   </div>
//                 );
//               })}
//             </div>
//           )}
          
//         </div>
//       </main>
//     </div>
//   );
// }