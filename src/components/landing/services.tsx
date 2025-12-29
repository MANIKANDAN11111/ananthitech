'use client';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Globe,
  Smartphone,
  ShoppingCart,
  ReceiptText,
  FilePlus,
} from 'lucide-react';
import { AnimateOnScroll } from '../animate-on-scroll';

const services = [
  {
    icon: <Globe className="h-10 w-10 text-primary" />,
    title: 'Website Development',
    description:
      'Crafting responsive, visually stunning websites that build trust and drive engagement, tailored to your brand.',
  },
  {
    icon: <Smartphone className="h-10 w-10 text-primary" />,
    title: 'Mobile App Development',
    description:
      'Building intuitive and powerful mobile applications for iOS and Android to connect with your customers on the go.',
  },
  {
    icon: <ShoppingCart className="h-10 w-10 text-primary" />,
    title: 'eCommerce Website Apps',
    description:
      'Developing secure, scalable eCommerce solutions to streamline your online sales and improve customer experience.',
  },
  {
    icon: <ReceiptText className="h-10 w-10 text-primary" />,
    title: 'Billing POS',
    description:
      'Efficient point-of-sale and billing systems to optimize your retail or service operations.',
  },
  {
    icon: <FilePlus className="h-10 w-10 text-primary" />,
    title: 'Customized Billing Solutions',
    description:
      'Tailor-made billing software that fits your unique business workflow and financial processes.',
  },
];

export function Services() {
  return (
    <section id="services" className="w-full bg-secondary/30 py-20 md:py-32">
      <div className="container">
        <div className="text-center">
          <AnimateOnScroll animationClass="animate-fade-in-up">
            <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
              Our Core Services
            </h2>
          </AnimateOnScroll>
          <AnimateOnScroll animationClass="animate-fade-in-up" delay="0.2s">
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              We offer a wide range of solutions to meet your business needs,
              focusing on quality, security, and affordability.
            </p>
          </AnimateOnScroll>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <AnimateOnScroll
              key={service.title}
              animationClass="animate-fade-in-up"
              delay={`${index * 0.15 + 0.4}s`}
            >
              <Card className="h-full transform-gpu border-border/50 bg-card transition-all duration-300 hover:-translate-y-2 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10">
                <CardHeader className="items-center text-center">
                  <div className="mb-4 rounded-full bg-primary/10 p-4">
                    {service.icon}
                  </div>
                  <CardTitle className="font-headline text-xl">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-center text-muted-foreground">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}