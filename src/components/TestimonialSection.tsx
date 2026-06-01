export default function TestimonialSection() {
  const testimonials = [
    {
      name: "Sarah Johnson",
      text: "Bandung offers one of the best travel experiences in Indonesia.",
    },
    {
      name: "Michael Tan",
      text: "Beautiful nature, amazing food, and unforgettable memories.",
    },
    {
      name: "Raka Pratama",
      text: "A perfect destination for weekend getaways and adventures.",
    },
  ];

  return (
    <section className="bg-[#101820] px-8 py-24">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm uppercase tracking-[0.3em] text-[#E86A33]">
          Reviews
        </p>

        <h2 className="mt-4 text-5xl font-bold">
          What Travelers Say
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <div
              key={item.name}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
            >
              <div className="mb-4 text-yellow-400">
                ★★★★★
              </div>

              <p className="text-white/70">
                "{item.text}"
              </p>

              <h4 className="mt-6 font-semibold">
                {item.name}
              </h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}