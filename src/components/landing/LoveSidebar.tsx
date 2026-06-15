"use client";

import { Flame, Heart } from "lucide-react";
import { useState } from "react";

export default function LoveSidebar() {
  const [name1, setName1] = useState("");
  const [name2, setName2] = useState("");
  const [score, setScore] = useState<number | null>(null);

  const calculateLove = () => {
    const random = Math.floor(
      Math.random() * 40 + 60
    );

    setScore(random);
  };

  return (
    <div className="fixed left-6 top-1/2 -translate-y-1/2 z-40 hidden 2xl:block">
      <div className="w-96 bg-white rounded-[35px] shadow-[0_20px_80px_rgba(255,105,180,0.2)] border border-pink-100 overflow-hidden">

        <div className="bg-gradient-to-r from-pink-500 to-rose-500 p-6 text-white">
          <div className="flex items-center gap-3 mb-3">
            <Flame size={32} />

            <h2 className="text-3xl font-black">
              Love Calculator
            </h2>
          </div>

          <p className="opacity-90 text-lg">
            Check your love compatibility ❤️
          </p>
        </div>

        <div className="p-6 space-y-5">
          <input
            type="text"
            placeholder="Your Name"
            value={name1}
            onChange={(e) =>
              setName1(e.target.value)
            }
            className="w-full p-4 rounded-2xl border border-pink-100 outline-none"
          />

          <input
            type="text"
            placeholder="Partner Name"
            value={name2}
            onChange={(e) =>
              setName2(e.target.value)
            }
            className="w-full p-4 rounded-2xl border border-pink-100 outline-none"
          />

          <button
            onClick={calculateLove}
            className="w-full bg-gradient-to-r from-pink-500 to-rose-500 text-white py-4 rounded-2xl text-xl font-bold"
          >
            Calculate Love ❤️
          </button>

          {score && (
            <div className="bg-pink-50 rounded-3xl p-8 text-center border border-pink-100">
              <Heart
                size={60}
                className="mx-auto text-pink-500 mb-5"
              />

              <h3 className="text-6xl font-black text-pink-500 mb-3">
                {score}%
              </h3>

              <p className="text-gray-600 text-lg font-medium">
                Perfect Romantic Match ❤️
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}