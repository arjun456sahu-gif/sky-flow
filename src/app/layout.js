
//   import "./globals.css";
// import NavBar from "@/components/NavBar";
// import Footer from "@/components/Footer";
// import { Analytics } from "@vercel/analytics/react";

// export const metadata = {
//   title: {
//     default: "skyflow_ui | Live Student Internships & Remote Jobs",
//     template: "%s | skyflow_ui"
//   },
//   description: "Find the best live internships and remote tech jobs aggregated in real-time from top global platforms.",
//   keywords: ["student internships", "remote tech jobs", "developer internships India", "skyflow_ui"],
//   authors: [{ name: "skyflow_ui" }],
//   openGraph: {
//     title: "skyflow_ui - Live Student Internships",
//     description: "Discover real-time remote jobs and internships tailored for students and freshers.",
//     url: "https://sky-flow-pied.vercel.app/",
//     siteName: "skyflow_ui",
//     locale: "en_US",
//     type: "website",
//     <meta name="google-site-verification" content="5Lkl1P_d7hcBUz9IwxUjPhUp-7wRWfBk7Xt-Qm2O7C4" />
//   },
// };

// export default function RootLayout({ children }) {
//   return (
//     <html lang="en" suppressHydrationWarning>
//       <body className="bg-white text-slate-900 antialiased min-h-screen flex flex-col" suppressHydrationWarning>
        
//         <NavBar />
        
//         {/* FIXED: 'bg-white w-full flex flex-col' add kiya taaki khali stretching gap hamesha white rahe */}
//         <main className="grow bg-white w-full flex flex-col">
//           {children}
//         </main>
        
//         <Footer />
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
  title: {
    default: "skyflow_ui | Live Student Internships & Remote Jobs",
    template: "%s | skyflow_ui"
  },
  description: "Find the best live internships and remote tech jobs aggregated in real-time from top global platforms.",
  keywords: ["student internships", "remote tech jobs", "developer internships India", "skyflow_ui"],
  authors: [{ name: "skyflow_ui" }],
  
  // FIXED: Google verification ko 'verification' object ke andar rakha hai
  verification: {
    google: "5Lkl1P_d7hcBUz9IwxUjPhUp-7wRWfBk7Xt-Qm2O7C4",
  },

  openGraph: {
    title: "skyflow_ui - Live Student Internships",
    description: "Discover real-time remote jobs and internships tailored for students and freshers.",
    url: "https://sky-flow-pied.vercel.app/",
    siteName: "skyflow_ui",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-white text-slate-900 antialiased min-h-screen flex flex-col" suppressHydrationWarning>
        
        <NavBar />
        
        <main className="grow bg-white w-full flex flex-col">
          {children}
        </main>
        
        <Footer />
        <Analytics />
        
      </body>
    </html>
  );
}