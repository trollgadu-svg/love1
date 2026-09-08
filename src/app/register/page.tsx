"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import {
  Heart,
  ArrowRight,
} from "lucide-react";

import { registerUser } from "@/services/authService";

export default function RegisterPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleRegister = async () => {
    try {
      setLoading(true);

      await registerUser(form);

      toast.success(
        "Registration successful ❤️"
      );

      router.push("/login");
    } catch (error: any) {
      toast.error(
        error?.response?.data?.message ||
          "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#fff7fb] flex items-center justify-center px-5 py-6 sm:px-6 lg:px-10">

      {/* BACKGROUND */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,20,120,0.08),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(255,20,120,0.08),transparent_30%)]" />

      {/* HEARTS */}
      <Heart className="hidden lg:block absolute top-[10%] left-[38%] w-40 h-40 text-pink-200/30 fill-pink-200/30" />

      <Heart className="hidden lg:block absolute bottom-[6%] left-[4%] w-24 h-24 text-pink-200/30 fill-pink-200/30" />

      {/* TOP NAV */}
     <div className="absolute left-2 top-1 z-20">

  <button
    type="button"
    onClick={() => router.push("/")}
    className="
      group
      flex
      items-center
      gap-2
      rounded-full
      bg-white/85
      backdrop-blur-md
      px-4
      py-2.5
      shadow-[0_8px_30px_rgba(255,0,102,0.12)]
      border
      border-pink-100
      transition-all
      hover:scale-[1.02]
      hover:bg-white
    "
  >

    {/* ICON */}
    <div
      className="
        flex
        items-center
        justify-center
        w-8
        h-8
        rounded-full
        bg-gradient-to-br
        from-[#ff2b8a]
        to-[#ff0066]
      "
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={2.5}
        stroke="currentColor"
        className="w-4 h-4 text-white"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15.75 19.5 8.25 12l7.5-7.5"
        />
      </svg>
    </div>

  </button>
</div>

      {/* MAIN */}
      <div className="relative z-10 w-full max-w-6xl grid lg:grid-cols-2 gap-10 lg:gap-20 items-center">

        {/* LEFT SIDE */}
        <div className="hidden lg:block">

          {/* LOGO */}
          <div className="flex items-center gap-5 mb-10">

            <div className="w-[82px] h-[82px] rounded-[26px] bg-gradient-to-b from-[#ff2b8a] to-[#ff0f6d] flex items-center justify-center">

              <Heart className="w-9 h-9 text-white fill-white" />
            </div>

            <div>
              <h1 className="text-[74px] leading-none font-black tracking-[-4px]">

                <span className="text-[#ff0f6d]">
                  Love
                </span>

                <span className="text-[#111827]">
                  Book
                </span>
              </h1>

              <p className="mt-1 text-[#ff0f6d] text-[17px] font-semibold">
                Beautiful Memories Forever
              </p>
            </div>
          </div>

          {/* TITLE */}
          <h2 className="max-w-2xl text-[64px] leading-[0.95] tracking-[-3px] font-black text-[#111827]">

            <span className="text-[#ff0f6d]">
              Create
            </span>{" "}
            your beautiful
            <br />
            love memories forever.
          </h2>

          {/* DESCRIPTION */}
          <p className="mt-7 max-w-xl text-[21px] leading-[1.7] text-slate-500 font-medium">
            Start sharing unforgettable emotions,
            romantic moments and timeless memories
            with the people you truly love.
          </p>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex justify-center items-center w-full px-6 sm:px-0">

          <div className="w-[90%] sm:w-[70%] max-w-[520px] mx-auto">

            {/* CARD */}
            <div className="min-h-[480px] sm:min-h-[520px] rounded-[32px] sm:rounded-[42px] bg-gradient-to-b from-[#ff1580] via-[#ff0468] to-[#e1005b] overflow-hidden shadow-[0_40px_120px_rgba(232,18,116,0.18)]">

              {/* CONTENT */}
              <div className="px-5 sm:px-10 py-9 sm:py-12">

                {/* TITLE */}
                <div className="text-center">
                  <br />
                  <h2 className="text-[28px] sm:text-[48px] leading-[1.02] tracking-tight font-black text-white">
                    Create Account
                  </h2>
                  <p className="mt-3 text-[14px] sm:text-[17px] text-pink-100 font-medium">
                    Begin your beautiful love journey today
                  </p>
                </div>
              <br />
                {/* FORM */}
                <div className="mt-8 sm:mt-9 space-y-4 sm:space-y-5">

                  {/* NAME */}
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={form.name}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        name: e.target.value,
                      })
                    }
                    className="
                      w-full
                      h-[52px]
                      sm:h-[74px]
                      rounded-[18px]
                      sm:rounded-[22px]
                      bg-[#ff2b85]
                      border
                      border-white/15
                      px-5
                      text-[15px]
                      sm:text-[18px]
                      text-white
                      font-medium
                      placeholder:text-pink-100/80
                      outline-none
                    "
                  />

                  {/* EMAIL */}
                  <input
                    type="email"
                    placeholder="Email address"
                    value={form.email}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        email: e.target.value,
                      })
                    }
                    className="
                      w-full
                      h-[52px]
                      sm:h-[74px]
                      rounded-[18px]
                      sm:rounded-[22px]
                      bg-[#ff2b85]
                      border
                      border-white/15
                      px-5
                      text-[15px]
                      sm:text-[18px]
                      text-white
                      font-medium
                      placeholder:text-pink-100/80
                      outline-none
                    "
                  />

                  {/* PASSWORD */}
                  <input
                    type="password"
                    placeholder="Password"
                    value={form.password}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        password: e.target.value,
                      })
                    }
                    className="
                      w-full
                      h-[60px]
                      sm:h-[68px]
                      rounded-[20px]
                      bg-white/15
                      border
                      border-white/25
                      px-5
                      text-[15px]
                      sm:text-[17px]
                      text-white
                      font-medium
                      placeholder:text-white/70
                      outline-none
                      ring-1
                      ring-transparent
                      transition
                      focus:border-white/60
                      focus:ring-2
                      focus:ring-white/30
                    "
                  />

                  {/* BUTTON */}
                  <button
                    onClick={handleRegister}
                    disabled={loading}
                    className="
                      w-full
                      h-[60px]
                      sm:h-[70px]
                      rounded-[20px]
                      bg-white
                      text-[#d30b5a]
                      text-[18px]
                      sm:text-[20px]
                      font-semibold
                      flex
                      items-center
                      justify-center
                      gap-3
                      transition-all
                      hover:bg-white/95
                      disabled:cursor-not-allowed
                      disabled:opacity-70
                    "
                  >
                    {loading ? (
                      "Loading..."
                    ) : (
                      <>
                        Register

                        <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6" />
                      </>
                    )}
                  </button>
                  <br />

                  {/* LOGIN */}
                  <div className="pt-1 text-center">

                    <button
                      onClick={() =>
                        router.push("/login")
                      }
                      className="
                        text-white
                        text-[14px]
                        sm:text-[17px]
                        font-bold
                      "
                    >
                      Already have an account?
                    </button>
                  </div>
                  <br />

                  {/* DIVIDER */}
                  <div className="flex items-center gap-4 pt-2">

                    <div className="h-[1px] flex-1 bg-pink-200/20" />

                    <Heart className="w-4 h-4 text-pink-100/90" />

                    <div className="h-[1px] flex-1 bg-pink-200/20" />
                  </div>

                  {/* FOOTER */}
                  <p
                    className="
                      text-center
                      text-pink-100
                      text-[12px]
                      sm:text-[15px]
                      font-medium
                    "
                  >
                    <br />
                    Made with love for beautiful memories ♡
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}