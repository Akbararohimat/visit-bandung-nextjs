"use client";

const images = [
  "/gallery1.jpg",
  "/gallery2.jpg",
  "/gallery3.jpg",
  "/gallery4.jpg",
  "/gallery5.jpg",
];

export default function GallerySection() {
  return (
    <section className="overflow-hidden bg-[#101820] py-24">
      <div className="mb-12 px-8">
        <p className="text-sm uppercase tracking-[0.3em] text-[#E86A33]">
          Memories
        </p>

        <h2 className="mt-4 text-5xl font-bold">
          Bandung Gallery
        </h2>
      </div>

      <div className="flex w-max animate-scroll gap-6 px-8">
        {[...images, ...images].map((image, index) => (
          <div
            key={index}
            className="group relative h-[320px] w-[260px] overflow-hidden rounded-[28px]"
          >
            <img
              src={image}
              alt="Gallery"
              className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          </div>
        ))}
      </div>
    </section>
  );
}