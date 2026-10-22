export function InfoBar() {
  return (
    <section className="border-b border-[#111111]/10 bg-white px-4 sm:px-6 lg:px-8 py-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-center">
          <div>
            <p className="text-[10px] uppercase tracking-[0.25em] text-[#111111]/40">Written By</p>
            <p className="mt-1 text-sm font-medium text-[#111111]">LoveVerse Editorial Team</p>
          </div>
          <div className="hidden h-8 w-px bg-[#111111]/10 sm:block" />
          <div>
            <p className="text-[10px] uppercase tracking-[0.25em] text-[#111111]/40">Reviewed By</p>
            <p className="mt-1 text-sm font-medium text-[#111111]">LoveVerse Editorial Team</p>
          </div>
          <div className="hidden h-8 w-px bg-[#111111]/10 sm:block" />
          <div>
            <p className="text-[10px] uppercase tracking-[0.25em] text-[#111111]/40">Last Updated</p>
            <p className="mt-1 text-sm font-medium text-[#111111]">June 2026</p>
          </div>
        </div>
      </div>
    </section>
  );
}