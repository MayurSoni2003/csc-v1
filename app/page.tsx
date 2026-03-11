import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServiceCards from "@/components/ServiceCards";
import Specializations from "@/components/Specializations";
import RecentApplications from "@/components/RecentApplications";
import CAEWorkflow from "@/components/CAEWorkflow";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <HeroSection />
        <ServiceCards />

        {/* Specializations + Recent Applications — side by side on desktop */}
        <section className="bg-dark-bg py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid gap-16 lg:grid-cols-2">
              <Specializations />
              <RecentApplications />
            </div>
          </div>
        </section>

        <CAEWorkflow />
      </main>

      <Footer />
    </>
  );
}
