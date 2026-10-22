"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

export default function FooterNewsletter() {
  const [email, setEmail] = useState("");
  const mailtoHref = email
    ? `mailto:loveverse.support@gmail.com?subject=LoveVerse%20Inquiry&body=My%20email:%20${encodeURIComponent(email)}`
    : `mailto:loveverse.support@gmail.com?subject=LoveVerse%20Inquiry`;

  return (
    <div className="mt-4 flex items-center gap-2 overflow-hidden rounded-full border border-white/10 bg-white/5 backdrop-blur-xl max-w-[320px] w-full mx-auto lg:mx-0 p-1.5">
      <input
        type="email"
        aria-label="Your email address for contacting LoveVerse"
        autoComplete="email"
        placeholder="Your Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="min-w-0 flex-1 bg-transparent px-3 py-2.5 text-sm text-white outline-none placeholder:text-white/40"
      />
      <a
        href={mailtoHref}
        aria-label="Email LoveVerse"
        className="h-11 w-11 shrink-0 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white flex items-center justify-center"
      >
        <ArrowRight className="w-4 h-4" />
      </a>
    </div>
  );
}