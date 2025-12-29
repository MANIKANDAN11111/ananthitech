import { ShieldCheck, DatabaseZap, LockKeyhole } from 'lucide-react';
import { AnimateOnScroll } from '../animate-on-scroll';

const securityFeatures = [
  {
    icon: <ShieldCheck className="h-8 w-8 text-primary" />,
    title: 'Data Encryption',
    description:
      'We implement end-to-end encryption for all data in transit and at rest, ensuring your information is always protected.',
  },
  {
    icon: <DatabaseZap className="h-8 w-8 text-primary" />,
    title: 'Secure Architecture',
    description:
      'Our solutions are built on a secure foundation, following industry best practices to prevent vulnerabilities.',
  },
  {
    icon: <LockKeyhole className="h-8 w-8 text-primary" />,
    title: 'Regular Audits',
    description:
      'We conduct regular security audits and penetration testing to proactively identify and address potential threats.',
  },
];

export function Security() {
  return (
    <section className="w-full bg-secondary/30 py-20 md:py-32">
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="space-y-4">
            <AnimateOnScroll animationClass="animate-fade-in-up">
              <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                Security First
              </span>
            </AnimateOnScroll>
            <AnimateOnScroll animationClass="animate-fade-in-up" delay="0.2s">
              <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
                Your Data, Safeguarded
              </h2>
            </AnimateOnScroll>
            <AnimateOnScroll animationClass="animate-fade-in-up" delay="0.4s">
              <p className="text-lg text-muted-foreground">
                In today's digital world, security is not an option—it's a
                necessity. We build every solution with multiple layers of
                protection to assure clients of complete data protection and
                peace of mind.
              </p>
            </AnimateOnScroll>
          </div>
          <div className="space-y-8">
            {securityFeatures.map((feature, index) => (
              <AnimateOnScroll
                key={feature.title}
                animationClass="animate-fade-in-up"
                delay={`${index * 0.2 + 0.6}s`}
              >
                <div className="flex items-start gap-4">
                  <div className="mt-1 flex-shrink-0 rounded-lg bg-background p-3 shadow-md">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">{feature.title}</h3>
                    <p className="mt-1 text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
