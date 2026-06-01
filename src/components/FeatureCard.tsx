type FeatureCardProps = {
  title: string;
  description: string;
};

export default function FeatureCard({
  title,
  description,
}: FeatureCardProps) {
  return (
    <div className="rounded-[28px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:bg-white/10">
      <h3 className="text-2xl font-bold">
        {title}
      </h3>

      <p className="mt-4 leading-relaxed text-white/60">
        {description}
      </p>
    </div>
  );
}