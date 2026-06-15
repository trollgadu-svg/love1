import { Heart } from "lucide-react";

export default function EmptyState({
  title,
}: {
  title: string;
}) {
  return (
    <div className="text-center py-32">
      <Heart
        size={80}
        className="mx-auto text-pink-400 mb-6"
      />

      <h1 className="text-4xl font-bold text-pink-400 mb-4">
        {title}
      </h1>

      <p className="text-gray-300 text-lg">
        Start creating magical moments ❤️
      </p>
    </div>
  );
}