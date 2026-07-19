// *****************************Static job card component*****************************//



// import Link from "next/link";

// export default function JobCard({ job }) {
//   // Safe fallbacks agar API se koi data missing ho
//   const {
//     title = "Software Engineer",
//     company = "Tech Company",
//     location = "Remote",
//     salary = "Not Disclosed",
//     type = "Full-Time",
//     postedDate = "Recently",
//     tags = ["Next.js", "Tailwind", "React"],
//     applyUrl = "#",
//     source = "LinkedIn", // Aggregator source name
//   } = job || {};

//   return (
//     <div className="bg-white rounded-2xl p-5 sm:p-6 border border-sky-100 shadow-xs hover:shadow-xl hover:border-sky-300 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1">
      
//       {/* Top Section: Company Logo/Initials & Job Type Badge */}
//       <div>
//         <div className="flex items-center justify-between gap-3 mb-4">
//           <div className="flex items-center gap-3">
//             {/* Company Avatar / Logo Placeholder */}
//             <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center text-white font-black text-lg shadow-sm shrink-0">
//               {company.charAt(0).toUpperCase()}
//             </div>
//             <div>
//               <h4 className="text-sm font-bold text-slate-700 line-clamp-1">{company}</h4>
//               <span className="text-xs font-medium text-slate-400 flex items-center gap-1">
//                 Via {source} • {postedDate}
//               </span>
//             </div>
//           </div>

//           {/* Job Type Badge (Skyblue Theme) */}
//           <span className="px-3 py-1 rounded-full text-xs font-bold bg-sky-50 text-sky-700 border border-sky-100 shrink-0">
//             {type}
//           </span>
//         </div>

//         {/* Middle Section: Job Title & Location */}
//         <Link href={`/jobs/${job?.id || '1'}`} className="block group-hover:text-sky-600 transition-colors">
//           <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 line-clamp-2 leading-snug">
//             {title}
//           </h3>
//         </Link>

//         {/* Location & Salary Info */}
//         <div className="mt-3 flex flex-wrap items-center gap-y-2 gap-x-4 text-sm text-slate-600 font-medium">
//           {/* Location Icon + Text */}
//           <div className="flex items-center gap-1.5 text-slate-500">
//             <svg className="w-4 h-4 text-sky-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
//             </svg>
//             <span className="truncate max-w-[150px] sm:max-w-[200px]">{location}</span>
//           </div>

//           {/* Salary Highlight */}
//           <div className="flex items-center gap-1 font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-md text-xs sm:text-sm border border-emerald-100">
//             <span>💰</span>
//             <span>{salary}</span>
//           </div>
//         </div>

//         {/* Tags / Skills Section */}
//         <div className="mt-4 flex flex-wrap gap-1.5 pt-4 border-t border-slate-100">
//           {tags.slice(0, 3).map((tag, index) => (
//             <span 
//               key={index} 
//               className="px-2.5 py-1 rounded-lg bg-slate-50 text-slate-600 text-xs font-semibold border border-slate-200/60"
//             >
//               {tag}
//             </span>
//           ))}
//           {tags.length > 3 && (
//             <span className="px-2 py-1 rounded-lg bg-slate-50 text-slate-400 text-xs font-bold">
//               +{tags.length - 3}
//             </span>
//           )}
//         </div>
//       </div>

//       {/* Bottom Section: Action Buttons */}
//       <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
//         {/* Bookmark/Save Button */}
//         <button 
//           type="button" 
//           aria-label="Save Job"
//           className="p-2.5 rounded-xl border border-slate-200 text-slate-400 hover:text-red-500 hover:border-red-100 hover:bg-red-50 transition shrink-0"
//         >
//           <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 3h16a1 1 0 011 1v16a1 1 0 01-1.447.894L12 18l-7.553 2.894A1 1 0 013 20V4a1 1 0 011-1z" />
//           </svg>
//         </button>

