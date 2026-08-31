"use client";

import { motion } from "framer-motion";
import {
  Clock,
  Globe,
  Camera,
  Images,
  Music,
  Link2,
  Lock,
  Gift,
  Mail,
  Video,
  History,
  Users,
  Sparkles,
  Palette,
  Smartphone,
  Zap,
  Server,
  Cloud,
  Shield,
  Infinity as InfinityIcon,
} from "lucide-react";

const features = [
  {
    icon: Clock,
    title: "Live Countdown",
    description:
      "A breathtaking animated countdown that builds anticipation until the exact moment of their birthday.",
  },
  {
    icon: Globe,
    title: "Custom Domain",
    description:
      "Give your surprise a premium identity with a custom domain that feels truly personal.",
  },
  {
    icon: Camera,
    title: "Photo Gallery",
    description:
      "Showcase your favorite memories in a stunning, cinematic gallery that tells your story.",
  },
  {
    icon: Images,
    title: "Unlimited Photos",
    description:
      "Upload as many photos as your heart desires. Every moment deserves to be remembered.",
  },
  {
    icon: Music,
    title: "Music Player",
    description:
      "Add your special song or a curated playlist that starts playing the moment they open the surprise.",
  },
  {
    icon: Link2,
    title: "Secret Link",
    description:
      "A private, unguessable link that only you and your loved one can access. Pure intimacy.",
  },
  {
    icon: Lock,
    title: "Password Protection",
    description:
      "Add an extra layer of security with a personal password that keeps your surprise private.",
  },
  {
    icon: Gift,
    title: "Gift Reveal",
    description:
      "A dramatic, animated gift reveal that makes the moment feel like magic unfolding.",
  },
  {
    icon: Mail,
    title: "Love Letter",
    description:
      "Write a heartfelt letter that appears beautifully formatted, like a page from a romance novel.",
  },
  {
    icon: Video,
    title: "Video Surprise",
    description:
      "Embed video messages from you and everyone who loves them, all in one place.",
  },
  {
    icon: History,
    title: "Memory Timeline",
    description:
      "A visual journey through your relationship, from the first hello to today.",
  },
  {
    icon: Users,
    title: "Guest Wishes",
    description:
      "Let friends and family leave birthday wishes that appear in a beautiful stream of love.",
  },
  {
    icon: Sparkles,
    title: "Confetti Effects",
    description:
      "Celebrate with a burst of digital confetti that fills the screen with joy.",
  },
  {
    icon: Palette,
    title: "Theme Selection",
    description:
      "Choose from multiple luxury themes — from romantic rose to elegant midnight.",
  },
  {
    icon: Smartphone,
    title: "Mobile Optimized",
    description:
      "A flawless experience on every device. Your surprise looks stunning on phones, tablets, and desktops.",
  },
  {
    icon: Zap,
    title: "Instant Delivery",
    description:
      "Your surprise is ready the moment you finish. No waiting, no delays — just love, delivered instantly.",
  },
  {
    icon: Server,
    title: "Fast Hosting",
    description:
      "Lightning-fast global hosting ensures your surprise loads instantly, anywhere in the world.",
  },
  {
    icon: Cloud,
    title: "Cloud Backup",
    description:
      "Your photos and messages are safely backed up in the cloud. Your memories are protected forever.",
  },
  {
    icon: Shield,
    title: "Secure & Private",
    description:
      "Bank-grade encryption keeps your personal moments safe and completely private.",
  },
  {
    icon: InfinityIcon,
    title: "Lifetime Access",
    description:
      "Your surprise stays live forever. They can revisit the magic any time they need a reminder of your love.",
  },
];

export default function Features() {
  return (
    <section
      className="relative overflow-hidden px-4 py-24 sm:px-6 sm:py-32"
      aria-label="Premium Birthday Surprise Features"
    >
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute top-0 right-0 h-[500px] w-[500px] rounded-full bg-[#E91E63]/10 blur-[120px]" />
        <div className="absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-[#9C27B0]/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="editorial-subheading mb-4 text-pink-400">
            Everything You Need
          </p>
          <h2 className="font-playfair text-3xl font-bold text-white sm:text-5xl">
            Premium Features, Crafted With Love
          </h2>
          <p className="luxury-serif mt-6 text-lg text-white/70">
            Every detail of your digital birthday surprise is designed to make
            your loved one feel extraordinary. These are the features that turn
            a simple website into an unforgettable experience.
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: (index % 4) * 0.1 }}
              className="card-lift glass-premium group rounded-3xl p-6"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500/20 to-purple-600/20 transition-colors group-hover:from-pink-500/30 group-hover:to-purple-600/30">
                <feature.icon className="h-6 w-6 text-pink-400" />
              </div>
              <h3 className="font-playfair mt-4 text-lg font-semibold text-white">
                {feature.title}
              </h3>
              <p className="luxury-serif mt-2 text-sm leading-relaxed text-white/60">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}