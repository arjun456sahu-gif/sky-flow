

// // src/components/JobCard.jsx
// import React from "react";
// // ⚡ IMPORT HATA DIYA: Link ki zaroorat nahi hai ab

// // React.memo() lagaya hai taaki lag khatam ho jaye
// export default React.memo(function JobCard({ job }) {
//   // Safe fallbacks agar API se koi data missing ho
//   const {
//     title = "Senior UX Designer",
//     company = "OneTrust",
//     location = "Bangalore, Karnataka",
//     salary = "Stipend Disclosed on Site",
//     postedDate = "Today",
//     applyUrl = "#",
//   } = job || {};

//   return (
//     <div className="bg-white rounded-[24px] sm:rounded-[28px] p-6 border border-slate-200/80 shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)] hover:border-slate-300 transition-all duration-200 flex flex-col justify-between h-full group">
      
//       {/* 1. Top Row: Sky Blue Company Pill + Mint Green Date Pill */}
//       <div>
//         <div className="flex items-center justify-between gap-2 mb-5">
//           {/* Company Name Badge */}
//           <span className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#EFF8FF] text-[#0070F3] border border-[#D8EEFF] truncate max-w-[180px]">
//             {company}
//           </span>

//           {/* Date Badge (Exact Mint Green Style) */}
//           <span 
//             suppressHydrationWarning={true}
//             className="px-3 py-1.5 rounded-full text-xs font-bold bg-[#EAF8F1] text-[#0F8648] shrink-0"
//           >
//             {postedDate}
//           </span>
//         </div>

//         {/* 2. Middle Row: Bold Title & Location Pin */}
//         <div className="mb-6">
          
//           {/* ⚡ THE FIX: Yahan <Link> hata kar normal <a> tag lagaya hai jo seedha applyUrl par bhejega */}
//           <a 
//             href={applyUrl} 
//             target="_blank" 
//             rel="noopener noreferrer" 
//             className="block group-hover:text-blue-600 transition-colors"
//           >
//             <h3 className="text-lg sm:text-xl font-black text-slate-950 line-clamp-2 leading-snug mb-2 tracking-tight">
//               {title}
//             </h3>
//           </a>

//           {/* Clean Location Text with Simple Pin */}
//           <p className="text-xs sm:text-sm text-slate-500 font-medium flex items-center gap-1.5 mt-2">
//             <svg className="w-4 h-4 text-slate-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
//             </svg>
//             <span className="truncate">{location}</span>
//           </p>
//         </div>
//       </div>

//       {/* 3. Footer: Thin Divider + Dark Navy/Black Apply Button */}
//       <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3 mt-auto">
//         <span className="text-xs sm:text-sm font-bold text-slate-800 truncate">
//           {salary}
//         </span>

//         <a
//           href={applyUrl}
//           target="_blank"
//           rel="noopener noreferrer"
//           className="px-5 py-2 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#0A1128] hover:bg-slate-800 active:scale-95 transition-all shadow-sm shrink-0 flex items-center gap-1.5"
//         >
//           <span>Apply</span>
//           <span className="text-base leading-none">&rarr;</span>
//         </a>
//       </div>

//     </div>
//   );
// });


// src/components/JobCard.jsx
import React from "react";

// 🕒 FINAL PRO DATE FIX (Guaranteed no 1-day jump)
const formatDate = (dateString) => {
  if (!dateString) return "Today";
  
  const str = String(dateString).toLowerCase();
  if (str === "today" || str === "just now") return "Today";
  
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString; 

    const now = new Date();
    const diffInMs = now.getTime() - date.getTime();
    
    // Agar future ki date hai
    if (diffInMs <= 0) return "Today"; 
    
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
    
    if (diffInDays === 0) return "Today";
    if (diffInDays === 1) return "Yesterday";
    if (diffInDays < 30) return `${diffInDays}d ago`;

    // 🚨 ASLI FIX YAHAN HAI: 
    // "UTC" lagane se India ka +5:30 ghante nahi judega aur date 1 din aage nahi bhagegi.
    return date.toLocaleDateString("en-IN", {
      timeZone: "UTC", 
      day: "2-digit",
      month: "short",
    });
  } catch (error) {
    return dateString;
  }
};

export default React.memo(function JobCard({ job }) {
  // Safe fallbacks agar API se koi data missing ho
  const {
    title = "Senior UX Designer",
    company = "OneTrust",
    location = "Bangalore, Karnataka",
    salary = "Stipend Disclosed on Site",
    postedDate = "Today",
    applyUrl = "#",
  } = job || {};

  return (
    <div className="bg-white rounded-[24px] sm:rounded-[28px] p-6 border border-slate-200/80 shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)] hover:border-slate-300 transition-all duration-200 flex flex-col justify-between h-full group">
      
      {/* 1. Top Row */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-5">
          {/* Company Name Badge */}
          <span className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#EFF8FF] text-[#0070F3] border border-[#D8EEFF] truncate max-w-[180px]">
            {company}
          </span>

          {/* Date Badge */}
          <span 
            suppressHydrationWarning={true}
            className="px-3 py-1.5 rounded-full text-xs font-bold bg-[#EAF8F1] text-[#0F8648] shrink-0"
          >
            {formatDate(postedDate)}
          </span>
        </div>

        {/* 2. Middle Row */}
        <div className="mb-6">
          <a 
            href={applyUrl} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="block group-hover:text-blue-600 transition-colors"
          >
            <h3 className="text-lg sm:text-xl font-black text-slate-950 line-clamp-2 leading-snug mb-2 tracking-tight">
              {title}
            </h3>
          </a>

          <p className="text-xs sm:text-sm text-slate-500 font-medium flex items-center gap-1.5 mt-2">
            <svg className="w-4 h-4 text-slate-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="truncate">{location}</span>
          </p>
        </div>
      </div>

      {/* 3. Footer */}
      <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3 mt-auto">
        <span className="text-xs sm:text-sm font-bold text-slate-800 truncate">
          {salary}
        </span>

        <a
          href={applyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-5 py-2 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#0A1128] hover:bg-slate-800 active:scale-95 transition-all shadow-sm shrink-0 flex items-center gap-1.5"
        >
          <span>Apply</span>
          <span className="text-base leading-none">&rarr;</span>
        </a>
      </div>

    </div>
  );
});