
import About from "@/components/About";
import Main from "@/components/Main";
import Header from "@/components/Header";

// ⚡ MAGIC LINE: Is page ko har 1800 seconds (30 mins) me Vercel background me auto-refresh/rebuild karega
export const revalidate = 1800;

export default async function HomePage() {
  return (
    <>
    <Header />
    <Main />
      <About />

      
      </>
  );
}