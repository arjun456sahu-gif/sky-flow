// "use client";

// import { useState } from "react";
// import Link from "next/link";

// export default function Navbar() {
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
//   const [isProfileOpen, setIsProfileOpen] = useState(false);

//   return (
//     <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between h-16 items-center">
          
//           {/* 1. Logo Section */}
//           <div className="flex-shrink-0 flex items-center">
//             <Link href="/" className="text-2xl font-black tracking-tight text-slate-900">
//               skyflow<span className="text-blue-600 font-extrabold">_ui</span>
//             </Link>
//           </div>

//           {/* 2. Desktop Navigation Links */}
          
           
        
//           {/* 3. Right Side Call-to-Actions (Desktop) */}
//           <div className="hidden md:flex items-center space-x-4">
            
           
//             {/* Simple Avatar Dropdown Demo */}
//             <div className="relative">
              

//               {/* Profile Dropdown Menu */}
              
//             </div>
//           </div>

//           {/* 4. Mobile Menu Button (Hamburger) */}
//           <div className="flex md:hidden items-center">
//             <button
//               type="button"
//               onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
//               className="text-slate-600 hover:text-slate-900 focus:outline-none p-2"
//               aria-label="Toggle Menu"
//             >
//               {isMobileMenuOpen ? (
//                 // Close (X) Icon
//                 <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                 </svg>
//               ) : (
//                 // Hamburger Icon
//                 <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
//                 </svg>
//               )}
//             </button>
//           </div>

//         </div>
//       </div>

      
            
//    </header>
//   );
// }

"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* 1. Logo Section */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="text-2xl font-black tracking-tight text-slate-900">
              skyflow<span className="text-blue-600 font-extrabold">_ui</span>
            </Link>
          </div>

          {/* 2. Desktop Navigation Links */}
          
          {/* 3. Right Side Call-to-Actions (Desktop) */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Simple Avatar Dropdown Demo */}
            <div className="relative">
              {/* Profile Dropdown Menu */}
            </div>
          </div>

          {/* 4. Mobile Menu Button (Hamburger) */}
          <div className="flex md:hidden items-center">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-slate-600 hover:text-slate-900 focus:outline-none p-2"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? (
                // Close (X) Icon
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                // Hamburger Icon
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>

        </div>
      </div>

      {/* 5. Mobile View Menu (Sirf Settings Page ka Link) */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 shadow-lg">
          <Link
            href="/Settings"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex items-center gap-2 py-2 text-sm font-semibold text-slate-700 hover:text-blue-600 transition"
          >
            {/* Sleek Settings Gear Icon */}
            <svg className="h-5 w-5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span>Settings</span>
          </Link>
        </div>
      )}
    </header>
  );
}