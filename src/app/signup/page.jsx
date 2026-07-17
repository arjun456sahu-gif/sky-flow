// "use client";

// import { useState } from "react";
// import Link from "next/link";

// export default function SignUpPage() {
//   const [fullName, setFullName] = useState("");
//   const [email, setEmail] = useState("");
//   const [college, setCollege] = useState("");
//   const [password, setPassword] = useState("");

//   const handleSignUp = (e) => {
//     e.preventDefault();
//     console.log("Registering student:", { fullName, email, college, password });
//     alert("Student Account created successfully! (Plug in your database)");
//   };

//   return (
//     <div className="relative min-h-[90vh] flex items-center justify-center bg-white px-4 sm:px-6 lg:px-8 py-12 overflow-hidden">
      
//       {/* Subtle Developer-Style Background Grid & Glow */}
//       <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] -z-10" />
//       <div className="absolute top-1/2 left-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-400/10 rounded-full blur-3xl pointer-events-none" />

//       {/* Auth Card */}
//       <div className="relative w-full max-w-md bg-gradient-to-b from-white via-white to-sky-50/30 border border-sky-100/80 rounded-3xl p-8 sm:p-10 shadow-xl shadow-sky-900/5 backdrop-blur-sm text-left my-auto">
        
//         {/* Subtle Top Glowing Line */}
//         <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-[2px] bg-gradient-to-r from-transparent via-indigo-500 to-transparent" />

//         {/* Header */}
//         <div className="text-center mb-6">
//           <span className="inline-block px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 font-bold text-[11px] uppercase tracking-wider mb-3">
//             Join The Community
//           </span>
//           <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
//             Create your <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-indigo-600">Student ID</span>
//           </h1>
//           <p className="mt-1.5 text-xs sm:text-sm text-slate-500">
//             Start applying to high-stipend tech roles in 2 minutes.
//           </p>
//         </div>

//         {/* Social Tech Logins */}
//         <div className="grid grid-cols-2 gap-3 mb-6">
//           <button 
//             type="button"
//             className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs transition shadow-2xs"
//           >
//             <svg className="w-4 h-4" viewBox="0 0 24 24">
//               <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
//               <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
//               <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
//               <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
//             </svg>
//             <span>Google</span>
//           </button>

//           <button 
//             type="button"
//             className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs transition shadow-2xs"
//           >
//             <svg className="w-4 h-4 fill-current text-slate-900" viewBox="0 0 24 24">
//               <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
//             </svg>
//             <span>GitHub</span>
//           </button>
//         </div>

//         {/* Divider */}
//         <div className="relative flex items-center justify-center my-5">
//           <div className="border-t border-slate-200/80 w-full" />
//           <span className="bg-white px-3 text-[11px] font-bold text-slate-400 uppercase tracking-widest absolute">
//             Or register with email
//           </span>
//         </div>

//         {/* Sign Up Form */}
//         <form onSubmit={handleSignUp} className="space-y-3.5">
//           <div>
//             <label className="block text-xs font-bold text-slate-700 mb-1">
//               Full Name
//             </label>
//             <input
//               type="text"
//               required
//               value={fullName}
//               onChange={(e) => setFullName(e.target.value)}
//               placeholder="Aditya Sharma"
//               className="w-full px-4 py-2 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 transition font-medium"
//             />
//           </div>

//           <div>
//             <label className="block text-xs font-bold text-slate-700 mb-1">
//               Student Email
//             </label>
//             <input
//               type="email"
//               required
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               placeholder="you@college.edu"
//               className="w-full px-4 py-2 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 transition font-medium"
//             />
//           </div>

//           <div>
//             <label className="block text-xs font-bold text-slate-700 mb-1">
//               College / University Name
//             </label>
//             <input
//               type="text"
//               required
//               value={college}
//               onChange={(e) => setCollege(e.target.value)}
//               placeholder="IIT, NIT, DU, BITS, etc."
//               className="w-full px-4 py-2 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 transition font-medium"
//             />
//           </div>

//           <div>
//             <label className="block text-xs font-bold text-slate-700 mb-1">
//               Create Password
//             </label>
//             <input
//               type="password"
//               required
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               placeholder="8+ characters"
//               className="w-full px-4 py-2 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 transition font-medium"
//             />
//           </div>

//           <button
//             type="submit"
//             className="w-full mt-3 py-3 px-4 rounded-xl font-bold text-sm text-white bg-slate-900 hover:bg-gradient-to-r hover:from-sky-500 hover:to-indigo-600 shadow-md hover:shadow-sky-500/20 transition-all duration-300 active:scale-95"
//           >
//             Create Account &rarr;
//           </button>
//         </form>

