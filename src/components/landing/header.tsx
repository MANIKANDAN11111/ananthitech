'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { CodeXml, Menu, X, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from '@/components/ui/sheet';
import { useReducedMotion } from '@/hooks/use-reduced-motion';

const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#careers', label: 'Careers' },
  { href: '#faq', label: 'FAQ' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const NavLinksContent = ({ isMobile = false }) => (
    <>
      {navLinks.map((link, i) => (
        <AnimateIn
          key={link.href}
          show={!isMobile}
          delay={prefersReducedMotion ? 0 : i * 100}
        >
          <Button asChild variant="link" className="text-lg md:text-sm">
            <Link
              href={link.href}
              className="font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          </Button>
        </AnimateIn>
      ))}
    </>
  );

  const AnimateIn = ({
    children,
    show,
    delay,
  }: {
    children: React.ReactNode;
    show: boolean;
    delay: number;
  }) => (
    <div
      style={
        {
          '--delay': `${delay}ms`,
          '--translate-y': '20px',
        } as React.CSSProperties
      }
      className={cn(
        'transform-gpu transition-all duration-500 ease-out',
        show
          ? 'translate-y-0 opacity-100'
          : 'translate-y-[var(--translate-y)] opacity-0'
      )}
    >
      {children}
    </div>
  );

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full border-b border-transparent transition-all duration-300',
        scrolled
          ? 'border-border bg-background/80 backdrop-blur-sm'
          : 'bg-transparent'
      )}
    >
      <div className="container flex h-20 items-center">
        <AnimateIn show={true} delay={0}>
          <Link href="/" className="flex items-center space-x-2">
            <CodeXml className="h-8 w-8 text-accent" />
            <span className="hidden font-headline text-xl font-bold sm:inline-block">
              Ananthi Digital Edge
            </span>
          </Link>
        </AnimateIn>
        <nav className="hidden items-center space-x-1 md:ml-6 md:flex">
          <NavLinksContent />
        </nav>
        <div className="flex flex-1 items-center justify-end gap-2">
          <div className="hidden md:block">
            <AnimateIn show={true} delay={prefersReducedMotion ? 0 : 500}>
              <Button asChild>
                <Link href="#contact">
                  Get a Quote <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </AnimateIn>
          </div>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-background">
              <div className="flex flex-col p-6">
                <SheetClose asChild>
                  <Link href="/" className="mb-8 flex items-center space-x-2">
                    <CodeXml className="h-8 w-8 text-accent" />
                    <span className="font-headline text-xl font-bold">
                      Ananthi Digital Edge
                    </span>
                  </Link>
                </SheetClose>
                <nav className="flex flex-col items-start space-y-4">
                  {navLinks.map((link) => (
                    <SheetClose asChild key={link.href}>
                      <Link
                        href={link.href}
                        className="text-lg font-medium text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {link.label}
                      </Link>
                    </SheetClose>
                  ))}
                  <SheetClose asChild>
                    <Button asChild size="lg" className="mt-4">
                      <Link href="#contact">Get a Quote</Link>
                    </Button>
                  </SheetClose>
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
