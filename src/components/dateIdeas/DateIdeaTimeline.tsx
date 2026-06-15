export default function DateIdeaTimeline({ timeline }: { timeline: { time: string; activity: string; details?: string }[] }) {
  return (
    <section className="mx-auto max-w-4xl px-6 py-24">
      <div className="flex flex-col gap-10">
        {timeline.map((item, index) => (
          <div key={item.time} className="relative flex gap-6">
            <div className="relative flex-shrink-0">
              <div className="absolute left-2 top-0 h-full w-px bg-amber-300/30" />
              <div className="relative z-10 flex h-6 w-6 items-center justify-center rounded-full bg-amber-300 text-slate-950 shadow-[0_0_0_10px_rgba(251,191,36,0.12)]">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-950" />
              </div>
            </div>
            <div className="pl-6">
              <p className="text-sm uppercase tracking-[0.35em] text-amber-300">{item.time}</p>
              <h3 className="mt-3 text-3xl font-semibold text-slate-950">{item.activity}</h3>
              {item.details && <p className="mt-3 text-slate-600">{item.details}</p>}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
