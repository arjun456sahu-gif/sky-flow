// import Link from "next/link";

// // Job Aggregator ke updated links
// const links = [
//   { name: 'Explore All Jobs', href: '/coming-soon' },
//   { name: 'Remote Roles Only', href: '/coming-soon'  },
//   { name: 'Browse Companies', href: '/coming-soon'  },
//   { name: 'Salary Insights', href: '/coming-soon'  },
// ];

// // Aggregator platform stats
// const stats = [
//   { name: 'Active Job Listings', value: '50,000+' },
//   { name: 'Verified Tech Companies', value: '10+' },
//   { name: 'New Roles Added Daily', value: '20+' },
//   { name: 'Remote Friendly Roles', value: '85%' },
// ];

// export default function HeroSection() {
//   return (
//     <div className="relative isolate overflow-hidden bg-white py-16 sm:py-24 lg:py-28 border-b border-sky-100/80">
      
//       {/* 1. Background Image with Colorful Bright Blend */}
//       <img
//         alt="Tech workspace and global collaboration"
//         src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2830&q=80"
//         className="absolute inset-0 -z-10 h-full w-full object-cover object-center opacity-10 mix-blend-multiply"
//       />

//       {/* 2. Colorful Top Right Glowing Accent (Vibrant Sky Blue & Cyan) */}
//       <div
//         aria-hidden="true"
//         className="hidden sm:absolute sm:-top-10 sm:right-1/2 sm:-z-10 sm:mr-10 sm:block sm:transform-gpu sm:blur-3xl"
//       >
//         <div
//           style={{
//             clipPath:
//               'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
//           }}
//           className="aspect-[1097/845] w-[68.5rem] bg-gradient-to-tr from-sky-400 via-indigo-400 to-cyan-300 opacity-40"
//         />
//       </div>

//       {/* 3. Colorful Bottom Glowing Accent */}
//       <div
//         aria-hidden="true"
//         className="absolute -top-52 left-1/2 -z-10 -translate-x-1/2 transform-gpu blur-3xl sm:-top-112 sm:ml-16 sm:translate-x-0"
//       >
//         <div
//           style={{
//             clipPath:
//               'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
//           }}
//           className="aspect-[1097/845] w-[68.5rem] bg-gradient-to-tr from-blue-500 via-sky-400 to-cyan-300 opacity-30"
//         />
//       </div>

//       <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
//         {/* 4. Colorful Heading Section */}
//         <div className="mx-auto max-w-3xl lg:mx-0">
//           <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-sky-50 to-indigo-50 border border-sky-200 text-sky-700 text-xs sm:text-sm font-semibold mb-6 shadow-xs">
//             {/* <span className="w-2 h-2 rounded-full bg-sky-500 animate-pulse"></span> */}
//             {/* Next-Gen Tech Job Aggregator */}
//           </div>

//           <h1 className="text-4xl font-black tracking-tight text-slate-900 sm:text-6xl lg:text-7xl leading-tight">
//             All Top Tech Intership, Accurated on <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 via-indigo-600 to-cyan-500">skyflow_ui</span>
//           </h1>
          
//           <p className="mt-6 text-lg font-normal leading-relaxed text-slate-600 sm:text-xl/8">
//             Stop switching between dozens of job boards. We track and aggregate verified open roles from LinkedIn, Wellfound, and top company career pages into one unified dashboard.
//           </p>
//         </div>

//         <div className="mx-auto mt-10 max-w-2xl lg:mx-0 lg:max-w-none">
          
//           {/* 5. Colorful & Interactive Links */}
//           <div className="grid grid-cols-1 gap-x-6 gap-y-3 text-base font-bold text-slate-700 sm:grid-cols-2 md:flex lg:gap-x-8">
//             {links.map((link) => (
//               <Link 
//                 key={link.name} 
//                 href={link.href}
//                 className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-sky-50/50 hover:bg-gradient-to-r hover:from-sky-500 hover:to-indigo-600 hover:text-white transition-all duration-300 group shadow-2xs hover:shadow-md border border-sky-100"
//               >
//                 {link.name} 
//                 <span aria-hidden="true" className="group-hover:translate-x-1 transition-transform duration-200 text-sky-500 group-hover:text-white font-black">&rarr;</span>
//               </Link>
//             ))}
//           </div>

//           {/* 6. Colorful & Responsive Stats Grid */}
//           <dl className="mt-14 grid grid-cols-1 gap-5 sm:mt-18 sm:grid-cols-2 lg:grid-cols-4 border-t border-sky-100 pt-10">
//             {stats.map((stat, index) => {
//               // Har stat card ke liye alag vibrant color gradient
//               const colorClasses = [
//                 "from-sky-500 to-blue-600 border-sky-200",
//                 "from-indigo-500 to-purple-600 border-indigo-200",
//                 "from-cyan-500 to-teal-600 border-cyan-200",
//                 "from-blue-600 to-indigo-700 border-blue-200",
//               ][index % 4];