//         {/* Aggregator External Apply Button */}
//         <a
//           href={applyUrl}
//           target="_blank"
//           rel="noopener noreferrer"
//           className="flex-1 text-center py-2.5 px-4 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-600 hover:to-indigo-700 shadow-sm hover:shadow-md hover:shadow-sky-500/20 transition-all duration-200 flex items-center justify-center gap-1.5"
//         >
//           <span>Apply Now</span>
//           <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
//           </svg>
//         </a>
//       </div>

//     </div>
//   );
// }

// *****************************dynamic job card component*****************************//

import Link from "next/link";

export default function JobCard({ job }) {
  // Safe fallbacks agar API se koi data missing ho
  const {
    title = "Software Engineer",
    company = "Tech Company",
    location = "Remote",
    salary = "Not Disclosed",
    type = "Full-Time",
    postedDate = "Recently",
    tags = ["Next.js", "Tailwind", "React"],
    applyUrl = "#",
    source = "LinkedIn", // Aggregator source name
  } = job || {};

  return (
    <div className="bg-white rounded-2xl p-5 sm:p-6 border border-sky-100 shadow-xs hover:shadow-xl hover:border-sky-300 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1">
      
      {/* Top Section: Company Logo/Initials & Job Type Badge */}
      <div>
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            {/* Company Avatar / Logo Placeholder */}
            <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center text-white font-black text-lg shadow-sm shrink-0">
              {company.charAt(0).toUpperCase()}
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-700 line-clamp-1">{company}</h4>
              <span className="text-xs font-medium text-slate-400 flex items-center gap-1">
                Via {source} • {postedDate}
              </span>
            </div>
          </div>

          {/* Job Type Badge (Skyblue Theme) */}
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-sky-50 text-sky-700 border border-sky-100 shrink-0">
            {type}
          </span>
        </div>

        {/* Middle Section: Job Title & Location */}
        <Link href={`/jobs/${job?.id || '1'}`} className="block group-hover:text-sky-600 transition-colors">
          <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 line-clamp-2 leading-snug">
            {title}
          </h3>
        </Link>

        {/* Location & Salary Info */}
        <div className="mt-3 flex flex-wrap items-center gap-y-2 gap-x-4 text-sm text-slate-600 font-medium">
          {/* Location Icon + Text */}
          <div className="flex items-center gap-1.5 text-slate-500">
            <svg className="w-4 h-4 text-sky-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="truncate max-w-[150px] sm:max-w-[200px]">{location}</span>
          </div>

          {/* Salary Highlight */}
          <div className="flex items-center gap-1 font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-md text-xs sm:text-sm border border-emerald-100">
            <span>💰</span>
            <span>{salary}</span>
          </div>
        </div>

        {/* Tags / Skills Section */}
        <div className="mt-4 flex flex-wrap gap-1.5 pt-4 border-t border-slate-100">
          {tags.slice(0, 3).map((tag, index) => (
            <span 
              key={index} 
              className="px-2.5 py-1 rounded-lg bg-slate-50 text-slate-600 text-xs font-semibold border border-slate-200/60"
            >
              {tag}
            </span>
          ))}
          {tags.length > 3 && (
            <span className="px-2 py-1 rounded-lg bg-slate-50 text-slate-400 text-xs font-bold">
              +{tags.length - 3}
            </span>
          )}
        </div>
      </div>

      {/* Bottom Section: Action Buttons */}
      <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
        {/* Bookmark/Save Button */}
        <button 
          type="button" 
          aria-label="Save Job"
          className="p-2.5 rounded-xl border border-slate-200 text-slate-400 hover:text-red-500 hover:border-red-100 hover:bg-red-50 transition shrink-0"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 3h16a1 1 0 011 1v16a1 1 0 01-1.447.894L12 18l-7.553 2.894A1 1 0 013 20V4a1 1 0 011-1z" />
          </svg>
        </button>

        {/* Aggregator External Apply Button */}
        <a
          href={applyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 text-center py-2.5 px-4 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-600 hover:to-indigo-700 shadow-sm hover:shadow-md hover:shadow-sky-500/20 transition-all duration-200 flex items-center justify-center gap-1.5"
        >
          <span>Apply Now</span>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </a>
      </div>

    </div>
  );
}