//         {/* Footer Link */}
//         <p className="mt-6 text-center text-xs font-semibold text-slate-500">
//           Already have an account?{" "}
//           <Link href="/login" className="text-sky-600 font-bold hover:underline">
//             Log In Here
//           </Link>
//         </p>

//       </div>

//     </div>
//   );
// }

"use client";

import { useState } from "react";
import Link from "next/link";

export default function SignUpPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [college, setCollege] = useState("");
  const [password, setPassword] = useState("");

  const handleSignUp = (e) => {
    e.preventDefault();
    console.log("Registering student:", { fullName, email, college, password });
    alert("Student Account created successfully! (Plug in your database)");
  };

  return (
    <div className="relative min-h-[90vh] flex items-center justify-center bg-white px-4 sm:px-6 lg:px-8 py-12 overflow-hidden">
      
      {/* Subtle Developer-Style Background Grid & Glow */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] -z-10" />
      <div className="absolute top-1/2 left-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-400/10 rounded-full blur-3xl pointer-events-none" />

      {/* Auth Card */}
      <div className="relative w-full max-w-md bg-gradient-to-b from-white via-white to-sky-50/30 border border-sky-100/80 rounded-3xl p-8 sm:p-10 shadow-xl shadow-sky-900/5 backdrop-blur-sm text-left my-auto">
        
        {/* Subtle Top Glowing Line */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-[2px] bg-gradient-to-r from-transparent via-indigo-500 to-transparent" />

        {/* Header */}
        <div className="text-center mb-6">
          <span className="inline-block px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 font-bold text-[11px] uppercase tracking-wider mb-3">
            Join The Community
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Create your <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-indigo-600">Student ID</span>
          </h1>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-500">
            Start applying to high-stipend tech roles in 2 minutes.
          </p>
        </div>

        {/* Social Tech Logins */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <button 
            type="button"
            className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs transition shadow-2xs"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
            </svg>
            <span>Google</span>
          </button>

          <button 
            type="button"
            className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs transition shadow-2xs"
          >
            <svg className="w-4 h-4 fill-current text-slate-900" viewBox="0 0 24 24">
              <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
            <span>GitHub</span>
          </button>
        </div>

        {/* Divider */}
        <div className="relative flex items-center justify-center my-5">
          <div className="border-t border-slate-200/80 w-full" />
          <span className="bg-white px-3 text-[11px] font-bold text-slate-400 uppercase tracking-widest absolute">
            Or register with email
          </span>
        </div>

        {/* Sign Up Form */}
        <form onSubmit={handleSignUp} className="space-y-3.5">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Full Name
            </label>
            {/* FIXED: text-slate-900 aur placeholder:text-slate-400 add kiya */}
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Aditya Sharma"
              className="w-full px-4 py-2 rounded-xl border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 text-sm focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 transition font-medium"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Student Email
            </label>
            {/* FIXED: text-slate-900 aur placeholder:text-slate-400 add kiya */}
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@college.edu"
              className="w-full px-4 py-2 rounded-xl border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 text-sm focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 transition font-medium"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              College / University Name
            </label>
            {/* FIXED: text-slate-900 aur placeholder:text-slate-400 add kiya */}
            <input
              type="text"
              required
              value={college}
              onChange={(e) => setCollege(e.target.value)}
              placeholder="IIT, NIT, DU, BITS, etc."
              className="w-full px-4 py-2 rounded-xl border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 text-sm focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 transition font-medium"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Create Password
            </label>
            {/* FIXED: text-slate-900 aur placeholder:text-slate-400 add kiya */}
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="8+ characters"
              className="w-full px-4 py-2 rounded-xl border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 text-sm focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 transition font-medium"
            />
          </div>

          <button
            type="submit"
            className="w-full mt-3 py-3 px-4 rounded-xl font-bold text-sm text-white bg-slate-900 hover:bg-gradient-to-r hover:from-sky-500 hover:to-indigo-600 shadow-md hover:shadow-sky-500/20 transition-all duration-300 active:scale-95"
          >
            Create Account &rarr;
          </button>
        </form>

        {/* Footer Link */}
        <p className="mt-6 text-center text-xs font-semibold text-slate-500">
          Already have an account?{" "}
          <Link href="/login" className="text-sky-600 font-bold hover:underline">
            Log In Here
          </Link>
        </p>

      </div>

    </div>
  );
}