"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  Headphones,
  Heart,
  Zap,
  Gem,
  Lock,
} from "lucide-react";

const trustItems = [
  {
    icon: ShieldCheck,
    title: "Confirm Payment Terms",
    description: "Ask for the total price, payment process and cancellation terms.",
  },
  {
    icon: Headphones,
    title: "Contact The Team",
    description: "Use the contact details and confirm expected response times.",
  },
  {
    icon: Heart,
    title: "Your Personal Content",
    description: "Choose photos and messages you have permission to share.",
  },
  {
    icon: Zap,
    title: "Agree The Deadline",
    description: "Confirm preview, revisions and delivery before your occasion.",
  },
  {
    icon: Gem,
    title: "Preview The Design",
    description: "Try the demo and confirm the changes included in your request.",
  },
  {
    icon: Lock,
    title: "Confirm Access Settings",
    description: "A forwarded link may be accessible to others; check the controls.",
  },
];

export default function Trust() {
  return (
    <section
      className="relative overflow-hidden px-4 py-24 sm:px-6 sm:py-32"
      aria-label="Why You Can Trust LoveVerse"
    >
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute top-0 left-1/2 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-[#E91E63]/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="editorial-subheading mb-4 text-pink-400">
            Before You Order
          </p>
          <h2 className="font-playfair text-3xl font-bold text-white sm:text-5xl">
            You're in Good Hands
          </h2>
          <p className="luxury-serif mt-6 text-lg text-white/70">
            We know how much this means to you. That's why we treat every
            surprise like it's our own — with the care, security, and premium
            quality your love deserves.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {trustItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: (index % 3) * 0.1 }}
              className="card-lift glass-premium flex items-start gap-4 rounded-3xl p-6"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500/20 to-purple-600/20">
                <item.icon className="h-6 w-6 text-pink-400" />
              </div>
              <div>
                <h3 className="font-playfair text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="luxury-serif mt-1 text-sm text-white/60">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}