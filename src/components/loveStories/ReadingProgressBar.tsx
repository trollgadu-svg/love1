interface ReadingProgressBarProps {
  progress: number; // 0-100
}

export default function ReadingProgressBar({
  progress,
}: ReadingProgressBarProps) {
  return (
    <div className="fixed top-0 left-0 right-0 h-1 bg-gray-200 z-50">
      <div
        className="h-full bg-gradient-to-r from-pink-500 via-rose-500 to-red-500 transition-all duration-300"
        style={{ width: `${Math.min(progress, 100)}%` }}
      />
    </div>
  );
}
