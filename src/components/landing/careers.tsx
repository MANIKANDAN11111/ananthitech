
'use client';
import { Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AnimateOnScroll } from '../animate-on-scroll';

export function Careers() {
  return (
    <section id="careers" className="w-full bg-background py-20 md:py-32">
      <div className="container text-center">
        <AnimateOnScroll
          animationClass="animate-fade-in-up"
          className="mx-auto max-w-4xl"
        >
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Internships & Careers
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">
            We are always looking for talented individuals to join our team. If
            you are passionate about technology and innovation, we would love
            to hear from you.
          </p>
        </AnimateOnScroll>
        <AnimateOnScroll
          animationClass="animate-fade-in-up"
          delay="0.2s"
          className="mx-auto mt-8"
        >
          <Button asChild size="lg">
            <a href="mailto:ananthitechnologies@gmail.com">
              <Mail className="mr-2 h-5 w-5" />
              Apply Now
            </a>
          </Button>
          <p className="mt-4 text-sm text-muted-foreground">
            Send your resume to ananthitechnologies@gmail.com
          </p>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
