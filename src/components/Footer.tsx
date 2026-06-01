export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0D141F] px-8 py-12">
      <div className="mx-auto max-w-7xl flex flex-col md:flex-row justify-between gap-8">
        <div>
          <h3 className="text-2xl font-bold">
            Visit Bandung
          </h3>

          <p className="mt-3 text-white/50">
            Explore West Java's Hidden Gems
          </p>
        </div>

        <div>
          <p className="text-white/40">
            Designed & Developed by
          </p>

          <p className="mt-2 font-semibold">
            Akbar Arohimat
          </p>
        </div>
      </div>
    </footer>
  );
}