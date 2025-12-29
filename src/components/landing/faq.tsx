'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { AnimateOnScroll } from '../animate-on-scroll';

const faqs = [
  {
    question: 'What kind of technologies do you specialize in?',
    answer:
      'We specialize in modern, robust technologies including Next.js, React, TypeScript, and Firebase. We focus on building scalable, high-performance web and mobile applications that are secure and easy to maintain.',
  },
  {
    question: 'How do you ensure the security of the applications you build?',
    answer:
      'Security is our top priority. We follow a multi-layered approach that includes secure coding practices, data encryption at rest and in transit, regular security audits, and adherence to industry best practices like OWASP Top 10.',
  },
  {
    question: 'What is your development process like?',
    answer:
      'Our process is collaborative and transparent. We start with a discovery phase to understand your goals, followed by UI/UX design, agile development sprints with regular check-ins, rigorous testing, and finally, deployment and ongoing support.',
  },
  {
    question: 'Can you work with existing codebases or projects?',
    answer:
      'Absolutely. We can audit your existing application, identify areas for improvement, and work with your team to refactor, modernize, and extend its functionality while improving performance and security.',
  },
];

export function Faq() {
  return (
    <section id="faq" className="w-full py-20 md:py-32">
      <div className="container">
        <div className="mx-auto max-w-4xl text-center">
          <AnimateOnScroll animationClass="animate-fade-in-up">
            <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </AnimateOnScroll>
          <AnimateOnScroll animationClass="animate-fade-in-up" delay="0.2s">
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              Have questions? We have answers. If you don't see your question
              here, feel free to reach out.
            </p>
          </AnimateOnScroll>
        </div>
        <AnimateOnScroll
          animationClass="animate-fade-in-up"
          delay="0.4s"
          className="mx-auto mt-12 max-w-3xl"
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border-border/50"
              >
                <AccordionTrigger className="text-left font-headline text-lg hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
