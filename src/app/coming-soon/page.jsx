import Link from "next/link";

export default function ComingSoonPage() {
  return (
    <div className="relative min-h-[85vh] flex items-center justify-center bg-white px-4 sm:px-6 lg:px-8 py-16 overflow-hidden">
      
      {/* 1. Subtle Developer-Style Background Grid & Glow */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] -z-10" />
      <div className="absolute top-1/2 left-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-sky-400/10 rounded-full blur-3xl pointer-events-none" />

      {/* 2. Premium Vercel-Style Center Card */}
      <div className="relative w-full max-w-md bg-gradient-to-b from-white via-white to-sky-50/40 border border-sky-100/80 rounded-3xl p-8 sm:p-10 text-center shadow-xl shadow-sky-900/5 backdrop-blur-sm">
        
        {/* Subtle Top Glowing Line on Card */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-[2px] bg-gradient-to-r from-transparent via-sky-500 to-transparent" />

        {/* 3. Sleek Custom SVG Icon (No Emojis) */}
        <div className="mx-auto w-14 h-14 rounded-2xl bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-600 mb-6 shadow-2xs">
          <svg className="w-6 h-6 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>

        {/* 4. Minimalist Status Tag */}
        <span className="inline-block px-3 py-1 rounded-full bg-slate-100 text-slate-600 font-semibold text-[11px] uppercase tracking-wider mb-3">
          In Development
        </span>

        {/* 5. Clean, Professional Typography */}
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          Coming <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-indigo-600">Very Soon</span>
        </h1>
        
        <p className="mt-2.5 text-sm text-slate-500 leading-relaxed font-normal">
          We are currently engineering this module to bring you high-quality student internships. Check back shortly.
        </p>

        {/* 6. THE ONLY LINK: Sleek Full-Width Back Button */}
        <div className="mt-8 pt-6 border-t border-slate-100">
          <Link
            href="/"
            className="w-full py-3 px-4 rounded-xl font-bold text-sm text-white bg-slate-900 hover:bg-gradient-to-r hover:from-sky-500 hover:to-indigo-600 shadow-md hover:shadow-sky-500/20 transition-all duration-300 flex items-center justify-center gap-2 group"
          >
            <svg className="w-4 h-4 text-slate-400 group-hover:text-white group-hover:-translate-x-1 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span>Back to Homepage</span>
          </Link>
        </div>

      </div>

    </div>
  );
}