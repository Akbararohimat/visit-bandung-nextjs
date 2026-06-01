type DestinationCardProps = {
  title: string;
  image: string;
  category: string;
};

export default function DestinationCard({
  title,
  image,
  category,
}: DestinationCardProps) {
  return (
    <div className="group relative h-[420px] overflow-hidden rounded-[30px]">
      
      {/* Image */}
      <img
        src={image}
        alt={title}
        className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

      {/* Content */}
      <div className="absolute bottom-0 p-6">
        <p className="text-sm uppercase tracking-[0.3em] text-[#E86A33]">
          {category}
        </p>

        <h3 className="mt-2 text-3xl font-bold">
          {title}
        </h3>
      </div>
    </div>
  );
}