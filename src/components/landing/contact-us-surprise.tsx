"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Heart,
  Sparkles,
  Check,
  Lock,
  Music,
  Camera,
  Star,
  Shield,
  Globe,
  Clock,
  Share2,
  Smartphone,
  Palette,
  Pen,
  BookHeart,
  Infinity as InfinityIcon,
  Eye,
  EyeOff,
  Feather,
  Diamond,
  Gift,
  Image as ImageIcon,
  Video,
  ShieldCheck,
  Mail,
  Compass,
  Quote,
  Users,
  Search,
  Gem,
  BarChart3,
  MapPin,
  ExternalLink,
  Play,
  Headphones,
  Layout,
  QrCode,
  Timer,
  MessageCircle,
  User,
} from "lucide-react";
import { Playfair_Display, Cormorant_Garamond } from "next/font/google";
import { FaInstagram } from "react-icons/fa";
import { SmartImage } from "@/components/ui/SmartImage";

const playfair = Playfair_Display({ subsets: ["latin"] });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"] });

// ─── Floating Hearts Component ──────────────────────────────────────────────

function FloatingHearts() {
  const [hearts, setHearts] = useState<Array<{id: number; x: number; delay: number; duration: number; size: number; opacity: number}>>([]);

  useEffect(() => {
    setHearts(
      Array.from({ length: 20 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        delay: Math.random() * 5,
        duration: 4 + Math.random() * 6,
        size: 8 + Math.random() * 16,
        opacity: 0.15 + Math.random() * 0.25,
      }))
    );
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute text-pink-300"
          style={{ left: `${heart.x}%`, bottom: "-20px", fontSize: heart.size }}
          animate={{
            y: [0, -2000],
            opacity: [0, heart.opacity, heart.opacity, 0],
            x: [0, Math.sin(heart.id) * 30, Math.sin(heart.id * 2) * -20, 0],
          }}
          transition={{
            duration: heart.duration + 8,
            repeat: Infinity,
            delay: heart.delay,
            ease: "linear",
          }}
        >
          ♥
        </motion.div>
      ))}
    </div>
  );
}

// ─── Sparkle Particles ──────────────────────────────────────────────────────

function SparkleParticles() {
  const [sparkles, setSparkles] = useState<Array<{id: number; x: number; y: number; delay: number; duration: number; size: number}>>([]);

  useEffect(() => {
    setSparkles(
      Array.from({ length: 30 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        delay: Math.random() * 3,
        duration: 2 + Math.random() * 3,
        size: 2 + Math.random() * 4,
      }))
    );
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {sparkles.map((sparkle) => (
        <motion.div
          key={sparkle.id}
          className="absolute rounded-full bg-white"
          style={{ left: `${sparkle.x}%`, top: `${sparkle.y}%`, width: sparkle.size, height: sparkle.size }}
          animate={{ opacity: [0, 0.8, 0], scale: [0, 1.5, 0] }}
          transition={{ duration: sparkle.duration, repeat: Infinity, delay: sparkle.delay, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

// ─── Aurora Gradient Background ─────────────────────────────────────────────

function AuroraBackground() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-gradient-to-r from-pink-300/20 via-rose-300/15 to-purple-300/20 blur-[120px] animate-pulse" style={{ animationDuration: '8s' }} />
      <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-gradient-to-l from-blue-300/15 via-indigo-300/10 to-violet-300/15 blur-[120px] animate-pulse" style={{ animationDuration: '10s', animationDelay: '2s' }} />
      <div className="absolute top-[40%] left-[30%] w-[40%] h-[40%] rounded-full bg-gradient-to-r from-amber-200/10 via-orange-200/10 to-pink-200/10 blur-[100px] animate-pulse" style={{ animationDuration: '12s', animationDelay: '4s' }} />
    </div>
  );
}

// ─── Animated Blob ──────────────────────────────────────────────────────────

function AnimatedBlob({ className }: { className?: string }) {
  return (
    <motion.div
      className={`absolute rounded-full mix-blend-multiply filter blur-3xl opacity-20 ${className}`}
      animate={{ scale: [1, 1.2, 1.1, 1.3, 1], rotate: [0, 45, 90, 45, 0], x: [0, 30, -20, 20, 0], y: [0, -20, 30, -10, 0] }}
      transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

// ─── Counter Animation ──────────────────────────────────────────────────────

function AnimatedCounter({ end, suffix = "", duration = 2 }: { end: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const startTime = Date.now();
          const animate = () => {
            const elapsed = (Date.now() - startTime) / 1000;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * end));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration, hasAnimated]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

// ─── Cursor Spotlight ───────────────────────────────────────────────────────

function CursorSpotlight() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const handle = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handle);
    return () => window.removeEventListener("mousemove", handle);
  }, []);
  return (
    <div
      className="pointer-events-none fixed inset-0 z-[9999] opacity-30 transition-opacity duration-1000 hidden lg:block"
      style={{
        background: `radial-gradient(600px at ${pos.x}px ${pos.y}px, rgba(236,72,153,0.15), transparent 80%)`,
      }}
    />
  );
}

// ─── Floating Page Preview ──────────────────────────────────────────────────

function FloatingPagePreview() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, delay: 0.8 }}
      className="relative w-full max-w-[340px] sm:max-w-[400px] mx-auto"
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="relative rounded-[20px] overflow-hidden border border-white/10 bg-gradient-to-br from-gray-900/90 to-gray-950/90 backdrop-blur-xl shadow-[0_30px_80px_rgba(0,0,0,0.5)]"
      >
        {/* Glass reflection */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent pointer-events-none" />

        {/* Hero image */}
        <div className="relative h-32 sm:h-40 overflow-hidden">
          <SmartImage
            src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1783669176/resized_pexels-tr-n-long-3093985-14839227_zbupij.webp"
            alt="Preview"
            fill
            variant="thumbnail"
            sizes="400px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent" />
          {/* Badge */}
          <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-pink-500/80 backdrop-blur-sm text-white text-[8px] font-black tracking-[0.15em] uppercase shadow-lg">
            Proposal
          </div>
          {/* Music indicator */}
          <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2 py-1 rounded-full bg-black/50 backdrop-blur-sm text-white/70 text-[8px]">
            <Headphones className="w-3 h-3" />
            <span>1 Song</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-5 space-y-3">
          <div>
            <h4 className="text-white text-sm sm:text-base font-bold leading-tight">A Sunset Proposal in Santorini</h4>
            <p className="text-white/50 text-xs mt-0.5">David & Maria</p>
          </div>

          {/* Indicators */}
          <div className="flex gap-3">
            <div className="flex items-center gap-1.5 text-white/40 text-[10px]">
              <Camera className="w-3 h-3" />
              <span>24 Photos</span>
            </div>
            <div className="flex items-center gap-1.5 text-white/40 text-[10px]">
              <Play className="w-3 h-3" />
              <span>2 Videos</span>
            </div>
            <div className="flex items-center gap-1.5 text-white/40 text-[10px]">
              <Layout className="w-3 h-3" />
              <span>Timeline</span>
            </div>
          </div>

          {/* Forever badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-emerald-500/20 to-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[9px] font-semibold tracking-wide">
            <InfinityIcon className="w-3 h-3" />
            <span>Designed to Last</span>
          </div>
        </div>

        {/* Glow */}
        <div className="absolute -inset-10 bg-gradient-to-r from-pink-500/10 via-rose-500/10 to-purple-500/10 blur-[60px] rounded-full -z-10" />
      </motion.div>
    </motion.div>
  );
}

