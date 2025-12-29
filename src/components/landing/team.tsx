import Image from 'next/image';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { AnimateOnScroll } from '../animate-on-scroll';

const teamMembers = [
  {
    id: 'team-1',
    name: 'Rajesh Kumar',
    role: 'Lead Full-Stack Developer',
    bio: 'With over 8 years of experience, Rajesh architects and builds robust, scalable web solutions from end to end.',
  },
  {
    id: 'team-2',
    name: 'Priya Sharma',
    role: 'Senior Project Manager',
    bio: 'Priya ensures every project is delivered on time and exceeds client expectations with her meticulous planning.',
  },
  {
    id: 'team-3',
    name: 'Amit Patel',
    role: 'Lead UI/UX Designer',
    bio: 'Amit crafts beautiful, intuitive user experiences that make complex software feel simple and elegant.',
  },
];

export function Team() {
  return (
    <section id="team" className="w-full py-20 md:py-32">
      <div className="container">
        <div className="text-center">
          <AnimateOnScroll animationClass="animate-fade-in-up">
            <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
              Meet Our Experts
            </h2>
          </AnimateOnScroll>
          <AnimateOnScroll animationClass="animate-fade-in-up" delay="0.2s">
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              Our team’s talent and real-time project experience are the keys to
              our success.
            </p>
          </AnimateOnScroll>
        </div>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {teamMembers.map((member, index) => {
            const image = PlaceHolderImages.find((img) => img.id === member.id);
            return (
              <AnimateOnScroll
                key={member.id}
                animationClass="animate-fade-in-up"
                delay={`${index * 0.2 + 0.4}s`}
              >
                <Card className="overflow-hidden text-center border-border/50 bg-secondary/30 transition-all duration-300 hover:shadow-xl hover:shadow-accent/10 hover:bg-secondary/50">
                  <CardHeader className="p-0">
                    {image && (
                      <div className="relative h-64 w-full">
                        <Image
                          src={image.imageUrl}
                          alt={`Headshot of ${member.name}`}
                          fill
                          className="object-cover grayscale transition-all duration-500 hover:grayscale-0"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          data-ai-hint={image.imageHint}
                        />
                      </div>
                    )}
                  </CardHeader>
                  <CardContent className="p-6">
                    <h3 className="font-headline text-xl font-semibold">
                      {member.name}
                    </h3>
                    <p className="text-md font-medium text-accent">
                      {member.role}
                    </p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {member.bio}
                    </p>
                  </CardContent>
                </Card>
              </AnimateOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
