import Heroimage from "@/public/background.png"
import AboutSection from "./components/AboutSection";
import ImpactSection from "./components/ImpactSection";
import OurPrograms from "./components/OurPrograms";
import PartnershipSection from "./components/Partnerships";
import GallerySection from "./components/Our-Journey";
import HiringPartnersSection from "./components/HiringPartners";
import TeamSection from "./components/TeamSection";
import ContactSection from "./components/ContactUs";

export default function Home() {
  return (
    <>
      <section
        id="home"
        className="min-h-screen bg-cover bg-center bg-no-repeat text-white"
        style={{
          backgroundImage:
            "linear-gradient(rgba(3, 2, 97, 0.85), rgba(1, 0, 31, 0.5)), url('/bg-network.svg')",
        }}
      >
        <div className="container mx-auto grid min-h-screen max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div className="px-6 py-16 ">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-green">
              Equip talent, shape tomorrow
            </p>
            <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Building Africa&apos;s AI &amp; Tech Talent
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/80">
              We turn passion into profession by training future innovators in customer care and
              software development. Learn the skills, build your future, change the game.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button className="rounded-lg bg-leaf px-6 py-3 font-semibold text-navy transition-colors hover:bg-green">
                Hire Our Graduates
              </button>
              <button className="rounded-lg border border-leaf px-6 py-3 font-semibold text-leaf transition-colors hover:bg-leaf hover:text-navy">
                View Programs
              </button>
            </div>
          </div>
          <div className="relative h-72 w-full overflow-hidden  border border-white/15 shadow-2xl shadow-black/30 sm:h-96 lg:h-[34rem]">
            <img
              src={Heroimage.src}
              alt="Future Labs Africa"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>
      </section>
      <ImpactSection />
      <AboutSection />
      <OurPrograms />
      <PartnershipSection />
      <GallerySection />
      <HiringPartnersSection />
      <TeamSection />
      <ContactSection />
    </>
  );
}
