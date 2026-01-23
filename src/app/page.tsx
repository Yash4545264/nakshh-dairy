import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import VideoTour from "@/components/VideoTour";
import Products from "@/components/Products";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <About />
      <VideoTour />
      <Products />
      <Contact />
    </main>
  );
}
