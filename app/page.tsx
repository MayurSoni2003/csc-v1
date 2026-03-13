import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServiceCards from "@/components/ServiceCards";
import Specializations from "@/components/Specializations";
import RecentApplications from "@/components/RecentApplications";
import CTABanner from "@/components/CTABanner";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <HeroSection />
        <ServiceCards />

        {/* Tech Stack + Engineering For Impact — side by side on desktop */}
        <section className="relative bg-gradient-to-b from-dark-surface via-dark-bg to-dark-bg py-8 pb-0 overflow-hidden">
          {/* Subtle accent glow */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(216,154,74,0.06),transparent_60%)] pointer-events-none" />
          <div className="mx-auto max-w-7xl px-6 relative z-10">
            <div className="grid gap-16 lg:grid-cols-2 lg:items-center mb-10">
              <Specializations />
              <RecentApplications />
            </div>
          </div>
        </section>

        <CTABanner />
      </main>

      <Footer />
    </>
  );
}
