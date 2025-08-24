
'use client';

import Navbar from '@/components/layout/navbar';
import Footer from '@/components/layout/footer';
import Hero from '@/components/sections/hero';
import Classes from '@/components/sections/classes';
import Achievements from '@/components/sections/achievements';
import Team from '@/components/sections/team';
import { Logo } from '@/components/logo';
import Link from 'next/link';
import JoinUs from '@/components/sections/join-us';
import StudentsAchievement from '@/components/sections/students-achievement';
import { useState } from 'react';

const navLinks = [
  { id: 1, title: 'Classes', url: '#classes' },
  { id: 2, title: 'Our Team', url: '#team' },
  { id: 3, title: 'Testimonials', url: '#achievements' },
];

export default function Home() {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      {!lightboxOpen && (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="container flex h-16 items-center justify-between">
            <Link href="/" className="mr-6 flex items-center space-x-2">
              <Logo />
              <span className="hidden font-bold sm:inline-block font-logo font-[700]">
                Kulim Caturangga
              </span>
            </Link>
            <Navbar list={navLinks} />
          </div>
        </header>
      )}
      <main className="flex-grow">
        <Hero />
        <JoinUs />
        <div id="achievements">
            <Achievements />
        </div>
        <StudentsAchievement setLightboxOpen={setLightboxOpen} />
        <div id="classes">
          <Classes />
        </div>
        <div id="team">
          <Team />
        </div>
      </main>
      <Footer />
    </div>
  );
}
