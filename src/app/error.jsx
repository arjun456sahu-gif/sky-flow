// src/app/error.jsx
"use client";

import { useEffect } from "react";

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-slate-900/40 border border-slate-800/80 rounded-3xl p-8 sm:p-10 text-center space-y-6 backdrop-blur-sm shadow-xl">
        <div className="w-16 h-16 mx-auto bg-slate-800/80 border border-slate-700/80 rounded-2xl flex items-center justify-center text-3xl text-amber-400">
          🛠️
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-black text-white tracking-tight">Under Maintenance</h1>
          <p className="text-sm text-slate-400 font-medium">
            Something went wrong or we are updating our servers. Please try again shortly.
          </p>
        </div>
        <button 
          onClick={() => reset()} 
          className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold rounded-xl transition-all border border-slate-700"
        >
          Try Again ⟳
        </button>
      </div>
    </div>
  );
}