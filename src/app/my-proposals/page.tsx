"use client";

import { useEffect, useState } from "react";
import Image from 'next/image';
import Link from "next/link";
import { myProposals } from "@/services/proposalService";

export default function MyProposalsPage() {
  const [list, setList] = useState<any[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const response = await myProposals();
      setList(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen px-6 py-20">
      <h1 className="text-5xl font-bold text-pink-400 text-center mb-12">
        My Love Pages ❤️
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {list.map((item) => (
          <div
            key={item.id}
            className="glass p-5 rounded-3xl hover:scale-[1.02] transition"
          >
            <div className="relative w-full h-52 rounded-2xl overflow-hidden mb-5">
              <Image
                src={item.backgroundImage}
                alt="cover"
                fill
                className="object-cover"
              />
            </div>

            <h2 className="text-2xl font-bold mb-3">
              {item.title}
            </h2>

            <p className="text-gray-300 line-clamp-2 mb-5">
              {item.question}
            </p>

            <Link
              href={`/p/${item.slug}`}
              className="pink-gradient px-6 py-3 rounded-full inline-block"
            >
              Open ❤️
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}