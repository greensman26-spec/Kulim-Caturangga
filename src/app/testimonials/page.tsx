import Footer from "@/components/layout/footer";
import Navbar, { IMenu } from "@/components/layout/navbar";
import Achievements from "@/components/sections/achievements";
import { Logo } from "@/components/logo";
import Link from "next/link";

const navLinks: IMenu[] = [
  { id: 1, title: 'Classes', url: '/#classes' },
  { id: 2, title: 'Our Team', url: '/#team' },
  { id: 3, title: 'Testimonials', url: '/#achievements' },
];

export default function TestimonialsPage() {
    return (
        <div className="flex flex-col min-h-screen">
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
            <main className="flex-grow">
                <div className="py-12 sm:py-20 lg:py-24">
                  <Achievements />
                </div>
            </main>
            <Footer />
        </div>
    );
}
