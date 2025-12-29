import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { AnimateOnScroll } from '../animate-on-scroll';

export function Hero() {
  return (
    <section className="relative flex h-screen min-h-[700px] w-full items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-background" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]" />
      </div>

      <div className="container relative z-10 flex flex-col items-center text-center">
        <AnimateOnScroll
          animationClass="animate-fade-in-up"
          className="w-full"
        >
          <h1 className="font-headline text-5xl font-extrabold tracking-tighter text-foreground sm:text-6xl md:text-7xl lg:text-8xl">
            Build. Launch.
            <span className="text-accent"> Succeed.</span>
          </h1>
        </AnimateOnScroll>
        <AnimateOnScroll
          animationClass="animate-fade-in-up"
          delay="0.2s"
          className="w-full"
        >
          <p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground md:text-xl">
            Ananthi Digital Edge delivers high-security, low-cost custom
            software solutions that propel your business forward.
          </p>
        </AnimateOnScroll>
        <AnimateOnScroll
          animationClass="animate-fade-in-up"
          delay="0.4s"
          className="w-full"
        >
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button asChild size="lg">
              <Link href="#contact">
                Start Your Project <ArrowRight className="ml-2" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="#portfolio">View Our Work</Link>
            </Button>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
