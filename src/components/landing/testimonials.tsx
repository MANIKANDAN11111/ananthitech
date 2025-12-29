'use client';

import Image from 'next/image';
import { Star } from 'lucide-react';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { AnimateOnScroll } from '../animate-on-scroll';

const testimonials = [
  {
    id: 'team-1',
    name: 'Sarah Johnson',
    title: 'CEO, StyleHub',
    review:
      'Ananthi Software Solutions transformed our e-commerce presence. Their team delivered a fantastic product that boosted our sales by 40%!',
    rating: 5,
  },
  {
    id: 'team-2',
    name: 'Michael Chen',
    title: 'Founder, FitLife',
    review:
      'Working with them was a seamless experience. They understood our vision for the fitness app perfectly. The final product is a huge hit with our users.',
    rating: 5,
  },
  {
    id: 'team-3',
    name: 'David Rodriguez',
    title: 'Manager, HealthCare Clinic',
    review:
      'The custom billing software is robust, secure, and has saved us countless hours of manual work. I cannot recommend them enough.',
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="w-full bg-background py-20 md:py-32">
      <div className="container">
        <div className="text-center">
          <AnimateOnScroll animationClass="animate-fade-in-up">
            <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
              What Our Clients Say
            </h2>
          </AnimateOnScroll>
          <AnimateOnScroll animationClass="animate-fade-in-up" delay="0.2s">
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              We are proud to have earned the trust of our clients.
            </p>
          </AnimateOnScroll>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => {
            const image = PlaceHolderImages.find(
              (img) => img.id === testimonial.id
            );
            return (
              <AnimateOnScroll
                key={testimonial.id}
                animationClass="animate-fade-in-up"
                delay={`${index * 0.2 + 0.4}s`}
              >
                <Card className="flex h-full flex-col overflow-hidden border bg-card transition-shadow duration-300 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10">
                  <CardHeader className="flex-row items-center gap-4">
                    {image && (
                      <div className="relative h-16 w-16 flex-shrink-0">
                        <Image
                          src={image.imageUrl}
                          alt={testimonial.name}
                          fill
                          className="rounded-full object-cover"
                          sizes="64px"
                          data-ai-hint={image.imageHint}
                        />
                      </div>
                    )}
                    <div>
                      <CardTitle className="font-headline text-lg">
                        {testimonial.name}
                      </CardTitle>
                      <CardDescription>{testimonial.title}</CardDescription>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <blockquote className="border-l-4 border-primary pl-4 italic text-muted-foreground">
                      {testimonial.review}
                    </blockquote>
                  </CardContent>
                  <CardFooter>
                    <div className="flex w-full items-center justify-end gap-1">
                      {Array(testimonial.rating)
                        .fill(0)
                        .map((_, i) => (
                          <Star
                            key={i}
                            className="h-5 w-5 fill-yellow-400 text-yellow-400"
                          />
                        ))}
                    </div>
                  </CardFooter>
                </Card>
              </AnimateOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
