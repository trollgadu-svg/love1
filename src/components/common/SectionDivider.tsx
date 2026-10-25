import { Heart } from "lucide-react";

export default function SectionDivider({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`flex justify-center ${compact ? "py-2 sm:py-3" : "py-10"}`}>

      <div className="flex items-center gap-4">

        <div className="w-14 h-px bg-pink-200" />

        <Heart className="w-4 h-4 text-pink-400 fill-pink-400" />

        <div className="w-14 h-px bg-pink-200" />

      </div>

    </div>
  );
}