import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import DestinationCard from "@/components/DestinationCard";
import FeatureCard from "@/components/FeatureCard";
import StatsCard from "@/components/StatsCard";
import CinematicSection from "@/components/CinematicSection";
import GallerySection from "@/components/GallerySection";
import TestimonialSection from "@/components/TestimonialSection";
import Footer from "@/components/Footer";

const destinations = [
  {
    title: "Braga",
    category: "City",
    image: "/braga.jpg",
  },
  {
    title: "Lembang",
    category: "Nature",
    image: "/lembang.jpg",
  },
  {
    title: "Kawah Putih",
    category: "Adventure",
    image: "/kawah-putih.jpg",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#101820] text-white overflow-hidden">
      {/* HERO */}
      <section className="relative min-h-screen overflow-hidden px-8 py-6">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('/bandung.jpg')] bg-cover bg-center opacity-50 scale-105" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#101820] via-[#101820]/70 to-transparent" />
          <div className="absolute inset-0 bg-black/20" />
        </div>

        <div className="absolute left-[-120px] top-40 h-[350px] w-[350px] rounded-full bg-[#E86A33]/30 blur-[120px]" />

        <div className="relative z-10">
          <Navbar />
          <Hero />
        </div>

        <div className="absolute bottom-10 right-8 z-10 hidden gap-4 lg:flex">
          <div className="w-[180px] rounded-3xl bg-white/10 p-4 backdrop-blur-xl border border-white/10">
            <p className="text-sm text-white/60">Popular</p>
            <h3 className="mt-2 text-xl font-bold">Braga</h3>
          </div>

          <div className="w-[180px] rounded-3xl bg-white/10 p-4 backdrop-blur-xl border border-white/10">
            <p className="text-sm text-white/60">Nature</p>
            <h3 className="mt-2 text-xl font-bold">Lembang</h3>
          </div>
        </div>
      </section>

      {/* CINEMATIC */}
      <CinematicSection />

      {/* GALLERY */}
      <GallerySection />

      {/* DESTINATIONS */}
      <section className="relative bg-[#101820] px-8 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-[#E86A33]">
                Discover
              </p>

              <h2 className="mt-3 text-4xl font-bold md:text-5xl">
                Popular Destinations
              </h2>
            </div>

            <p className="max-w-md text-white/60">
              Discover Bandung’s iconic places, hidden gems, and unforgettable
              experiences.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {destinations.map((destination) => (
              <DestinationCard
                key={destination.title}
                title={destination.title}
                category={destination.category}
                image={destination.image}
              />
            ))}
          </div>
        </div>
      </section>

      {/* WHY BANDUNG */}
      <section className="relative bg-[#151f2e] px-8 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 max-w-2xl">
            <p className="text-sm uppercase tracking-[0.3em] text-[#E86A33]">
              Experience
            </p>

            <h2 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">
              Why Travelers Love Bandung
            </h2>

            <p className="mt-6 text-white/60">
              Bandung combines modern lifestyle, nature, culinary, and culture
              into one unforgettable destination.
            </p>
          </div>

          <div className="mb-16 grid gap-6 md:grid-cols-3">
            <StatsCard number="120+" label="Tourist Destinations" />
            <StatsCard number="50+" label="Travel Spots" />
            <StatsCard number="4.9" label="Average Rating" />
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <FeatureCard
              title="Cool Atmosphere"
              description="Enjoy Bandung’s refreshing mountain air and peaceful environment."
            />

            <FeatureCard
              title="Creative City"
              description="Explore aesthetic cafes, fashion streets, and artistic communities."
            />

            <FeatureCard
              title="Beautiful Nature"
              description="Mountains, forests, and lakes make Bandung perfect for adventure."
            />
          </div>
        </div>
      </section>

      <TestimonialSection />

      <Footer />
      
    </main>
  );
}