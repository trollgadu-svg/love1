export function TOC() {
  const items = [
    { label: 'Best Gifts', href: '#best-gifts' },
    { label: 'Luxury', href: '#luxury-experiences' },
    { label: 'Travel', href: '#travel-experiences' },
    { label: 'Adventure', href: '#adventure-experiences' },
    { label: 'Food', href: '#food-experiences' },
    { label: 'FAQ', href: '#faq' },
  ];

  return (
    <section className="sticky top-0 z-40 border-b border-[#111111]/10 bg-white/95 backdrop-blur-sm px-4 sm:px-6 lg:px-8 py-3 shadow-sm">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center justify-center gap-1.5 sm:gap-3 overflow-x-auto no-scrollbar">
          {items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-full border border-[#C9A96E]/30 px-3 py-1.5 text-[11px] font-medium uppercase tracking-wider text-[#111111]/70 transition hover:border-[#C9A96E] hover:text-[#111111]"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
      <style dangerouslySetInnerHTML={{
        __html: `
          .no-scrollbar::-webkit-scrollbar { display: none; }
          .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        `,
      }} />
    </section>
  );
}