"use client";

import toast from "react-hot-toast";
import {
  FaWhatsapp,
  FaTelegram,
} from "react-icons/fa";

export default function ShareButtons({
  url,
}: {
  url: string;
}) {
  const copyLink = async () => {
    await navigator.clipboard.writeText(url);

    toast.success("Link copied ❤️");
  };

  return (
    <div className="flex items-center justify-center gap-3 mt-10 flex-wrap">
      <a
        href={`https://wa.me/?text=${url}`}
        target="_blank"
        className="bg-green-500 px-4 py-3 rounded-full sm:px-6"
      >
        <FaWhatsapp size={24} />
      </a>

      <a
        href={`https://t.me/share/url?url=${url}`}
        target="_blank"
        className="bg-blue-500 px-4 py-3 rounded-full sm:px-6"
      >
        <FaTelegram size={24} />
      </a>

      <button
        onClick={copyLink}
        className="pink-gradient px-4 py-3 rounded-full sm:px-6"
      >
        Copy Link ❤️
      </button>
    </div>
  );
}