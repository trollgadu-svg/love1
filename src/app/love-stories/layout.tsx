import Navbar from "@/components/layout/Navbar";

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#fff8fb] via-[#fffdfd] to-[#fff8fb]">

      {/* BACKGROUND GLOW */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        <div className="absolute top-[-200px] left-[-180px] w-[700px] h-[700px] rounded-full bg-pink-100/40 blur-[180px]" />

        <div className="absolute top-[30%] right-[-200px] w-[700px] h-[700px] rounded-full bg-rose-100/40 blur-[180px]" />

        <div className="absolute bottom-[-250px] left-[20%] w-[700px] h-[700px] rounded-full bg-pink-50/50 blur-[200px]" />

      </div>

      {/* NAVBAR */}
      <div className="sticky top-0 z-[999] px-3 sm:px-5 lg:px-8 pt-3 sm:pt-5">

        <div
          className="
            rounded-[38px]
            border
            border-white/60
            bg-white/70
            backdrop-blur-[30px]
            shadow-[0_20px_80px_rgba(15,23,42,0.06)]
          "
        >

        </div>

      </div>

      {/* PAGE CONTENT */}
      <main className="relative z-10">

        {children}

      </main>

    </div>
  );
}