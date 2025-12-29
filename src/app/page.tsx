import { Header } from '@/components/landing/header';
import { Hero } from '@/components/landing/hero';
import { Services } from '@/components/landing/services';
import { Portfolio } from '@/components/landing/portfolio';
import { Careers } from '@/components/landing/careers';
import { Security } from '@/components/landing/security';
import { Contact } from '@/components/landing/contact';
import { Footer } from '@/components/landing/footer';
import { Faq } from '@/components/landing/faq';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <Services />
        <Portfolio />
        <Security />
        <Careers />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
