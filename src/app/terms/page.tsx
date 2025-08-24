import Footer from "@/components/layout/footer";
import Navbar, { IMenu } from "@/components/layout/navbar";
import { Logo } from "@/components/logo";
import Link from "next/link";

const navLinks: IMenu[] = [
  { id: 1, title: 'Classes', url: '/#classes' },
  { id: 2, title: 'Our Team', url: '/#team' },
  { id: 3, title: 'Testimonials', url: '/#achievements' },
];

export default function TermsPage() {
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
            <main className="flex-grow container mx-auto px-4 py-8">
                <h1 className="text-4xl font-bold font-headline mb-4">Terms and Conditions</h1>
                <div className="space-y-4 text-muted-foreground">
                    <p>Welcome to Kulim Caturangga. These terms and conditions outline the rules and regulations for the use of Kulim Caturangga's Website, located at kulimcaturangga.app.</p>
                    <p>By accessing this website we assume you accept these terms and conditions. Do not continue to use Kulim Caturangga if you do not agree to take all of the terms and conditions stated on this page.</p>
                    <h2 className="text-2xl font-bold font-headline mt-6">Cookies</h2>
                    <p>We employ the use of cookies. By accessing Kulim Caturangga, you agreed to use cookies in agreement with the Kulim Caturangga's Privacy Policy.</p>
                    <h2 className="text-2xl font-bold font-headline mt-6">License</h2>
                    <p>Unless otherwise stated, Kulim Caturangga and/or its licensors own the intellectual property rights for all material on Kulim Caturangga. All intellectual property rights are reserved. You may access this from Kulim Caturangga for your own personal use subjected to restrictions set in these terms and conditions.</p>
                    <p>You must not:</p>
                    <ul className="list-disc list-inside">
                        <li>Republish material from Kulim Caturangga</li>
                        <li>Sell, rent or sub-license material from Kulim Caturangga</li>
                        <li>Reproduce, duplicate or copy material from Kulim Caturangga</li>
                        <li>Redistribute content from Kulim Caturangga</li>
                    </ul>
                    <h2 className="text-2xl font-bold font-headline mt-6">Disclaimer</h2>
                    <p>To the maximum extent permitted by applicable law, we exclude all representations, warranties and conditions relating to our website and the use of this website. Nothing in this disclaimer will:</p>
                    <ul className="list-disc list-inside">
                        <li>limit or exclude our or your liability for death or personal injury;</li>
                        <li>limit or exclude our or your liability for fraud or fraudulent misrepresentation;</li>
                        <li>limit any of our or your liabilities in any way that is not permitted under applicable law; or</li>
                        <li>exclude any of our or your liabilities that may not be excluded under applicable law.</li>
                    </ul>
                </div>
            </main>
            <Footer />
        </div>
    );
}
