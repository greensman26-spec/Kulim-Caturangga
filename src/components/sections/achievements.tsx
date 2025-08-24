"use client";
import React from "react";
import { motion } from "framer-motion";

const testimonials1 = [
  {
    text: "Kulim Caturangga's advanced tactics course was a game-changer. I'm seeing combinations I never would have before and my tournament results have skyrocketed.",
    image: "https://placehold.co/80x80.png",
    name: "Elena Petrova",
    role: "FIDE Master",
    "data-ai-hint": "person avatar",
  },
  {
    text: "I was stuck at a 1400 rating for years. The personalized coaching helped me identify my weaknesses and now I'm consistently playing above 1600.",
    image: "https://placehold.co/80x80.png",
    name: "Johnathan Lee",
    role: "Club Player",
    "data-ai-hint": "person avatar",
  },
  {
    text: "The 'Beginner's Gambit' course was perfect for my son. He went from knowing only the rules to beating me in just a few weeks! Highly recommended.",
    image: "https://placehold.co/80x80.png",
    name: "Samantha Davies",
    role: "Parent",
    "data-ai-hint": "person avatar",
  },
];

const testimonials2 = [
  {
    text: "The endgame mastery class is worth its weight in gold. The instructor breaks down complex concepts into simple, actionable principles.",
    image: "https://placehold.co/80x80.png",
    name: "Marcus Williams",
    role: "Competitive Player",
    "data-ai-hint": "person avatar",
  },
  {
    text: "As a casual player, I just wanted to understand strategy better. The intermediate course was accessible, fun, and made me appreciate the beauty of chess so much more.",
    image: "https://placehold.co/80x80.png",
    name: "Aisha Khan",
    role: "Enthusiast",
    "data-ai-hint": "person avatar",
  },
  {
    text: "The quality of instruction is top-tier. It's like having a Grandmaster analyze your games and tell you exactly what you need to work on.",
    image: "https://placehold.co/80x80.png",
    name: "David Chen",
    role: "Amateur Player",
    "data-ai-hint": "person avatar",
  },
];

export const TestimonialsColumn = (props: {
  className?: string;
  testimonials: typeof testimonials1;
  duration?: number;
}) => {
  return (
    <div className={props.className}>
      <motion.div
        animate={{
          translateY: "-50%",
        }}
        transition={{
          duration: props.duration || 10,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
        className="flex flex-col gap-6 pb-6"
      >
        {[
          ...new Array(2).fill(0).map((_, index) => (
            <React.Fragment key={index}>
              {props.testimonials.map(({ text, image, name, role }, i) => (
                <div className="p-10 rounded-3xl border bg-background/50 shadow-lg shadow-primary/10 max-w-xs w-full" key={i}>
                  <div>{text}</div>
                  <div className="flex items-center gap-2 mt-5">
                    <img
                      width={40}
                      height={40}
                      src={image}
                      alt={name}
                      className="h-10 w-10 rounded-full"
                    />
                    <div className="flex flex-col">
                      <div className="font-medium tracking-tight leading-5">{name}</div>
                      <div className="leading-5 opacity-60 tracking-tight">{role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </React.Fragment>
          )),
        ]}
      </motion.div>
    </div>
  );
};

export default function Achievements() {
  return (
    <section className="py-12 sm:py-20 lg:py-24 bg-gradient-to-r from-gray-200 to-white dark:from-gray-900 dark:to-gray-800 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-baskerville text-foreground">
            Don't Just Take Our Word For It
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Our students have seen real results. Here's what they have to say about their journey with Kulim Caturangga.
          </p>
        </div>
        <div className="relative h-[550px] [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]">
            <div className="absolute w-full h-full flex items-center justify-center gap-6">
                <TestimonialsColumn
                    testimonials={testimonials1}
                    duration={25}
                />
                <TestimonialsColumn
                    className="hidden md:block"
                    testimonials={testimonials2}
                    duration={30}
                />
            </div>
        </div>
      </div>
    </section>
  );
}
