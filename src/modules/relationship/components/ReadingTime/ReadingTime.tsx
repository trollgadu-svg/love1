interface ReadingTimeProps {
  wordCount: number;
}

export function ReadingTime({ wordCount }: ReadingTimeProps) {
  const readingTime = Math.max(1, Math.ceil(wordCount / 200));

  return (
    <span className="text-slate-400 text-sm">
      {readingTime} min read
    </span>
  );
}