//               return (
//                 <div 
//                   key={stat.name} 
//                   className="flex flex-col-reverse gap-1 bg-gradient-to-b from-white to-sky-50/40 p-5 rounded-2xl border shadow-xs hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
//                 >
//                   <dt className="text-sm font-semibold text-slate-600">{stat.name}</dt>
//                   <dd className={`text-3xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r ${colorClasses} sm:text-4xl`}>
//                     {stat.value}
//                   </dd>
//                 </div>
//               );
//             })}
//           </dl>

//         </div>
//       </div>
//     </div>
//   );
// }


import Link from "next/link";

// Job Aggregator ke updated links
const links = [
  { name: 'Explore All Jobs', href: '/coming-soon' },
  { name: 'Remote Roles Only', href: '/coming-soon'  },
  { name: 'Browse Companies', href: '/coming-soon'  },
  { name: 'Salary Insights', href: '/coming-soon'  },
];

// Aggregator platform stats
const stats = [
  { name: 'Active Job Listings', value: '50,000+' },
  { name: 'Verified Tech Companies', value: '10+' },
  { name: 'New Roles Added Daily', value: '20+' },
  { name: 'Remote Friendly Roles', value: '85%' },
];

export default function HeroSection() {
  return (
    <div className="relative isolate overflow-hidden bg-white py-16 sm:py-24 lg:py-28 border-b border-sky-100/80">
      
      {/* 1. Background Image with Colorful Bright Blend */}
      <img
        alt="Tech workspace and global collaboration"
        src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2830&q=80"
        className="absolute inset-0 -z-10 h-full w-full object-cover object-center opacity-10 mix-blend-multiply"
      />

      {/* 2. Colorful Top Right Glowing Accent */}
      <div
        aria-hidden="true"
        className="hidden sm:absolute sm:-top-10 sm:right-1/2 sm:-z-10 sm:mr-10 sm:block sm:transform-gpu sm:blur-3xl"
      >
        <div
          style={{
            clipPath:
              'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
          }}
          className="aspect-[1097/845] w-[68.5rem] bg-gradient-to-tr from-sky-400 via-indigo-400 to-cyan-300 opacity-40"
        />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* 4. Colorful Heading Section */}
        <div className="mx-auto max-w-3xl lg:mx-0">
          <h1 className="text-4xl font-black tracking-tight text-slate-900 sm:text-6xl lg:text-7xl leading-tight">
            All Top Tech Intership, Accurated on <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 via-indigo-600 to-cyan-500">skyflow_ui</span>
          </h1>
          
          <p className="mt-6 text-lg font-normal leading-relaxed text-slate-600 sm:text-xl/8">
            Stop switching between dozens of job boards. We track and aggregate verified open roles from LinkedIn, Wellfound, and top company career pages into one unified dashboard.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-2xl lg:mx-0 lg:max-w-none">
          
          {/* 5. Colorful & Interactive Links with prefetch={false} to stop 404 errors */}
          <div className="grid grid-cols-1 gap-x-6 gap-y-3 text-base font-bold text-slate-700 sm:grid-cols-2 md:flex lg:gap-x-8">
            {links.map((link) => (
              <Link 
                key={link.name} 
                href={link.href}
                prefetch={false} 
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-sky-50/50 hover:bg-gradient-to-r hover:from-sky-500 hover:to-indigo-600 hover:text-white transition-all duration-300 group shadow-2xs hover:shadow-md border border-sky-100"
              >
                {link.name} 
                <span aria-hidden="true" className="group-hover:translate-x-1 transition-transform duration-200 text-sky-500 group-hover:text-white font-black">&rarr;</span>
              </Link>
            ))}
          </div>

          {/* 6. Colorful & Responsive Stats Grid */}
          <dl className="mt-14 grid grid-cols-1 gap-5 sm:mt-18 sm:grid-cols-2 lg:grid-cols-4 border-t border-sky-100 pt-10">
            {stats.map((stat, index) => {
              const colorClasses = [
                "from-sky-500 to-blue-600 border-sky-200",
                "from-indigo-500 to-purple-600 border-indigo-200",
                "from-cyan-500 to-teal-600 border-cyan-200",
                "from-blue-600 to-indigo-700 border-blue-200",
              ][index % 4];

              return (
                <div 
                  key={stat.name} 
                  className="flex flex-col-reverse gap-1 bg-gradient-to-b from-white to-sky-50/40 p-5 rounded-2xl border shadow-xs hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                >
                  <dt className="text-sm font-semibold text-slate-600">{stat.name}</dt>
                  <dd className={`text-3xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r ${colorClasses} sm:text-4xl`}>
                    {stat.value}
                  </dd>
                </div>
              );
            })}
          </dl>

        </div>
      </div>
    </div>
  );
}