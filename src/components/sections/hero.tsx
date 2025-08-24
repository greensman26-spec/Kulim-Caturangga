
'use client';

import Link from 'next/link';
import Image from 'next/image';
import BlurText from '@/components/blur-text';
import { WhiteLogo } from '../logo';
import { AnimatedButton } from '../ui/animated-button';
import TextRotate from '../ui/text-rotate';

export default function Hero() {
  return (
    <div className="relative pt-36 pb-12 bg-black xl:pt-48 sm:pb-16 lg:pb-32 xl:pb-48 2xl:pb-56">
      <div className="absolute inset-0">
        <Image
          width={1920}
          height={1080}
          quality={100}
          className="object-cover w-full h-full object-center"
          src="/a46759ea-22ef-41f5-a424-043cb1251ec6.png"
          alt="Chess board background"
          data-ai-hint="chess board"
        />
        <div className="absolute inset-0 bg-black/35"></div>
      </div>

      <div className="relative">
        <div className="px-6 mx-auto sm:px-8 lg:px-12 max-w-7xl">
          <div className="w-full text-center sm:text-left">
            <div className="flex items-center gap-2 mb-6 justify-center sm:justify-start">
                <WhiteLogo />
                <span className="text-xl sm:text-2xl font-medium text-white font-logo">Kulim Caturangga</span>
            </div>
            <div className="flex flex-col items-center sm:items-start">
                 <BlurText
                  text="Now Everyone Can"
                  animateBy="words"
                  className="font-display3 text-5xl sm:text-6xl md:text-7xl font-normal tracking-tighter text-white"
                />
                <TextRotate className="font-display3 text-5xl sm:text-6xl md:text-7xl font-normal tracking-tighter" />
            </div>
              <BlurText
                text="Kulim Caturangga provides chess lessons for children of all ages, as well as chess clubs and tournaments taught by a professional coach"
                animateBy="words"
                delay={50}
                className="mt-12 font-display text-lg sm:text-xl font-normal leading-7 text-white max-w-3xl mx-auto sm:mx-0"
                animationFrom={{ y: 20, opacity: 0 }}
                animationTo={[{ y: 0, opacity: 1 }]}
                stepDuration={0.5}
              />
            <div className="flex justify-center sm:justify-start">
                <p className="mt-8 font-sans text-xl font-normal text-white">
                Starting at RM49
                </p>
            </div>

            <div className="flex items-center justify-center sm:justify-start mt-5 space-x-3 sm:space-x-4">
              <AnimatedButton href="#classes" className="font-garamond text-base">Explore Classes</AnimatedButton>
              <Link href="#team">
                <button className="group/button relative inline-flex items-center justify-center overflow-hidden rounded-md border border-primary/20 bg-white px-8 py-2.5 text-lg font-garamond font-normal text-black duration-150 hover:border-transparent active:scale-95 h-11">
                  <span className="absolute bottom-0 left-0 z-0 h-0 w-full bg-[#0D41E1] transition-all duration-500 group-hover/button:h-full" />
                  <span className="relative z-10 duration-500 group-hover/button:text-white">
                    Contact Me
                  </span>
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
