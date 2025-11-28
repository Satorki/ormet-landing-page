import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { AboutUs } from "@/components/AboutUs";

export default function Home() {
  return (
    <main className="min-h-screen bg-ormet-blue">
      <Navbar />
      <Hero />
      <AboutUs />
      {/* Footer placeholder */}
      <footer className="py-8 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Ormet. Wszelkie prawa zastrzeżone.
      </footer>
    </main>
  );
}
