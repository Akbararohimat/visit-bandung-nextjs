type StatsCardProps = {
  number: string;
  label: string;
};

export default function StatsCard({
  number,
  label,
}: StatsCardProps) {
  return (
    <div className="rounded-[28px] border border-white/10 bg-white/5 p-8 text-center backdrop-blur-xl">
      <h3 className="text-5xl font-black text-[#E86A33]">
        {number}
      </h3>

      <p className="mt-4 text-white/60">
        {label}
      </p>
    </div>
  );
}