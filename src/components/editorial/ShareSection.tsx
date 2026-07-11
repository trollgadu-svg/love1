"use client";

import { useState, useCallback } from "react";
import { Check, Link, Share2 } from "lucide-react";

interface ShareSectionProps {
  url: string;
  title: string;
  description?: string;
  image?: string;
}

const SHARE_PLATFORMS = [
  {
    name: "Pinterest",
    href: (url: string, title: string, _desc: string, image?: string) =>
      `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(url)}&media=${encodeURIComponent(image ?? url)}&description=${encodeURIComponent(title)}`,
    label: "Share on Pinterest",
  },
  {
    name: "Facebook",
    href: (url: string, title: string) =>
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&t=${encodeURIComponent(title)}`,
    label: "Share on Facebook",
  },
  {
    name: "Twitter",
    href: (url: string, title: string) =>
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`,
    label: "Share on Twitter",
  },
  {
    name: "WhatsApp",
    href: (url: string, title: string) =>
      `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`,
    label: "Share on WhatsApp",
  },
];

export default function ShareSection({
  url,
  title,
  description = "",
  image,
}: ShareSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for browsers without clipboard API
      const textArea = document.createElement("textarea");
      textArea.value = url;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [url]);

  return (
    <section
      className="bg-[#F6EEE7] py-16 sm:py-20 px-6 sm:px-12 lg:px-20"
      aria-label="Share this story"
    >
      <div className="max-w-[1000px] mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-8">
          {/* LABEL */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <Share2 className="w-5 h-5 text-[#B76E79]" aria-hidden="true" />
            <span className="text-[#171717] text-[13px] font-bold tracking-[0.15em] uppercase font-[Poppins]">
              Share This Story
            </span>
          </div>

          {/* PLATFORM BUTTONS */}
          <div className="flex flex-wrap gap-3" role="group" aria-label="Share options">
            {SHARE_PLATFORMS.map((platform) => (
              <a
                key={platform.name}
                href={platform.href(url, title, description, image)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={platform.label}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-white rounded-full border border-[rgba(23,23,23,0.08)] text-[#171717] text-[12px] font-bold tracking-[0.08em] uppercase font-[Poppins] hover:bg-[#B76E79] hover:text-white hover:border-[#B76E79] transition-all duration-300"
              >
                {platform.name}
              </a>
            ))}

            {/* COPY LINK */}
            <button
              type="button"
              onClick={handleCopyLink}
              aria-label={copied ? "Link copied" : "Copy link"}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-white rounded-full border border-[rgba(23,23,23,0.08)] text-[#171717] text-[12px] font-bold tracking-[0.08em] uppercase font-[Poppins] hover:bg-[#B76E79] hover:text-white hover:border-[#B76E79] transition-all duration-300"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Link className="w-3.5 h-3.5" aria-hidden="true" />
                  Copy Link
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}