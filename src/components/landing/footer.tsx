import Link from 'next/link';
import { CodeXml, Github, Twitter, Linkedin } from 'lucide-react';
import { Button } from '../ui/button';

export function Footer() {
  const socialLinks = [
    {
      href: '#',
      icon: <Twitter className="h-5 w-5" />,
      label: 'Twitter',
    },
    {
      href: '#',
      icon: <Github className="h-5 w-5" />,
      label: 'GitHub',
    },
    {
      href: '#',
      icon: <Linkedin className="h-5 w-5" />,
      label: 'LinkedIn',
    },
  ];

  const footerLinks = [
    { href: '#services', label: 'Services' },
    { href: '#portfolio', label: 'Portfolio' },
    { href: '#careers', label: 'Careers' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <footer className="w-full border-t">
      <div className="container py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center space-x-2">
              <div className="rounded-md bg-primary p-2">
                <CodeXml className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <span className="block font-headline text-xl font-bold text-primary">
                  Ananthi Software
                </span>
                <span className="block text-sm text-muted-foreground">
                  Solutions
                </span>
              </div>
            </Link>
            <p className="max-w-xs text-muted-foreground">
              Low-cost, high-security custom software solutions to elevate your
              business.
            </p>
          </div>

          <div className="md:justify-self-center">
            <h4 className="font-headline text-lg font-semibold tracking-wider text-foreground">
              Links
            </h4>
            <ul className="mt-4 space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:justify-self-end">
            <h4 className="font-headline text-lg font-semibold tracking-wider text-foreground">
              Connect
            </h4>
            <div className="mt-4 flex items-center space-x-2">
              {socialLinks.map((social) => (
                <Button
                  asChild
                  key={social.label}
                  variant="outline"
                  size="icon"
                  className="text-muted-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
                >
                  <a href={social.href} aria-label={social.label}>
                    {social.icon}
                  </a>
                </Button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Ananthi Software Solutions. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
