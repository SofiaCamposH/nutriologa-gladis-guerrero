import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutAndAreas from "@/components/AboutAndAreas";
import MethodologyAndIncludes from "@/components/MethodologyAndIncludes";
import Programs from "@/components/Programs";
import Testimonials from "@/components/Testimonials";
import ModalitiesAndFaq from "@/components/ModalitiesAndFaq";

export default function Home() {
  return (
    <main className="min-h-screen bg-cream">
      <Navbar />
      <Hero />
      <AboutAndAreas />
      <MethodologyAndIncludes />
      <Programs />
      <Testimonials />
      <ModalitiesAndFaq />
    </main>
  );
}