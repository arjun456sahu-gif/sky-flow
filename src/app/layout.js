  // import './globals.css';
  // import NavBar from "@/components/NavBar"; // Apne Navbar component ko import karein
  // import Footer from "@/components/Footer"; // Footer component ko import karein  
  // import { Analytics } from "@vercel/analytics/react";

  // export const metadata = {
  //   title: 'Job Aggregator Portal',
  //   description: 'Find the best jobs from across the web',
  // };

  // export default function RootLayout({ children }) {
  //   return (
  //     <html lang="en">
  //       <body className="bg-slate-50 text-slate-900 antialiased">
  //         {/* 1. Navbar ko sabse upar rakhne ke liye yahan add karein */}
  //         <NavBar />
          
  //         {/* 2. Main content (Pages) yahan render honge */}
  //         <main className="min-h-screen">
  //           {children}
  //         </main>
  //         <Footer/>
  //         <Analytics />
  //       </body>

  //     </html>
  //   );
  // }

  import "./globals.css";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import { Analytics } from "@vercel/analytics/react";

export const metadata = {
  title: "Job Aggregator Portal",
  description: "Find the best jobs from across the web",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-white text-slate-900 antialiased min-h-screen flex flex-col" suppressHydrationWarning>
        
        <NavBar />
        
        {/* FIXED: 'bg-white w-full flex flex-col' add kiya taaki khali stretching gap hamesha white rahe */}
        <main className="flex-grow bg-white w-full flex flex-col">
          {children}
        </main>
        
        <Footer />
        <Analytics />
        
      </body>
    </html>
  );
}