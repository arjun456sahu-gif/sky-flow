

// // src/app/login/page.jsx
// "use client";

// import { useState } from "react";
// import { supabase } from "@/lib/supabase";
// import Link from "next/link";

// export default function LoginPage() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState({ type: "", text: "" });

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setMessage({ type: "", text: "" });

//     try {
//       const { error } = await supabase.auth.signInWithPassword({
//         email,
//         password,
//       });

//       if (error) throw error;

//       setMessage({ type: "success", text: "Login successful! Redirecting..." });

//       // ⚡ HARD REDIRECT: Next.js cache ko refresh karne ke liye
//       setTimeout(() => {
//         window.location.href = "/Settings";
//       }, 1500);

//     } catch (error) {
//       setMessage({ type: "error", text: error.message });
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
//       <div className="sm:mx-auto sm:w-full sm:max-w-md">
//         <h2 className="mt-6 text-center text-3xl font-black tracking-tight text-slate-900">
//           Welcome back
//         </h2>
//         <p className="mt-2 text-center text-sm text-slate-500 font-medium">
//           Don't have an account? <Link href="/signup" className="text-sky-600 hover:text-sky-500 hover:underline">Sign up today</Link>
//         </p>
//       </div>

//       <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
//         <div className="bg-white py-8 px-4 shadow-sm border border-slate-200/80 sm:rounded-3xl sm:px-10">
          
//           {message.text && (
//             <div className={`p-4 mb-6 rounded-xl text-sm font-bold flex items-center gap-2 ${message.type === 'error' ? 'bg-red-50 text-red-600' : 'bg-emerald-50 text-emerald-700'}`}>
//               {message.type === 'success' ? '✅' : '⚠️'} {message.text}
//             </div>
//           )}

//           <form className="space-y-6" onSubmit={handleLogin}>
//             <div>
//               <label className="block text-sm font-bold text-slate-700">Email address</label>
//               <div className="mt-2">
//                 <input
//                   type="email"
//                   required
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   className="block w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-900 focus:border-sky-500 focus:ring-sky-500 focus:outline-none font-medium"
//                   placeholder="you@example.com"
//                 />
//               </div>
//             </div>

//             <div>
//               <label className="block text-sm font-bold text-slate-700">Password</label>
//               <div className="mt-2">
//                 <input
//                   type="password"
//                   required
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   className="block w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-900 focus:border-sky-500 focus:ring-sky-500 focus:outline-none font-medium"
//                   placeholder=" "
//                 />
//               </div>
//             </div>

//             <div>
//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="flex w-full justify-center rounded-xl bg-sky-600 px-4 py-3.5 text-sm font-bold text-white shadow-md hover:bg-sky-700 disabled:opacity-70 transition-all active:scale-95"
//               >
//                 {loading ? "Signing in..." : "Sign in"}
//               </button>
//             </div>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// }


// src/app/login/page.jsx
"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });
  
  // 👈 ADDED: State for password visibility
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: "", text: "" });

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      setMessage({ type: "success", text: "Login successful! Redirecting..." });

      // ⚡ HARD REDIRECT
      setTimeout(() => {
        window.location.href = "/Settings";
      }, 1500);

    } catch (error) {
      setMessage({ type: "error", text: error.message });
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="mt-6 text-center text-3xl font-black tracking-tight text-slate-900">
          Welcome back
        </h2>
        <p className="mt-2 text-center text-sm text-slate-500 font-medium">
          Don't have an account? <Link href="/signup" className="text-sky-600 hover:text-sky-500 hover:underline">Sign up today</Link>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-sm border border-slate-200/80 sm:rounded-3xl sm:px-10">
          
          {message.text && (
            <div className={`p-4 mb-6 rounded-xl text-sm font-bold flex items-center gap-2 ${message.type === 'error' ? 'bg-red-50 text-red-600' : 'bg-emerald-50 text-emerald-700'}`}>
              {message.type === 'success' ? '✅' : '⚠️'} {message.text}
            </div>
          )}

          <form className="space-y-6" onSubmit={handleLogin}>
            <div>
              <label className="block text-sm font-bold text-slate-700">Email address</label>
              <div className="mt-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-900 focus:border-sky-500 focus:ring-sky-500 focus:outline-none font-medium"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div>
              {/* 👈 ADDED: Flex container to align Label and Forgot Password link */}
              <div className="flex items-center justify-between">
                <label className="block text-sm font-bold text-slate-700">Password</label>
                <div className="text-sm">
                  <Link href="/forgot-password" className="font-bold text-sky-600 hover:text-sky-500">
                    Forgot password?
                  </Link>
                </div>
              </div>
              
              <div className="mt-2 relative flex items-center">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full rounded-xl border border-slate-200 pl-4 pr-12 py-3 text-slate-900 focus:border-sky-500 focus:ring-sky-500 focus:outline-none font-medium"
                  placeholder="••••••••"
                />
                
                {/* 👈 ADDED: Toggle Button */}
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 text-slate-400 hover:text-sky-600 transition-colors p-1"
                >
                  {showPassword ? (
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            <div>
              <button
                type="submit"
                disabled={loading}
                className="flex w-full justify-center rounded-xl bg-sky-600 px-4 py-3.5 text-sm font-bold text-white shadow-md hover:bg-sky-700 disabled:opacity-70 transition-all active:scale-95"
              >
                {loading ? "Signing in..." : "Sign in"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}