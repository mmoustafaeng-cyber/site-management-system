type CardProps = {
  title: string;
  value: string | number;
  color?: string;
};

export default function Card({
  title,
  value,
  color = "bg-blue-600",
}: CardProps) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-gray-500 text-sm">{title}</h3>
          <p className="text-3xl font-bold mt-2">{value}</p>
        </div>

        <div className={`${color} w-12 h-12 rounded-full`} />
      </div>
    </div>
  );
}
