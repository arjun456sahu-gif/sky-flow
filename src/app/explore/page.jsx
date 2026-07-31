
// // src/app/page.jsx (या explore/page.jsx)
// "use client";

// import React from "react";
// import JobRow from "@/components/JobRow";

// export default function HomeLayout() {
//   const categories = [
//     { title: "Trending in React & Web Dev", query: "React Web Developer" },
//     { title: "Fresh Python & AI Opportunities", query: "Python AI" },
//     { title: "Node.js & Backend Roles", query: "Node Backend" },
//     { title: "Data Science & Analytics", query: "Data Science Analytics" },
//     { title: "Cloud, DevOps & Full Stack", query: "DevOps Full Stack" },
//     { title: "Java & Software Engineering", query: "Java Software Engineer" }
//   ];

//   return (
//     // ⚡ FIX: सबसे बाहर एक रैपर (Wrapper) लगा दिया है जो स्क्रीन से बाहर कुछ नहीं जाने देगा
//     <div className="w-full max-w-[100vw] overflow-x-hidden">
      
//       {/* ⚡ तुम्हारा पुराना कंटेनर इसके अंदर सुरक्षित रहेगा */}
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        
//         <div className="mb-8">
//           <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
//             Explore by <span className="text-blue-600">Categories</span>
//           </h1>
//           <p className="text-sm sm:text-base text-slate-500 mt-2">
//             Browse live internships and jobs divided across major technology stacks.
//           </p>
//         </div>

//         <div className="flex flex-col gap-2">
//           {categories.map((category, index) => (
//             <JobRow 
//               key={category.title} 
//               title={category.title} 
//               query={category.query} 
//               index={index} 
//             />
//           ))}
//         </div>

//       </div>
      
//     </div>
//   );
// }


// src/app/page.jsx (या explore/page.jsx)
"use client";

import React from "react";
import JobRow from "@/components/JobRow";

export default function HomeLayout() {
  const categories = [
    { title: "Trending in React & Web Dev", query: "React Web Developer" },
    { title: "Fresh Python & AI Opportunities", query: "Python AI" },
    { title: "Node.js & Backend Roles", query: "Node Backend" },
    { title: "Data Science & Analytics", query: "Data Science Analytics" },
    { title: "Cloud, DevOps & Full Stack", query: "DevOps Full Stack" },
    { title: "Java & Software Engineering", query: "Java Software Engineer" }
  ];

  return (
    // ⚡ मेन रैपर जो पेज को हिलने (बाउंस होने) और बाहर खिसकने से रोकेगा
    <main className="w-full overflow-x-hidden overscroll-x-none block">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
            Explore by <span className="text-blue-600">Categories</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-500 mt-2">
            Browse live internships and jobs divided across major technology stacks.
          </p>
        </div>

        {/* ⚡ relative रैपर ताकि JobRow के कार्ड्स बाहर की तरफ धक्का न मार सकें */}
        <div className="relative w-full flex flex-col gap-2">
          {categories.map((category, index) => (
            <JobRow 
              key={category.title} 
              title={category.title} 
              query={category.query} 
              index={index} 
            />
          ))}
        </div>

      </div>
      
    </main>
  );
}