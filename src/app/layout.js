import NextTopLoader from "nextjs-toploader";
import "./globals.css";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import { Analytics } from "@vercel/analytics/react";
import GlobalApiLoader from "@/components/GlobalApiLoader"; // ⚡ 1. Yahan import add kiya hai

export const metadata = {
  title: {
    default: "skyflow_ui | Live Student Internships & Remote Jobs",
    template: "%s | skyflow_ui"
  },
  description: "Find the best live internships and remote tech jobs aggregated in real-time from top global platforms.",
  icons: {
    icon: '/favicon.ico', 
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png', 
  },
  keywords: ["student internships", "remote tech jobs", "developer internships India", "skyflow_ui"],
  authors: [{ name: "skyflow_ui" }],
  
  verification: {
    google: "5Lkl1P_d7hcBUz9IwxUjPhUp-7wRWfBk7Xt-Qm2O7C4",
    other: {
      'impact-site-verification': 'c87488a8-5907-4fd7-9240-f91d56da1dda',
    },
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
        
        {/* NextTopLoader - UI progress bar draw karega */}
        <NextTopLoader
          color="#4F46E5"          // Indigo color
          initialPosition={0.08}
          crawlSpeed={200}
          height={3}               // 3px sleek line
          crawl={true}
          showSpinner={false}      // No annoying circle spinner
          easing="ease"
          speed={200}
          shadow="0 0 10px #4F46E5,0 0 5px #4F46E5"
        />
        
        {/* ⚡ 2. GlobalApiLoader - Jo background API calls ko track karega */}
        <GlobalApiLoader />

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