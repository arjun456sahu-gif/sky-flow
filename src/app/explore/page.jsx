


// src/app/page.jsx (or explore/page.jsx)
"use client";

import React from "react";
import JobRow from "@/components/JobRow";
import Header from "@/components/Header";
// import Ats from "@/components/Ats"; // ⚡ FIXED: Removed double semicolon

export default function HomeLayout() {
  const categories = [
    { title: " React & Web Dev Internships", query: "React Web Developer" },
    { title: "Python & AI Internships", query: "Python AI" },
    { title: "Node.js & Backend Internships", query: "Data Science Analytics" },
    { title: "Cloud, DevOps & Full Stack Internships", query: "DevOps Full Stack" },
    { title: "Java & Software Engineering Internships", query: "Java Software Engineer" }
  ];

  return (
    <>
      {/* <Ats /> */}
      <Header/>
      
      <main className="w-full overflow-x-hidden overscroll-x-none block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          
          {/* Header Section */}
          <div className="mb-10">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
              Explore by <span className="text-blue-600">Categories</span>
            </h1>
            <p className="text-sm sm:text-base text-slate-500 mt-2">
              Browse live internships and jobs divided across major technology stacks.
            </p>
          </div>

          {/* ⚡ FIXED: Changed gap-2 to gap-12 so rows don't stick to each other */}
          <div className="relative w-full flex flex-col gap-12">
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
    </>
  );
}