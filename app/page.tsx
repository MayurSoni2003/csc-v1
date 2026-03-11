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
        <section className="bg-dark-bg py-24 pb-0">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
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
