import Image from 'next/image';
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

const projects = [
  {
    id: 'project-1',
    title: 'E-commerce Platform',
    description:
      'A full-featured e-commerce site with a custom CMS and secure payment gateway integration.',
    testimonial:
      '"The team delivered a fantastic product that boosted our sales by 40%!"',
    client: '- CEO, StyleHub',
  },
  {
    id: 'project-2',
    title: 'Fitness Tracker App',
    description:
      'A cross-platform mobile app for tracking workouts, meals, and progress with social features.',
    testimonial:
      '"Ananthi Software Solutions understood our vision perfectly. The app is a huge hit with our users."',
    client: '- Founder, FitLife',
  },
  {
    id: 'project-3',
    title: 'Clinic Billing System',
    description:
      'A secure, HIPAA-compliant billing software for a multi-specialty clinic, simplifying patient invoicing.',
    testimonial:
      '"The billing software is robust, secure, and has saved us countless hours of manual work."',
    client: '- Manager, HealthCare Clinic',
  },
];

export function Portfolio() {
  return (
    <section id="portfolio" className="w-full bg-background py-20 md:py-32">
      <div className="container">
        <div className="text-center">
          <AnimateOnScroll animationClass="animate-fade-in-up">
            <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
              Our Work in Action
            </h2>
          </AnimateOnScroll>
          <AnimateOnScroll animationClass="animate-fade-in-up" delay="0.2s">
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              We take pride in the solutions we build. Here’s a glimpse of our
              real-time project experience.
            </p>
          </AnimateOnScroll>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => {
            const image = PlaceHolderImages.find((img) => img.id === project.id);
            return (
              <AnimateOnScroll
                key={project.id}
                animationClass="animate-fade-in-up"
                delay={`${index * 0.2 + 0.4}s`}
              >
                <Card className="flex h-full flex-col overflow-hidden border bg-card transition-shadow duration-300 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10">
                  {image && (
                    <div className="relative h-48 w-full">
                      <Image
                        src={image.imageUrl}
                        alt={image.description}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        data-ai-hint={image.imageHint}
                      />
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle className="font-headline">
                      {project.title}
                    </CardTitle>
                    <CardDescription>{project.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <blockquote className="border-l-4 border-primary pl-4 italic text-muted-foreground">
                      {project.testimonial}
                    </blockquote>
                  </CardContent>
                  <CardFooter>
                    <p className="w-full text-right text-sm font-medium text-foreground">
                      {project.client}
                    </p>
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
