import React from "react";

interface CategoryHeroProps {
  name: string;
  tagline: string;
  h1?: string;
  description: string;
  icon: string;
  color: string;
  articleCount: number;
  heroImage?: string;
}

const colorMap: Record<string, { bg: string; border: string; text: string; gradient: string; glow: string }> = {
  rose: { bg: "from-rose-500/20", border: "border-rose-500/20", text: "text-rose-400", gradient: "from-rose-400 to-pink-400", glow: "bg-rose-500/10" },
  emerald: { bg: "from-emerald-500/20", border: "border-emerald-500/20", text: "text-emerald-400", gradient: "from-emerald-400 to-teal-400", glow: "bg-emerald-500/10" },
  sky: { bg: "from-sky-500/20", border: "border-sky-500/20", text: "text-sky-400", gradient: "from-sky-400 to-indigo-400", glow: "bg-sky-500/10" },
  purple: { bg: "from-purple-500/20", border: "border-purple-500/20", text: "text-purple-400", gradient: "from-purple-400 to-fuchsia-400", glow: "bg-purple-500/10" },
  gold: { bg: "from-amber-500/20", border: "border-amber-500/20", text: "text-amber-400", gradient: "from-amber-400 to-rose-400", glow: "bg-amber-500/10" },
  amber: { bg: "from-amber-500/20", border: "border-amber-500/20", text: "text-amber-400", gradient: "from-amber-400 to-yellow-400", glow: "bg-amber-500/10" },
};

const ICON_MAP: Record<string, React.ReactNode> = {
  AlertTriangle: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
    </svg>
  ),
  ShieldCheck: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
    </svg>
  ),
  MessagesSquare: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 0 1 .865-.501 48.172 48.172 0 0 0 3.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" />
    </svg>
  ),
  Handshake: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" />
    </svg>
  ),
  Heart: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
    </svg>
  ),
  HeartCrack: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21c-4.418 0-8-3.24-8-7.2 0-2.592 1.152-4.8 3.6-6.144.656-.36 1.44-.24 1.92.3.36.408.36 1.008-.048 1.368-.528.48-.528 1.272-.048 1.632.72.504 1.248 1.296 1.248 2.208 0 1.344-.864 2.232-1.632 2.832-.576.432-.576 1.248.048 1.56.528.288 1.104-.12 1.104-.72 0-.336.144-.672.384-.912.48-.48 1.032-.888 1.032-1.632 0-.792-.552-1.464-1.296-1.824-.48-.216-.768-.768-.528-1.224.264-.504.864-.624 1.296-.288 1.632 1.296 2.64 3.144 2.64 5.184 0 3.504-3.24 6.6-6.864 7.008-.504.048-1.008.144-1.512.144Z" />
    </svg>
  ),
  MapPin: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
    </svg>
  ),
  Gem: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 2.25c-1.5 0-2.75 1.1-3.25 2.65-.5 1.55-2.25 1.55-2.75 0C5.25 1.35 4 0.25 2.75 0.25c-3.25 0-5.75 2.5-5.75 5.75 0 1.5.5 2.75 1.5 3.75L12 22.25l13.5-12.5c1-1 1.5-2.25 1.5-3.75 0-3.25-2.5-5.75-5.75-5.75-1.25 0-2.5 1.1-3.5 2.65-.5 1.55-2.25 1.55-2.75 0-.5-1.55-1.75-2.65-3.25-2.65Z" />
    </svg>
  ),
  HeartHandshake: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 0 1 .865-.501 48.172 48.172 0 0 0 3.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" />
    </svg>
  ),
  Sparkles: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 0 0-2.455 2.456Z" />
    </svg>
  ),
  Flower2: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v3m0 0a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm-6 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm12 0a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm-6 6a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
    </svg>
  ),
  Link2: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 0 1 1.242 6.536M9.536 9.536a4.5 4.5 0 0 0-6.364 0l-.752.752a4.5 4.5 0 0 0 6.364 6.364l.752-.752a4.5 4.5 0 0 0 0-6.364Zm6.364-6.364a4.5 4.5 0 0 1 6.364 0l.752.752a4.5 4.5 0 0 1-6.364 6.364l-.752-.752a4.5 4.5 0 0 1 0-6.364Z" />
    </svg>
  ),
  Fence: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 6h18M3 12h18M3 18h18M6 6v12M12 6v12M18 6v12" />
    </svg>
  ),
  Scale: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v17.25m0 0c-1.472 0-2.882.325-4.185.9M12 20.25c1.472 0 2.882-.325 4.185-.9M5.636 5.636c1.058-1.058 2.536-1.636 4.071-1.636s3.013.578 4.071 1.636m-8.142 8.142c-1.058 1.058-2.536 1.636-4.071 1.636s-3.013-.578-4.071-1.636m8.142-8.142c1.058 1.058 2.536 1.636 4.071 1.636s3.013-.578 4.071-1.636" />
    </svg>
  ),
  Users: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
    </svg>
  ),
};

export function CategoryHero({ name, tagline, h1, description, icon, color, articleCount, heroImage }: CategoryHeroProps) {
  const c = colorMap[color] ?? colorMap.rose;
  const IconEl = ICON_MAP[icon];

  return (
    <div className="relative mb-12 sm:mb-16 overflow-hidden rounded-2xl sm:rounded-3xl">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a1a] via-[#12081a] to-[#0a0a0f]" />
      <div className="absolute inset-0 opacity-30">
        <div className={`absolute top-[-10%] left-[-5%] w-[60%] h-[60%] rounded-full ${c.bg} blur-[120px] animate-pulse`} style={{ animationDuration: '8s' }} />
        <div className="absolute bottom-[-10%] right-[-5%] w-[50%] h-[50%] rounded-full bg-purple-500/15 blur-[100px] animate-pulse" style={{ animationDuration: '12s', animationDelay: '2s' }} />
      </div>

      {/* Hero image overlay */}
      {heroImage && (
        <div className="absolute inset-0 opacity-10">
          <img src={heroImage} alt="" className="w-full h-full object-cover" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a1a] via-[#0a0a1a/80] to-transparent" />
        </div>
      )}

      <div className="relative z-10 px-6 sm:px-10 lg:px-14 py-10 sm:py-14 lg:py-16">
        <div className="flex items-center gap-3 mb-4">
          <div className={`w-12 h-12 rounded-xl ${c.glow} border ${c.border} flex items-center justify-center ${c.text}`}>
            {IconEl}
          </div>
          <span className={`text-sm font-medium tracking-widest uppercase ${c.text}`}>{name}</span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.1] tracking-tight mb-3 max-w-3xl">
          {h1 || tagline || name}
        </h1>

        <p className="text-base sm:text-lg text-white/60 leading-relaxed max-w-2xl mb-6">
          {description}
        </p>

        <div className="flex flex-wrap items-center gap-4 text-sm text-white/40">
          <span className="flex items-center gap-1.5">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
            </svg>
            {articleCount} {articleCount === 1 ? "Guide" : "Guides"}
          </span>
          {articleCount > 0 && (
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
              </svg>
              ~{Math.max(5, articleCount * 8)} min total
            </span>
          )}
        </div>
      </div>
    </div>
  );
}