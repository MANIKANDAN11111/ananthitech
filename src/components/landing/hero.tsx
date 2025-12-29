import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { AnimateOnScroll } from '../animate-on-scroll';

export function Hero() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-background');

  return (
    <section className="relative h-[80vh] min-h-[600px] w-full">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/50 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/30 to-accent/30 opacity-50" />
      <div className="container relative z-10 flex h-full flex-col items-center justify-center text-center">
        <AnimateOnScroll animationClass="animate-fade-in-up" className="w-full">
          <h1 className="font-headline text-4xl font-extrabold tracking-tight text-primary-foreground sm:text-5xl md:text-6xl lg:text-7xl">
            Innovative Software, Unbeatable Value
          </h1>
        </AnimateOnScroll>
        <AnimateOnScroll
          animationClass="animate-fade-in-up"
          delay="0.2s"
          className="w-full"
        >
          <p className="mx-auto mt-6 max-w-3xl text-lg text-primary-foreground/90 md:text-xl">
            Ananthi Digital Edge delivers high-security, low-cost custom
            software solutions to elevate your business.
          </p>
        </AnimateOnScroll>
        <AnimateOnScroll
          animationClass="animate-fade-in-up"
          delay="0.4s"
          className="w-full"
        >
          <div className="mt-10">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90">
              <Link href="#contact">Get a Free Quote</Link>
            </Button>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
