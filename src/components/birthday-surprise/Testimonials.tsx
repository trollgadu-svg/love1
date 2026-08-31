"use client";

import { motion } from "framer-motion";
import { Star, BadgeCheck, Heart } from "lucide-react";

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "Surprise for his wife",
    initials: "RS",
    color: "bg-pink-500",
    quote:
      "I created a digital birthday surprise for my wife's 30th birthday. She cried when she saw the memory timeline and the letter. She said it was the most beautiful gift she's ever received. Worth every penny.",
    rating: 5,
  },
  {
    name: "Priya Patel",
    role: "Surprise for her boyfriend",
    initials: "PP",
    color: "bg-purple-500",
    quote:
      "My boyfriend is in another country for work. This virtual birthday surprise made him feel like I was right there with him. The countdown and video messages from his friends were perfect.",
    rating: 5,
  },
  {
    name: "Arjun Mehta",
    role: "Surprise for his girlfriend",
    initials: "AM",
    color: "bg-rose-500",
    quote:
      "I'm not good with words, but the birthday letter template helped me say everything I've always felt. She rewatches her surprise every week. It's become our special thing.",
    rating: 5,
  },
  {
    name: "Ananya Iyer",
    role: "Surprise for her best friend",
    initials: "AI",
    color: "bg-amber-500",
    quote:
      "We've been best friends for 15 years. This was the first time I actually made her cry tears of joy. The guest wishes feature let all our friends join in. Absolutely magical.",
    rating: 5,
  },
  {
    name: "Vikram Singh",
    role: "Surprise for his parents",
    initials: "VS",
    color: "bg-emerald-500",
    quote:
      "My parents live in a different city. I created a luxury birthday surprise website for my mom's 60th. The video messages from the whole family made her feel so loved. Thank you!",
    rating: 5,
  },
  {
    name: "Sneha Reddy",
    role: "Surprise for her sister",
    initials: "SR",
    color: "bg-indigo-500",
    quote:
      "My sister is studying abroad. This online birthday surprise bridged the distance completely. The confetti reveal made her scream with joy at 2 AM her time. Worth it!",
    rating: 5,
  },
];

function Stars() {
  return (
    <div className="flex gap-1" aria-label="5 out of 5 stars">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section
      className="relative overflow-hidden px-4 py-24 sm:px-6 sm:py-32"
      aria-label="Customer Testimonials"
    >
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute top-0 right-0 h-[400px] w-[400px] rounded-full bg-[#E91E63]/10 blur-[120px]" />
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
            Real Stories, Real Tears of Joy
          </p>
          <h2 className="font-playfair text-3xl font-bold text-white sm:text-5xl">
            Loved by Hearts Everywhere
          </h2>
          <p className="luxury-serif mt-6 text-lg text-white/70">
            Thousands of people have turned birthdays into unforgettable
            moments. Here's what they say about the experience.
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: (index % 3) * 0.1 }}
              className="card-lift glass-premium flex flex-col rounded-3xl p-6 sm:p-8"
            >
              <div className="flex items-center justify-between">
                <Stars />
                <BadgeCheck className="h-5 w-5 text-emerald-400" />
              </div>
              <p className="luxury-serif mt-5 flex-1 text-base leading-relaxed text-white/80">
                "{testimonial.quote}"
              </p>
              <div className="mt-6 flex items-center gap-3">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-full ${testimonial.color} font-semibold text-white`}
                >
                  {testimonial.initials}
                </div>
                <div>
                  <p className="flex items-center gap-1 text-sm font-semibold text-white">
                    {testimonial.name}
                    <BadgeCheck className="h-4 w-4 text-emerald-400" />
                  </p>
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-white/50">
                    <Heart className="h-3 w-3 text-pink-400" />
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}