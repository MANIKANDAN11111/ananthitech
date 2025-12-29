import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { AnimateOnScroll } from '../animate-on-scroll';

export function Hero() {
  return (
    <section className="relative flex h-[60vh] min-h-[500px] w-full items-center justify-center overflow-hidden bg-background">
       <div className="absolute inset-0 z-0 opacity-50 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,hsl(var(--primary)/0.1),transparent)]" />

      <div className="container relative z-10 flex flex-col items-center text-center">
        <AnimateOnScroll
          animationClass="animate-fade-in-up"
          className="w-full"
        >
          <h1 className="font-headline text-5xl font-bold tracking-tight text-foreground sm:text-6xl md:text-7xl">
            <span className="text-primary">Transform Your Business with</span>
            <br />
            <span className="text-primary">Innovative Software</span>
          </h1>
        </AnimateOnScroll>
        <AnimateOnScroll
          animationClass="animate-fade-in-up"
          delay="0.2s"
          className="w-full"
        >
          <p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground md:text-xl">
            Low-cost, high-security software development,
            <br />
            bringing real-time project experience.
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
                Get Free Quote <ArrowRight className="ml-2" />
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