// ─── Showcase Mockup ────────────────────────────────────────────────────────

function ShowcaseMockup({ title, type, image, gradient, features, index }: {
  title: string;
  type: string;
  image: string;
  gradient: string;
  features: string[];
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative"
    >
      {/* Browser chrome */}
      <div className="relative rounded-t-[12px] overflow-hidden bg-gray-800 border border-white/5 border-b-0 px-4 py-2.5 flex items-center gap-2">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
        </div>
        <div className="flex-1 flex justify-center">
          <div className="px-3 py-1 rounded-full bg-gray-700/50 text-white/30 text-[9px] font-mono truncate max-w-[180px]">
            loveverse.com/stories
          </div>
        </div>
      </div>

      {/* Page content */}
      <div className="relative rounded-b-[12px] overflow-hidden border border-white/5">
        <div className="relative h-48 sm:h-56 overflow-hidden">
          <SmartImage
            src={image}
            alt={title}
            fill
            variant="card"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-[1200ms]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent" />

          {/* Type badge */}
          <div className="absolute top-3 left-3">
            <div className={`px-3 py-1.5 rounded-full bg-gradient-to-r ${gradient} text-white text-[9px] font-black tracking-[0.15em] uppercase shadow-lg`}>
              {type}
            </div>
          </div>
        </div>

        <div className="p-4 bg-gray-900/80">
          <h4 className="text-white text-sm font-bold mb-2">{title}</h4>
          <div className="flex flex-wrap gap-1.5">
            {features.map((f, i) => (
              <span key={i} className="px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-white/50 text-[9px] font-medium">
                {f}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Mini Interface Preview ─────────────────────────────────────────────────

function MiniInterfacePreview({ icon, label, desc, gradient }: {
  icon: React.ReactNode;
  label: string;
  desc: string;
  gradient: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group relative bg-white/[0.04] rounded-[16px] sm:rounded-[20px] p-5 sm:p-6 border border-white/[0.06] hover:border-pink-500/20 transition-all duration-500 hover:shadow-xl hover:shadow-pink-500/5 hover:-translate-y-1 overflow-hidden"
    >
      {/* Hover gradient sweep */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-500/0 via-transparent to-rose-500/0 group-hover:from-pink-500/5 group-hover:to-rose-500/5 transition-all duration-700" />

      {/* Mini interface mockup */}
      <div className={`relative z-10 w-full h-20 sm:h-24 rounded-xl ${gradient} p-3 flex items-center justify-center mb-4 overflow-hidden shadow-lg`}>
        <div className="absolute inset-0 bg-white/5 backdrop-blur-[1px]" />
        <div className="relative text-white/90">
          {icon}
        </div>
        {/* Decorative UI dots */}
        <div className="absolute top-2 left-2 flex gap-1">
          <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
          <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
          <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
        </div>
      </div>
      <p className="relative z-10 font-bold text-white text-sm sm:text-base mb-1">{label}</p>
      <p className="relative z-10 text-gray-500 text-xs sm:text-sm">{desc}</p>
    </motion.div>
  );
}

// ─── Main Component ─────────────────────────────────────────────────────────

export default function ContactSurprisePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 100]);

  const [showStickyCta, setShowStickyCta] = useState(false);
  useEffect(() => {
    const handle = () => setShowStickyCta(window.scrollY > window.innerHeight * 0.5);
    window.addEventListener("scroll", handle, { passive: true });
    return () => window.removeEventListener("scroll", handle);
  }, []);

  const whatIsIncluded = [
    { icon: <Lock className="w-6 h-6" />, label: "Password Login", desc: "Private access for your loved one", gradient: "bg-gradient-to-br from-violet-600/80 to-purple-700/80" },
    { icon: <Headphones className="w-6 h-6" />, label: "Music Player", desc: "A song that means something", gradient: "bg-gradient-to-br from-pink-600/80 to-rose-700/80" },
    { icon: <Camera className="w-6 h-6" />, label: "Photo Gallery", desc: "Up to 25 hi-res images", gradient: "bg-gradient-to-br from-emerald-600/80 to-teal-700/80" },
    { icon: <Play className="w-6 h-6" />, label: "Video Player", desc: "Up to 3 video moments", gradient: "bg-gradient-to-br from-blue-600/80 to-indigo-700/80" },
    { icon: <Layout className="w-6 h-6" />, label: "Timeline", desc: "Your journey in order", gradient: "bg-gradient-to-br from-amber-600/80 to-orange-700/80" },
    { icon: <QrCode className="w-6 h-6" />, label: "QR Code", desc: "Share with a scan", gradient: "bg-gradient-to-br from-cyan-600/80 to-sky-700/80" },
    { icon: <Timer className="w-6 h-6" />, label: "Countdown", desc: "Build anticipation", gradient: "bg-gradient-to-br from-fuchsia-600/80 to-pink-700/80" },
    { icon: <MessageCircle className="w-6 h-6" />, label: "Guest Wishes", desc: "Messages from loved ones", gradient: "bg-gradient-to-br from-rose-600/80 to-red-700/80" },
    { icon: <Palette className="w-6 h-6" />, label: "Theme Preview", desc: "Colors that tell your story", gradient: "bg-gradient-to-br from-indigo-600/80 to-violet-700/80" },
    { icon: <Smartphone className="w-6 h-6" />, label: "Mobile Preview", desc: "Perfect on every device", gradient: "bg-gradient-to-br from-gray-700/80 to-gray-800/80" },
  ];

  const benefits = [
    {
      icon: <Feather className="w-6 h-6" />,
      title: "Handcrafted, Not Automated",
      desc: "Every page is personally designed by our creative team — no templates, no AI-generated filler. Your story gets the attention it deserves.",
      size: "large",
    },
    {
      icon: <Gem className="w-6 h-6" />,
      title: "Luxury Editorial Quality",
      desc: "From typography to layout, each page is built with the same care as a high-end magazine feature.",
      size: "small",
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Lifetime Access",
      desc: "Your page never expires. No subscription fees, no hidden charges. Pay once, and it's yours — forever.",
      size: "small",
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Complete Privacy Control",
      desc: "Password-protect it, keep it private, or share it publicly. Your story, your rules.",
      size: "small",
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: "Emotional Impact Guaranteed",
      desc: "Every element is chosen to make your loved one feel truly seen.",
      size: "small",
    },
    {
      icon: <Star className="w-6 h-6" />,
      title: "Dedicated Support",
      desc: "From your first message to the final reveal, a real human guides you through every step.",
      size: "small",
    },
  ];

  const publishingOptions = [
    {
      type: "Private",
      icon: <Lock className="w-8 h-8" />,
      title: "Just For You Two",
      desc: "An intimate digital space that only you and your loved one can access. Password-protected and invisible to the world.",
      features: ["Password-protected access", "Hidden from search engines", "No public listing", "Direct link sharing only"],
      highlight: "Most Romantic Choice",
      bgClass: "from-amber-900/80 via-amber-950/60 to-black",
      accentClass: "from-amber-500 to-yellow-500",
      mockupGradient: "from-amber-900/40 to-black/60",
    },
    {
      type: "Public",
      icon: <Globe className="w-8 h-8" />,
      title: "Share With The World",
      desc: "A beautiful public page that can be discovered by anyone. Your story becomes part of LoveVerse's collection.",
      features: ["Discoverable by others", "Featured in collections", "Social media ready", "Inspires other couples"],
      highlight: "Most Inspiring Choice",
      bgClass: "from-pink-600 to-rose-700",
      accentClass: "from-pink-500 to-rose-500",
      mockupGradient: "from-pink-600/40 to-rose-700/40",
    },
  ];

  const publishingSteps = [
    { step: "01", title: "Reach Out", desc: "Message us on Instagram or email. Tell us who this is for and what you're celebrating.", icon: <Mail className="w-5 h-5" /> },
    { step: "02", title: "Share Your Story", desc: "Send your photos, videos, messages, and any special requests.", icon: <Heart className="w-5 h-5" /> },
    { step: "03", title: "We Design", desc: "Our creative team transforms your memories into a stunning, personalized LoveVerse page.", icon: <Palette className="w-5 h-5" /> },
    { step: "04", title: "You Review", desc: "We share a preview. You can request changes until it's perfect.", icon: <Eye className="w-5 h-5" /> },
    { step: "05", title: "Surprise & Publish", desc: "We publish it forever — then you reveal it to your loved one.", icon: <Sparkles className="w-5 h-5" /> },
  ];

  const showcaseItems = [
    { title: "A Sunset Proposal in Santorini", type: "Proposal", image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=800&auto=format&fit=crop", gradient: "from-amber-500 to-orange-500", features: ["Ring Animation", "Love Timeline", "Background Music"] },
    { title: "10 Years of Togetherness", type: "Anniversary", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1783669176/resized_pexels-tara-winstead-7723718_iwn9rg.webp", gradient: "from-rose-500 to-pink-500", features: ["Photo Gallery", "Love Story", "Timeline"] },
    { title: "A Surprise 30th Birthday", type: "Birthday", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1783669176/resized_pexels-nietjuhart-25956380_oaya0o.webp", gradient: "from-violet-500 to-fuchsia-500", features: ["Confetti", "Balloon Animation", "Music"] },
    { title: "A Love Letter She'll Never Forget", type: "Secret Message", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781812029/resized_patrick-nguyen-Q5ZHf3jOW0c-unsplash_xfr82i.webp", gradient: "from-pink-500 to-rose-500", features: ["Password Protected", "Countdown Unlock", "Floating Hearts"] },
    { title: "From Rome to New York", type: "Love Letter", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1783669176/resized_pexels-dreamcatchlight-30410628_llkajw.webp", gradient: "from-blue-500 to-indigo-500", features: ["Cinematic Design", "Video Message", "Custom Theme"] },
    { title: "Our Year of Adventures", type: "Memory Album", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1783669177/resized_pexels-natalia-kretinina-2535850-6024437_xmdwqs.webp", gradient: "from-emerald-500 to-teal-500", features: ["Luxury Gallery", "Polaroid Cards", "HD Photos"] },
  ];

  return (
    <main className="relative overflow-hidden bg-[#0a0a1a] min-h-screen">
      {/* ─── Cursor Spotlight ──────────────────────────────────────────── */}
      <CursorSpotlight />

      {/* ─── Noise Texture ─────────────────────────────────────────────── */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-50" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")" }} />

      {/* ─── Global Background Effects ─────────────────────────────────── */}
      <AuroraBackground />
      <SparkleParticles />
      <AnimatedBlob className="w-[500px] h-[500px] bg-pink-400 -top-40 -left-40" />
      <AnimatedBlob className="w-[400px] h-[400px] bg-purple-400 top-1/2 -right-32" />
      <AnimatedBlob className="w-[350px] h-[350px] bg-blue-400 -bottom-20 left-1/3" />
      <FloatingHearts />

      {/* ════════════════════════════════════════════════════════════════════
          HERO
         ════════════════════════════════════════════════════════════════════ */}
      <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden">
        <motion.div style={{ opacity: heroOpacity, scale: heroScale }} className="absolute inset-0">
          <SmartImage
            src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1783669176/resized_pexels-tr-n-long-3093985-14839227_zbupij.webp"
            alt="LoveVerse"
            fill
            variant="hero"
            sizes="100vw"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a1a]/80 via-[#0a0a1a]/60 to-[#0a0a1a]/95" />
          <div className="absolute inset-0 bg-gradient-to-r from-pink-900/30 via-transparent to-purple-900/30" />
        </motion.div>

        <motion.div style={{ y: heroY }} className="relative z-10 w-full px-4 sm:px-6 lg:px-10 py-32">
          <div className="max-w-[1400px] mx-auto">
            <div className="grid lg:grid-cols-[1fr_400px] gap-12 lg:gap-20 items-center">
              {/* Left content */}
              <div className="text-center lg:text-left">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-pink-500/30 bg-gradient-to-r from-pink-500/10 to-rose-500/10 backdrop-blur-xl text-pink-300 text-[11px] sm:text-xs font-black tracking-[0.2em] uppercase shadow-lg shadow-pink-500/10 mb-8"
                >
                  <Sparkles className="w-4 h-4 text-pink-400" />
                  <span className="bg-gradient-to-r from-pink-300 to-rose-300 bg-clip-text text-transparent">Welcome to LoveVerse</span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className={`${playfair.className} text-[clamp(2.5rem,9vw,6.5rem)] leading-[0.9] tracking-[-0.04em] text-white`}
                >
                  Where Your
                  <br />
                  <span className="bg-gradient-to-r from-pink-400 via-rose-400 to-purple-400 bg-clip-text text-transparent">
                    Love Story Lives
                  </span>
                  <br />
                  Forever
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className={`${cormorant.className} max-w-[1200px] text-[18px] sm:text-[24px] lg:text-[28px] leading-[1.6] text-gray-400 italic font-light`}
                >
                  We transform your most cherished moments into stunning, permanent digital pages — beautifully designed, deeply personal, and published for eternity.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  className="mt-10 flex flex-col sm:flex-row items-center lg:items-start gap-4"
                >
                  <Link
                    href="/contact"
                    className="group inline-flex h-[56px] sm:h-[64px] items-center justify-center rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-pink-500 px-10 text-base font-semibold text-white shadow-xl shadow-pink-500/20 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-pink-500/30"
                  >
                    <span>Begin Your Story</span>
                    <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                  <Link
                    href="#how-it-works"
                    className="group inline-flex h-[56px] sm:h-[64px] items-center justify-center rounded-full border-2 border-white/10 bg-white/5 backdrop-blur-sm px-10 text-base font-semibold text-white transition-all duration-300 hover:bg-white/10 hover:border-white/20"
                  >
                    <span>Discover More</span>
                    <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.8 }}
                  className="mt-12 sm:mt-16 flex flex-wrap gap-6 sm:gap-10 justify-center lg:justify-start"
                >
                  <div className="text-center lg:text-left">
                    <p className="text-3xl sm:text-[42px] font-black text-white tracking-[-0.03em]"><AnimatedCounter end={1000} suffix="+" duration={2} /></p>
                    <p className="text-gray-500 text-xs sm:text-sm font-medium mt-1">Pages Created</p>
                  </div>
                  <div className="text-center lg:text-left">
                    <p className="text-3xl sm:text-[42px] font-black text-white tracking-[-0.03em]"><AnimatedCounter end={50} suffix="+" duration={2} /></p>
                    <p className="text-gray-500 text-xs sm:text-sm font-medium mt-1">Templates</p>
                  </div>
                  <div className="text-center lg:text-left">
                    <p className="text-3xl sm:text-[42px] font-black text-white tracking-[-0.03em]">Global</p>
                    <p className="text-gray-500 text-xs sm:text-sm font-medium mt-1">Couples Served</p>
                  </div>
                </motion.div>
              </div>

              {/* Right - Floating Page Preview */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, delay: 0.5 }}
                className="hidden lg:block"
              >
                <FloatingPagePreview />
              </motion.div>
            </div>
          </div>
        </motion.div>

        <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10" animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }}>
          <svg className="w-6 h-6 text-white/30" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
        </motion.div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          WHY LOVERSE EXISTS
         ════════════════════════════════════════════════════════════════════ */}
      <section className="relative px-4 sm:px-6 lg:px-10 py-28">
        <div className="max-w-[1200px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-20 items-center"
          >
            <div>
              <div className="relative rounded-[24px] sm:rounded-[32px] overflow-hidden bg-gradient-to-br from-gray-900/80 to-gray-950/80 border border-white/5 p-8 sm:p-12 lg:p-14 shadow-2xl">
                <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-pink-500/10 blur-[40px]" />
                <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full bg-rose-500/10 blur-[30px]" />
                <div className="relative space-y-6">
                  <div className="w-14 h-14 rounded-2xl bg-pink-500/20 flex items-center justify-center">
                    <BookHeart className="w-7 h-7 text-pink-400" />
                  </div>
                  <blockquote className={`${playfair.className} text-white text-[22px] sm:text-[28px] lg:text-[32px] leading-[1.3] tracking-[-0.02em] italic`}>
                    "Every great love story deserves to be preserved — not just in memory, but in a form that can be revisited, felt, and shared across time."
                  </blockquote>
                  <div className="pt-2">
                    <p className="text-white/50 text-sm font-light tracking-wider uppercase">— The LoveVerse Manifesto</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6 sm:space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-pink-500/20 bg-gradient-to-r from-pink-500/5 to-rose-500/5 backdrop-blur-sm text-pink-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.25em] shadow-sm">
                <BookHeart className="w-3.5 h-3.5" />
                Why LoveVerse Exists
              </div>
              <h2 className={`${playfair.className} text-[clamp(1.8rem,5vw,3.8rem)] leading-[0.95] tracking-[-0.03em] text-white`}>
                Because Some Moments
                <span className="block bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent">Deserve More Than a Photo</span>
              </h2>
              <div className="space-y-5 text-gray-400 text-[15px] sm:text-[18px] leading-[1.8]">
                <p>
                  In a world where moments vanish into scrolling feeds and crowded camera rolls, LoveVerse was created to give your most precious memories a permanent home.
                </p>
                <p>
                  A photo captures a second. A video captures a minute. But a LoveVerse page captures the <strong className="text-white">full emotional landscape</strong> of your story — the words, the images, the music, the feeling of being there again.
                </p>
                <p>
                  The moments that define your relationships — the proposal, the anniversary, the quiet gesture of love — should never be buried in an archive. They deserve to be <strong className="text-white">displayed, celebrated, and revisited</strong> for a lifetime.
                </p>
              </div>
              <div className="flex items-start gap-4 p-5 sm:p-6 rounded-2xl bg-pink-500/5 border border-pink-500/10">
                <Heart className="w-5 h-5 text-pink-400 mt-0.5 flex-shrink-0" />
                <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
                  <span className="font-semibold text-white">Memory is fragile.</span> Pages fade, phones break, cloud accounts get forgotten. LoveVerse is your insurance against forgetting — a beautiful, permanent archive of what matters most.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          WHAT WE CREATE — Premium Preview Cards
         ════════════════════════════════════════════════════════════════════ */}
      <section className="relative px-4 sm:px-6 lg:px-10 py-28">
        <div className="max-w-[1200px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-pink-500/20 bg-gradient-to-r from-pink-500/5 to-rose-500/5 backdrop-blur-sm text-pink-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.25em] mb-6 shadow-sm">
              <Heart className="w-3.5 h-3.5" />
              What We Create
            </div>
            <h2 className={`${playfair.className} text-[clamp(1.8rem,5vw,3.8rem)] leading-[0.95] tracking-[-0.03em] text-white max-w-[1100px] mx-auto`}>
              Every Kind of Love
              <span className="block bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent">Deserves a Page</span>
            </h2>
            <p className={`${cormorant.className} mt-4 text-white/50 text-[18px] sm:text-[22px] leading-[1.6] max-w-[1200px] mx-auto italic font-light`}>
              From grand gestures to quiet moments — we honor them all with the same dedication.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
            {/* Love */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="group relative rounded-[20px] sm:rounded-[28px] overflow-hidden bg-gradient-to-br from-white/[0.06] to-white/[0.02] border border-white/10 transition-all duration-500 hover:bg-white/[0.08] hover:border-pink-500/30 hover:shadow-2xl hover:shadow-pink-500/10"
            >
              {/* Mini page preview */}
              <div className="relative h-40 sm:h-48 overflow-hidden">
                <SmartImage
                  src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1782022180/resized_micheal-johnson-654f45kX5_w-unsplash_kopyrg.webp"
                  alt="Love"
                  fill
                  variant="card"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-[1200ms]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent" />
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-pink-500/80 text-white text-[8px] font-black tracking-[0.15em] uppercase shadow-lg">
                  Featured
                </div>
              </div>
              <div className="p-6 sm:p-7">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-500/20 to-pink-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-500">
                  <Heart className="w-6 h-6 text-pink-400" />
                </div>
                <h3 className={`${playfair.className} text-white text-[24px] sm:text-[28px] leading-[1.1] tracking-[-0.02em] mb-3`}>Love</h3>
                <p className="text-white/50 text-sm leading-relaxed mb-4">
                  Proposals, love letters, anniversary tributes, romantic surprises. The moments that make your partner's heart skip a beat.
                </p>
                <div className="flex flex-wrap gap-2">
                  {["Proposals", "Anniversaries", "Love Letters", "Romantic Surprises"].map((tag) => (
                    <span key={tag} className="px-3 py-1 rounded-full bg-white/5 text-white/40 text-[10px] font-medium tracking-wide uppercase">{tag}</span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Celebrations */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="group relative rounded-[20px] sm:rounded-[28px] overflow-hidden bg-gradient-to-br from-white/[0.06] to-white/[0.02] border border-white/10 transition-all duration-500 hover:bg-white/[0.08] hover:border-amber-400/30 hover:shadow-2xl hover:shadow-amber-500/10"
            >
              <div className="relative h-40 sm:h-48 overflow-hidden">
                <SmartImage
                  src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1782022181/resized_nainoa-shizuru-NcdG9mK3PBY-unsplash_l8l304.webp"
                  alt="Celebrations"
                  fill
                  variant="card"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-[1200ms]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent" />
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-amber-500/80 text-white text-[8px] font-black tracking-[0.15em] uppercase shadow-lg">
                  Trending
                </div>
              </div>
              <div className="p-6 sm:p-7">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400/20 to-amber-400/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-500">
                  <Star className="w-6 h-6 text-amber-400" />
                </div>
                <h3 className={`${playfair.className} text-white text-[24px] sm:text-[28px] leading-[1.1] tracking-[-0.02em] mb-3`}>Celebrations</h3>
                <p className="text-white/50 text-sm leading-relaxed mb-4">
                  Birthdays, milestone achievements, wedding celebrations, and every joyful milestone. Because the people you love deserve to feel celebrated in style.
                </p>
                <div className="flex flex-wrap gap-2">
                  {["Birthdays", "Weddings", "Milestones", "Achievements"].map((tag) => (
                    <span key={tag} className="px-3 py-1 rounded-full bg-white/5 text-white/40 text-[10px] font-medium tracking-wide uppercase">{tag}</span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Memories */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="group relative rounded-[20px] sm:rounded-[28px] overflow-hidden bg-gradient-to-br from-white/[0.06] to-white/[0.02] border border-white/10 transition-all duration-500 hover:bg-white/[0.08] hover:border-emerald-400/30 hover:shadow-2xl hover:shadow-emerald-500/10"
            >
              <div className="relative h-40 sm:h-48 overflow-hidden">
                <SmartImage
                  src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1783669177/resized_pexels-sanoop-gs-1063291133-20590813_cfue99.webp"
                  alt="Memories"
                  fill
                  variant="card"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-[1200ms]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent" />
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-emerald-500/80 text-white text-[8px] font-black tracking-[0.15em] uppercase shadow-lg">
                  New
                </div>
              </div>
              <div className="p-6 sm:p-7">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-400/20 to-emerald-400/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-500">
                  <Camera className="w-6 h-6 text-emerald-400" />
                </div>
                <h3 className={`${playfair.className} text-white text-[24px] sm:text-[28px] leading-[1.1] tracking-[-0.02em] mb-3`}>Memories</h3>
                <p className="text-white/50 text-sm leading-relaxed mb-4">
                  Tributes to loved ones, family archives, travel diaries, memory lanes. Preserve what matters most and keep it alive for generations to come.
                </p>
                <div className="flex flex-wrap gap-2">
                  {["Tributes", "Family", "Travel", "Legacy"].map((tag) => (
                    <span key={tag} className="px-3 py-1 rounded-full bg-white/5 text-white/40 text-[10px] font-medium tracking-wide uppercase">{tag}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          SHOWCASE PREVIEWS — Browser Mockups
         ════════════════════════════════════════════════════════════════════ */}
      <section className="relative px-4 sm:px-6 lg:px-10 py-28">
        <div className="max-w-[1200px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-pink-500/20 bg-gradient-to-r from-pink-500/5 to-rose-500/5 backdrop-blur-sm text-pink-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.25em] mb-6 shadow-sm">
              <Eye className="w-3.5 h-3.5" />
              Real Published Pages
            </div>
            <h2 className={`${playfair.className} text-[clamp(1.8rem,5vw,3.8rem)] leading-[0.95] tracking-[-0.03em] text-white max-w-[1100px] mx-auto`}>
              See LoveVerse
              <span className="block bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent">In Action</span>
            </h2>
            <p className="mt-4 text-gray-400 text-[15px] sm:text-[18px] max-w-[1100px] mx-auto leading-relaxed">
              Every page is a beautifully designed, permanent destination. Here are real examples of what we create.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {showcaseItems.map((item, index) => (
              <ShowcaseMockup key={item.title} {...item} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          HOW WE TRANSFORM YOUR STORY — Animated Morphing
         ════════════════════════════════════════════════════════════════════ */}
      <section className="relative px-4 sm:px-6 lg:px-10 py-28">
        <div className="max-w-[1200px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-pink-500/20 bg-gradient-to-r from-pink-500/5 to-rose-500/5 backdrop-blur-sm text-pink-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.25em] mb-6 shadow-sm">
              <Sparkles className="w-3.5 h-3.5" />
              How We Transform Your Story
            </div>
            <h2 className={`${playfair.className} text-[clamp(1.8rem,5vw,3.8rem)] leading-[0.95] tracking-[-0.03em] text-white`}>
              From Words to
              <span className="block bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent">Work of Art</span>
            </h2>
            <p className="mt-4 text-gray-400 text-[15px] sm:text-[18px] max-w-[1100px] mx-auto leading-relaxed">
              Your message, photos, and videos pass through our creative studio and emerge as something beautiful, permanent, and deeply personal.
            </p>
          </motion.div>

          <div className="max-w-[1000px] mx-auto">
            {/* Desktop: horizontal with animated connectors */}
            <div className="hidden lg:flex items-center justify-between gap-4">
              {[
                { label: "Your Message", icon: <Pen className="w-6 h-6" />, color: "bg-amber-500/10 text-amber-400 border-amber-500/30 shadow-amber-500/20", desc: "The words only you can write" },
                { label: "LoveVerse Design", icon: <Palette className="w-6 h-6" />, color: "bg-rose-500/10 text-rose-400 border-rose-500/30 shadow-rose-500/20", desc: "Transformed into art" },
                { label: "Premium Page", icon: <Sparkles className="w-6 h-6" />, color: "bg-violet-500/10 text-violet-400 border-violet-500/30 shadow-violet-500/20", desc: "A stunning destination" },
                { label: "Designed to Last", icon: <InfinityIcon className="w-6 h-6" />, color: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30 shadow-emerald-500/20", desc: "Timeless and accessible" },
              ].map((step, index) => (
                <motion.div
                  key={step.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className="flex-1 text-center"
                >
                  <motion.div
                    whileInView={{ scale: [0.8, 1.05, 1] }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: index * 0.15 }}
                    className="relative mx-auto w-20 h-20 rounded-2xl flex items-center justify-center border-2 shadow-lg"
                    style={{
                      borderColor: step.color.includes('amber') ? 'rgba(245,158,11,0.3)' : step.color.includes('rose') ? 'rgba(244,63,94,0.3)' : step.color.includes('violet') ? 'rgba(139,92,246,0.3)' : 'rgba(16,185,129,0.3)',
                      background: step.color.includes('amber') ? 'rgba(245,158,11,0.1)' : step.color.includes('rose') ? 'rgba(244,63,94,0.1)' : step.color.includes('violet') ? 'rgba(139,92,246,0.1)' : 'rgba(16,185,129,0.1)',
                    }}
                  >
                    <span className={step.color.includes('amber') ? 'text-amber-400' : step.color.includes('rose') ? 'text-rose-400' : step.color.includes('violet') ? 'text-violet-400' : 'text-emerald-400'}>
                      {step.icon}
                    </span>
                    {index < 3 && (
                      <motion.div
                        animate={{ x: [0, 4, 0] }}
                        transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                        className="absolute -right-[calc(50%+28px)] top-1/2 -translate-y-1/2"
                      >
                        <ArrowRight className="w-5 h-5 text-pink-500/40" />
                      </motion.div>
                    )}
                  </motion.div>
                  <p className={`mt-4 ${playfair.className} text-white text-lg font-semibold`}>{step.label}</p>
                  <p className="text-gray-500 text-xs mt-1 max-w-[140px] mx-auto">{step.desc}</p>
                </motion.div>
              ))}
            </div>

            {/* Mobile/tablet: vertical with animated connectors */}
            <div className="lg:hidden space-y-6">
              {[
                { label: "Your Message", icon: <Pen className="w-6 h-6" />, desc: "The words only you can write", color: "text-amber-400 border-amber-500/30 bg-amber-500/10" },
                { label: "LoveVerse Design", icon: <Palette className="w-6 h-6" />, desc: "Transformed into art by our designers", color: "text-rose-400 border-rose-500/30 bg-rose-500/10" },
                { label: "Premium Page", icon: <Sparkles className="w-6 h-6" />, desc: "A stunning digital destination", color: "text-violet-400 border-violet-500/30 bg-violet-500/10" },
                { label: "Designed to Last", icon: <InfinityIcon className="w-6 h-6" />, desc: "Timeless and always accessible", color: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10" },
              ].map((step, index) => (
                <motion.div
                  key={step.label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-center gap-5 group"
                >
                  <motion.div
                    whileInView={{ scale: [0.9, 1.05, 1] }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className={`w-14 h-14 rounded-xl flex items-center justify-center border-2 ${step.color} shadow-md transition-all duration-300 group-hover:scale-105`}
                  >
                    {step.icon}
                  </motion.div>
                  <div className="flex-1">
                    <p className={`${playfair.className} text-white font-semibold text-base`}>{step.label}</p>
                    <p className="text-gray-500 text-xs">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Animated indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-12 sm:mt-16 text-center"
            >
              <div className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-pink-500/10 border border-pink-500/20">
                <motion.div className="flex gap-1.5">
                  {[0, 1, 2, 3].map((i) => (
                    <motion.div
                      key={i}
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
                      className="w-2 h-2 rounded-full bg-pink-400"
                    />
                  ))}
                </motion.div>
                <span className="text-pink-300 text-xs font-semibold ml-2">The LoveVerse Transformation</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          WHAT'S INCLUDED — Mini Interface Previews
         ════════════════════════════════════════════════════════════════════ */}
      <section className="relative px-4 sm:px-6 lg:px-10 py-28">
        <div className="max-w-[1200px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-pink-500/20 bg-gradient-to-r from-pink-500/5 to-rose-500/5 backdrop-blur-sm text-pink-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.25em] mb-6 shadow-sm">
              <Gift className="w-3.5 h-3.5" />
              What's Included
            </div>
            <h2 className={`${playfair.className} text-[clamp(1.8rem,5vw,3.8rem)] leading-[0.95] tracking-[-0.03em] text-white max-w-[1100px] mx-auto`}>
              Everything You Need
              <span className="block bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent">In One Beautiful Page</span>
            </h2>
            <p className="mt-4 text-gray-400 text-[15px] sm:text-[18px] max-w-[1100px] mx-auto leading-relaxed">
              Every LoveVerse page comes complete with these features — no hidden upgrades, no tiered pricing.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 max-w-[1100px] mx-auto">
            {whatIsIncluded.map((item, index) => (
              <MiniInterfacePreview key={item.label} {...item} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-10 sm:mt-14 text-center"
          >
            <div className="inline-flex items-center gap-3 px-6 py-3 sm:py-4 rounded-full bg-gradient-to-r from-pink-500/20 to-rose-500/20 border border-pink-500/20 text-white text-sm sm:text-base">
              <Check className="w-4 h-4 text-pink-400" />
              <span className="font-medium">Starting at just ₹349 — a one-time payment. No subscriptions.</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          PUBLIC VS PRIVATE PUBLISHING — Themed Mockups
         ════════════════════════════════════════════════════════════════════ */}
      <section className="relative px-4 sm:px-6 lg:px-10 py-28">
        <div className="max-w-[1200px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-pink-500/20 bg-gradient-to-r from-pink-500/5 to-rose-500/5 backdrop-blur-sm text-pink-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.25em] mb-6 shadow-sm">
              <Shield className="w-3.5 h-3.5" />
              Your Choice
            </div>
            <h2 className={`${playfair.className} text-[clamp(1.8rem,5vw,3.8rem)] leading-[0.95] tracking-[-0.03em] text-white`}>
              Public or Private —
              <span className="block bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent">You Decide</span>
            </h2>
            <p className="mt-4 text-gray-400 text-[15px] sm:text-[18px] max-w-[1100px] mx-auto leading-relaxed">
              Every page you create with LoveVerse can be published the way that feels right to you.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 sm:gap-8 max-w-[1000px] mx-auto">
            {publishingOptions.map((option) => (
              <motion.div
                key={option.type}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="group relative rounded-[24px] sm:rounded-[32px] overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${option.bgClass}`} />
                <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-white/5 blur-[50px]" />
                <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full bg-white/5 blur-[40px]" />

                {/* Mini mockup */}
                <div className="relative px-6 sm:px-8 pt-6 sm:pt-8">
                  <div className="relative rounded-xl overflow-hidden border border-white/10 mb-6 shadow-lg">
                    <div className={`h-24 bg-gradient-to-br ${option.mockupGradient} flex items-center justify-center`}>
                      <div className="text-center">
                        <div className={`text-white font-bold text-lg ${option.type === "Private" ? "text-amber-300" : "text-pink-200"}`}>
                          {option.type === "Private" ? "🔒 Our Secret Page" : "❤️ Our Love Story"}
                        </div>
                        <div className="text-white/40 text-[10px] mt-1">loveverse.com/stories</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="relative px-6 sm:px-8">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm text-white/70 text-[10px] font-semibold uppercase tracking-[0.15em]`}>
                    <Star className="w-3 h-3" />
                    {option.highlight}
                  </span>
                </div>

                <div className="relative p-6 sm:p-8 pt-4">
                  <div className="text-white mb-4">{option.icon}</div>
                  <h3 className={`${playfair.className} text-white text-[28px] sm:text-[34px] leading-[1.1] tracking-[-0.02em] mb-1`}>{option.title}</h3>
                  <p className="text-white/60 text-sm sm:text-base leading-relaxed mt-4">{option.desc}</p>
                  <div className="mt-6 sm:mt-8 space-y-3">
                    {option.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-3">
                        <div className="w-5 h-5 rounded-full bg-white/15 flex items-center justify-center flex-shrink-0">
                          <Check className="w-3 h-3 text-white" />
                        </div>
                        <span className="text-white/70 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-10 sm:mt-14 text-center"
          >
            <p className={`${cormorant.className} text-gray-500 text-[17px] sm:text-[20px] italic font-light`}>
              "The most intimate stories can stay between you two. The most inspiring ones can change the world."
            </p>
          </motion.div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          WHY THOUSANDS CHOOSE LOVERSE — Editorial Layout
         ════════════════════════════════════════════════════════════════════ */}
      <section className="relative px-4 sm:px-6 lg:px-10 py-28">
        <div className="max-w-[1200px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-pink-500/20 bg-gradient-to-r from-pink-500/5 to-rose-500/5 backdrop-blur-sm text-pink-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.25em] mb-6 shadow-sm">
              <Heart className="w-3.5 h-3.5" />
              Why Thousands Choose LoveVerse
            </div>
            <h2 className={`${playfair.className} text-[clamp(1.8rem,5vw,3.8rem)] leading-[0.95] tracking-[-0.03em] text-white max-w-[1100px] mx-auto`}>
              Crafted With Love.
              <span className="block bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent">Built to Last.</span>
            </h2>
            <p className="mt-4 text-white/40 text-[15px] sm:text-[18px] max-w-[1100px] mx-auto leading-relaxed">
              Here's why people trust us with their most precious stories.
            </p>
          </motion.div>

          {/* Editorial mixed layout */}
          <div className="max-w-[1100px] mx-auto space-y-5">
            {/* Large feature card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="group relative rounded-[24px] bg-gradient-to-br from-pink-500/10 via-transparent to-rose-500/5 border border-white/[0.06] p-8 sm:p-10 transition-all duration-500 hover:bg-white/[0.07] hover:border-white/[0.10] overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500/5 via-transparent to-rose-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="relative flex items-start gap-6 flex-col sm:flex-row">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-pink-500/20 to-rose-500/20 flex items-center justify-center text-pink-400 flex-shrink-0">
                  <Feather className="w-7 h-7" />
                </div>
                <div className="flex-1">
                  <h3 className="text-white font-bold text-xl sm:text-2xl mb-3">Handcrafted, Not Automated</h3>
                  <p className="text-white/40 text-sm sm:text-base leading-relaxed max-w-6xl">
                    Every page is personally designed by our creative team — no templates, no AI-generated filler. Your story gets the attention it deserves.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Two-column split */}
            <div className="grid sm:grid-cols-2 gap-5">
              {benefits.slice(1, 3).map((benefit) => (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="group relative rounded-[20px] bg-white/[0.04] border border-white/[0.06] p-6 sm:p-8 transition-all duration-300 hover:bg-white/[0.07] hover:border-white/[0.10]"
                >
                  <div className="w-11 h-11 rounded-xl bg-white/5 flex items-center justify-center text-white/70 mb-5 group-hover:text-pink-400 group-hover:bg-pink-500/10 transition-all duration-300">
                    {benefit.icon}
                  </div>
                  <h3 className="text-white font-bold text-base sm:text-lg mb-2">{benefit.title}</h3>
                  <p className="text-white/40 text-sm sm:text-[14px] leading-relaxed">{benefit.desc}</p>
                </motion.div>
              ))}
            </div>

            {/* Three-column grid */}
            <div className="grid sm:grid-cols-3 gap-5">
              {benefits.slice(3).map((benefit) => (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="group relative rounded-[20px] bg-white/[0.04] border border-white/[0.06] p-6 sm:p-8 transition-all duration-300 hover:bg-white/[0.07] hover:border-white/[0.10]"
                >
                  <div className="w-11 h-11 rounded-xl bg-white/5 flex items-center justify-center text-white/70 mb-5 group-hover:text-pink-400 group-hover:bg-pink-500/10 transition-all duration-300">
                    {benefit.icon}
                  </div>
                  <h3 className="text-white font-bold text-base sm:text-lg mb-2">{benefit.title}</h3>
                  <p className="text-white/40 text-sm sm:text-[14px] leading-relaxed">{benefit.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          SIMPLIFIED PUBLISHING PROCESS — 5 STEPS with Animated Connectors
         ════════════════════════════════════════════════════════════════════ */}
      <section id="how-it-works" className="relative px-4 sm:px-6 lg:px-10 py-28">
        <div className="max-w-[1200px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-pink-500/20 bg-gradient-to-r from-pink-500/5 to-rose-500/5 backdrop-blur-sm text-pink-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.25em] mb-6 shadow-sm">
              <Compass className="w-3.5 h-3.5" />
              How It Works
            </div>
            <h2 className={`${playfair.className} text-[clamp(1.8rem,5vw,3.8rem)] leading-[0.95] tracking-[-0.03em] text-white`}>
              From Idea to
              <span className="block bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent">Unforgettable Moment</span>
            </h2>
            <p className="mt-4 text-gray-400 text-[15px] sm:text-[18px] max-w-[1100px] mx-auto leading-relaxed">
              Getting your LoveVerse page is simpler than you think. Just five steps from start to surprise.
            </p>
          </motion.div>

          <div className="max-w-[900px] mx-auto">
            {publishingSteps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex gap-5 sm:gap-8 pb-10 sm:pb-12 relative last:pb-0"
              >
                {/* Animated glowing connector line */}
                {index < publishingSteps.length - 1 && (
                  <motion.div
                    initial={{ height: 0 }}
                    whileInView={{ height: "100%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, delay: index * 0.2 }}
                    className="absolute left-[30px] sm:left-[38px] top-[68px] bottom-0 w-[2px] bg-gradient-to-b from-pink-500 via-pink-500/50 to-pink-500/5"
                    style={{ boxShadow: "0 0 8px rgba(236,72,153,0.3)" }}
                  />
                )}
                <div className="relative flex-shrink-0">
                  <motion.div
                    whileInView={{ scale: [0.8, 1.1, 1] }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="w-14 h-14 sm:w-[76px] sm:h-[76px] rounded-full bg-gradient-to-br from-pink-500 to-rose-500 text-white flex items-center justify-center font-black text-lg sm:text-2xl shadow-lg shadow-pink-500/20"
                  >
                    <span className="sm:hidden">{step.icon}</span>
                    <span className="hidden sm:block">{step.step}</span>
                  </motion.div>
                </div>
                <div className="flex-1 pt-2 sm:pt-3">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="sm:hidden text-pink-400 font-black text-sm">{step.step}</span>
                    <h3 className={`${playfair.className} text-white text-[20px] sm:text-[26px] leading-[1.1] tracking-[-0.01em]`}>{step.title}</h3>
                  </div>
                  <p className="text-gray-400 text-sm sm:text-base leading-relaxed max-w-[500px]">{step.desc}</p>
                </div>
                <div className="hidden sm:flex items-center justify-center w-12 h-12 rounded-xl bg-pink-500/10 border border-pink-500/20 text-pink-400 flex-shrink-0 mt-2">
                  {step.icon}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          EMOTIONAL CLOSING CTA
         ════════════════════════════════════════════════════════════════════ */}
      <section className="relative px-4 sm:px-6 lg:px-10 py-32">
        <div className="max-w-[1200px] mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative overflow-hidden rounded-[48px] bg-gradient-to-br from-gray-900 via-gray-950 to-[#0a0a1a] border border-white/5 p-10 sm:p-16 lg:p-24 text-center"
          >
            <div className="absolute inset-0">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gradient-to-r from-pink-500/10 via-rose-500/10 to-purple-500/10 blur-[120px] rounded-full" />
              <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-r from-blue-500/5 to-indigo-500/5 blur-[100px] rounded-full" />
            </div>
            <div className="absolute top-10 right-[15%] opacity-20"><Heart className="w-6 h-6 text-pink-400" /></div>
            <div className="absolute bottom-10 left-[10%] opacity-15"><Heart className="w-4 h-4 text-pink-400" /></div>

            <div className="relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-pink-500/20 bg-gradient-to-r from-pink-500/5 to-rose-500/5 backdrop-blur-sm text-pink-300 text-[11px] sm:text-xs font-black uppercase tracking-[0.2em] mb-8"
              >
                <Sparkles className="w-4 h-4" />
                Start Your Journey
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className={`${playfair.className} text-[clamp(2rem,6vw,4.5rem)] leading-[0.92] tracking-[-0.04em] text-white`}
              >
                Your Story Deserves
                <span className="block bg-gradient-to-r from-pink-400 via-rose-400 to-purple-400 bg-clip-text text-transparent">To Be Told</span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className={`${cormorant.className} max-w-[650px] mx-auto mt-6 sm:mt-8 text-white/50 text-[18px] sm:text-[24px] leading-[1.6] italic font-light`}
              >
                Not every love story makes it to the movies. But yours can make it to a page — a beautiful, permanent page that your loved one will treasure forever.
              </motion.p>

              {/* Premium statement */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.45 }}
                className="mt-6 mb-10"
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/40 text-xs">
                  <Diamond className="w-3.5 h-3.5 text-pink-400" />
                  <span>Every LoveVerse page is <strong className="text-white/70">handcrafted by real designers</strong>, never generated from a template.</span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
              >
                <Link
                  href="/contact"
                  className="group inline-flex h-[56px] sm:h-[64px] items-center justify-center rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-pink-500 px-10 text-base font-semibold text-white shadow-xl shadow-pink-500/20 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-pink-500/30"
                >
                  <Mail className="w-4 h-4 mr-2.5" />
                  <span>Tell Us Your Story</span>
                  <ArrowRight className="w-4 h-4 ml-2.5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>

                <a
                  href="https://www.instagram.com/myloveverseofficial/"
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex h-[56px] sm:h-[64px] items-center justify-center rounded-full border-2 border-white/15 px-8 text-sm font-semibold text-white/70 transition-all duration-300 hover:border-white/30 hover:text-white"
                >
                  <FaInstagram className="w-4 h-4 mr-2" />
                  <span>@myloveverseofficial</span>
                </a>
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.7 }}
                className="mt-10 sm:mt-14 text-white/20 text-xs sm:text-sm max-w-[500px] mx-auto leading-relaxed"
              >
                One conversation is all it takes. Message us today and let's create something beautiful together.
              </motion.p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          PREMIUM LUXURY FOOTER
         ════════════════════════════════════════════════════════════════════ */}
      <footer className="relative border-t border-white/5 px-4 sm:px-6 lg:px-10 pt-16 sm:pt-20 pb-10">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-12 pb-12 sm:pb-16 border-b border-white/5">
            {/* Brand */}
            <div className="sm:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center">
                  <Heart className="w-5 h-5 text-white" />
                </div>
                <span className={`${playfair.className} text-white text-xl font-bold`}>LoveVerse</span>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
                We transform your most cherished moments into stunning, permanent digital pages — beautifully designed, deeply personal, and published for a lifetime.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-bold text-sm uppercase tracking-[0.15em] mb-5">Quick Links</h4>
              <ul className="space-y-3">
                <li><Link href="/contact" className="text-gray-500 text-sm hover:text-pink-400 transition-colors">Contact Us</Link></li>
                <li><a href="https://www.instagram.com/myloveverseofficial/" target="_blank" rel="noreferrer" className="text-gray-500 text-sm hover:text-pink-400 transition-colors flex items-center gap-2"><FaInstagram className="w-3.5 h-3.5" /> Instagram</a></li>
                <li><a href="mailto:loveverse.support@gmail.com" className="text-gray-500 text-sm hover:text-pink-400 transition-colors">Email Us</a></li>
              </ul>
            </div>

            {/* What We Create */}
            <div>
              <h4 className="text-white font-bold text-sm uppercase tracking-[0.15em] mb-5">What We Create</h4>
              <ul className="space-y-3">
                <li><Link href="/contact" className="text-gray-500 text-sm hover:text-pink-400 transition-colors">Proposal Pages</Link></li>
                <li><Link href="/contact" className="text-gray-500 text-sm hover:text-pink-400 transition-colors">Anniversary Stories</Link></li>
                <li><Link href="/contact" className="text-gray-500 text-sm hover:text-pink-400 transition-colors">Birthday Wishes</Link></li>
                <li><Link href="/contact" className="text-gray-500 text-sm hover:text-pink-400 transition-colors">Secret Messages</Link></li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="text-white font-bold text-sm uppercase tracking-[0.15em] mb-5">Legal</h4>
              <ul className="space-y-3">
                <li><Link href="/privacy-policy" className="text-gray-500 text-sm hover:text-pink-400 transition-colors">Privacy Policy</Link></li>
                <li><Link href="/terms-and-conditions" className="text-gray-500 text-sm hover:text-pink-400 transition-colors">Terms of Service</Link></li>
                <li><Link href="/disclaimer" className="text-gray-500 text-sm hover:text-pink-400 transition-colors">Disclaimer</Link></li>
                <li><Link href="/faq" className="text-gray-500 text-sm hover:text-pink-400 transition-colors">FAQ</Link></li>
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-gray-600 text-xs">
              © {new Date().getFullYear()} LoveVerse. All rights reserved.
            </p>
            <p className="text-gray-600 text-xs flex items-center gap-1">
              Crafted with <Heart className="inline text-pink-500 w-3 h-3" /> by LoveVerse
            </p>
          </div>
        </div>
      </footer>

      {/* ─── Sticky Floating CTA (mobile) ──────────────────────────────── */}
      <AnimatePresence>
        {showStickyCta && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-gradient-to-t from-[#0a0a1a] via-[#0a0a1a]/95 to-transparent lg:hidden"
          >
            <Link
              href="/contact"
              className="flex items-center justify-center gap-3 w-full h-[56px] rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-pink-500 text-white font-bold text-sm shadow-xl shadow-pink-500/20"
            >
              <Pen className="w-4 h-4" />
              <span>Begin Your Story</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
