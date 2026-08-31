"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What is a digital birthday surprise website?",
    answer:
      "A digital birthday surprise website is a personalized online experience you create for someone special. It includes a countdown timer, photo gallery, memory timeline, love letter, music, video messages, and confetti — all delivered through a beautiful private link on their birthday.",
  },
  {
    question: "How do I create an online birthday surprise?",
    answer:
      "Creating an online birthday surprise with LoveVerse is simple. Choose a package, customize your surprise with photos, messages, music, and videos, review your creation, and send the private link to your loved one on their special day.",
  },
  {
    question: "Can I make a birthday surprise website for my boyfriend or girlfriend?",
    answer:
      "Absolutely. Our personalized birthday surprise websites are perfect for boyfriends, girlfriends, husbands, wives, best friends, parents, sisters, and brothers. You can tailor every detail to your relationship and their personality.",
  },
  {
    question: "How long does it take to create a virtual birthday surprise?",
    answer:
      "Most customers create their digital birthday surprise in under 30 minutes. Our intuitive builder lets you upload photos, write messages, add music, and customize themes quickly. Instant delivery means your surprise is ready as soon as you finish.",
  },
  {
    question: "Can I add my own photos and videos to the birthday surprise?",
    answer:
      "Yes. Every package includes a photo gallery with unlimited photos on Premium and Luxury plans. You can also add video messages, a memory timeline, and a personal birthday letter to make the experience truly unforgettable.",
  },
  {
    question: "Is the birthday surprise website private and secure?",
    answer:
      "Yes. Your birthday surprise website is protected with password protection and a secret link that only you and your loved one can access. Your photos and messages are stored securely with cloud backup.",
  },
  {
    question: "Can I use a custom domain for the birthday surprise?",
    answer:
      "Yes, the Luxury package includes a custom domain so you can create a truly premium experience like yourlovedone.loveverse.com or your own domain name.",
  },
  {
    question: "What features are included in a premium birthday surprise?",
    answer:
      "Premium birthday surprises include a live countdown timer, unlimited photo gallery, memory timeline, birthday love letter, music player, video messages, guest wishes, confetti effects, theme selection, and mobile optimization.",
  },
  {
    question: "Can I add music to the birthday surprise website?",
    answer:
      "Yes. You can add your special song or a curated romantic playlist to the birthday surprise. The music player is beautifully integrated and starts playing when your loved one opens the surprise.",
  },
  {
    question: "How do I send the birthday surprise to my loved one?",
    answer:
      "Once your surprise is ready, you'll receive a private secret link. You can share it via WhatsApp, SMS, email, or any messaging app. The link opens a stunning animated experience on any device.",
  },
  {
    question: "Is the birthday surprise mobile friendly?",
    answer:
      "Yes. Every birthday surprise website is fully optimized for mobile, tablet, and desktop. Your loved one will enjoy the same premium experience whether they open it on their phone or computer.",
  },
  {
    question: "Can I add a countdown to the birthday surprise?",
    answer:
      "Yes. A beautiful animated countdown timer is included in all packages. It counts down to the exact moment of their birthday, building anticipation and excitement before the surprise reveals itself.",
  },
  {
    question: "What is the best birthday surprise website?",
    answer:
      "LoveVerse is the best birthday surprise website because it combines premium design, emotional storytelling, and powerful personalization. Our digital birthday surprises feel like a luxury experience, not a template.",
  },
  {
    question: "Can I create a birthday surprise for a long-distance relationship?",
    answer:
      "Yes. Our virtual birthday surprises are perfect for long-distance relationships. Even if you're miles apart, your loved one will feel your presence through the personalized photos, messages, and video surprises.",
  },
  {
    question: "How much does a digital birthday surprise cost?",
    answer:
      "Our packages start at an affordable price for the Basic plan, with Premium and Luxury options offering more features. Every package includes instant delivery, secure hosting, and lifetime access to your surprise.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      className="relative overflow-hidden px-4 py-24 sm:px-6 sm:py-32"
      aria-label="Frequently Asked Questions"
    >
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute top-0 left-1/2 h-[400px] w-[700px] -translate-x-1/2 rounded-full bg-[#E91E63]/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <p className="editorial-subheading mb-4 text-pink-400">
            Questions, Answered
          </p>
          <h2 className="font-playfair text-3xl font-bold text-white sm:text-5xl">
            Everything You Need to Know
          </h2>
          <p className="luxury-serif mt-6 text-lg text-white/70">
            Can't find your answer? Our 24x7 support team is always here to
            help you create the perfect surprise.
          </p>
        </motion.div>

        <div className="mt-14 space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className={`glass-premium overflow-hidden rounded-2xl transition-colors ${
                  isOpen ? "border-pink-500/30" : ""
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-6"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${index}`}
                  id={`faq-button-${index}`}
                >
                  <span className="font-playfair text-base font-semibold text-white sm:text-lg">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-pink-400 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${index}`}
                      role="region"
                      aria-labelledby={`faq-button-${index}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="luxury-serif px-5 pb-6 text-sm leading-relaxed text-white/70 sm:px-6 sm:text-base">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}