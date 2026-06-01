export default function CinematicSection() {
  return (
    <section className="relative mt-32 h-[75vh] overflow-hidden rounded-t-[40px]">
      
      {/* Background */}
      <img
        src="/cinematic.jpg"
        alt="Bandung"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Blur Layer */}
      <div className="absolute inset-0 backdrop-blur-[2px]" />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-[#101820]/50" />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#101820] via-transparent to-transparent" />

      {/* Content */}
      <div className="relative z-10 flex h-full items-center px-8">
        <div className="max-w-3xl">
          
          <p className="text-sm uppercase tracking-[0.4em] text-[#E86A33]">
            Explore Nature
          </p>

          <h2 className="mt-6 text-6xl font-black leading-tight md:text-8xl">
            TRAVEL AND
            <br />
            INSPIRE YOUR LIFE
          </h2>

          <p className="mt-8 max-w-xl text-lg text-white/70">
            Experience breathtaking landscapes, cool mountain air,
            and unforgettable journeys around Bandung.
          </p>

          <button className="mt-10 rounded-full bg-[#E86A33] px-8 py-4 font-semibold transition hover:scale-105">
            Start Exploring
          </button>
        </div>
      </div>
    </section>
  );
}