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

  const NavLinksContent = () => (
    <>
      {navLinks.map((link) => (
        <Button asChild variant="link" key={link.href}>
          <Link
            href={link.href}
            className="text-muted-foreground transition-colors hover:text-primary"
          >
            {link.label}
          </Link>
        </Button>
      ))}
    </>
  );


  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full border-b transition-all duration-300',
        scrolled
          ? 'border-border bg-background/80 backdrop-blur-sm'
          : 'border-transparent bg-background'
      )}
    >
      <div className="container flex h-20 items-center">
        <Link href="/" className="flex items-center space-x-2">
          <div className="rounded-md bg-primary p-2">
            <CodeXml className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <span className="hidden font-headline text-xl font-bold text-primary sm:inline-block">
              Ananthi Software
            </span>
             <span className="hidden sm:inline-block text-sm text-muted-foreground">
                  Solutions
                </span>
          </div>
        </Link>
        <nav className="hidden items-center space-x-1 md:ml-auto md:flex">
          <NavLinksContent />
        </nav>
        <div className="flex flex-1 items-center justify-end gap-2 md:flex-none">
          <div className="hidden md:block">
            <Button asChild>
              <Link href="#contact">
                Get Free Quote <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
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
                     <div className="rounded-md bg-primary p-2">
                        <CodeXml className="h-6 w-6 text-primary-foreground" />
                      </div>
                      <div>
                        <span className="font-headline text-xl font-bold text-primary">
                          Ananthi Software
                        </span>
                        <span className="block text-sm text-muted-foreground">
                          Solutions
                        </span>
                      </div>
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
