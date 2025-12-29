import Link from 'next/link';
import {
  CodeXml,
  Github,
  Twitter,
  Linkedin,
  MapPin,
  Phone,
  Mail,
} from 'lucide-react';

export function Footer() {
  const socialLinks = [
    {
      href: '/',
      icon: <Linkedin className="h-5 w-5" />,
      label: 'LinkedIn',
    },
    {
      href: '/',
      icon: <Twitter className="h-5 w-5" />,
      label: 'Twitter',
    },
    {
      href: '/',
      icon: <Github className="h-5 w-5" />,
      label: 'GitHub',
    },
  ];

  const footerLinks = [
    { href: '#services', label: 'Services' },
    { href: '#portfolio', label: 'Projects' },
    { href: '#careers', label: 'Careers' },
    { href: '#contact', label: 'Contact Us' },
    { href: '#', label: 'Privacy Policy' },
  ];

  return (
    <footer className="w-full border-t bg-[#0D1A2E] text-white">
      <div className="container py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center space-x-2">
              <div>
                <span className="block font-headline text-2xl font-bold">
                  Ananthi Software
                </span>
              </div>
            </Link>
            <p className="max-w-xs text-muted-foreground">
              Delivering low-cost, high-security software solutions with a
              talented team and real-time project experience.
            </p>
            <div className="mt-4 flex items-center space-x-2">
              {socialLinks.map((social) => (
                <a
                  href={social.href}
                  aria-label={social.label}
                  key={social.label}
                  className="rounded-full border border-gray-600 p-2 text-gray-400 transition-colors hover:border-primary hover:bg-primary hover:text-white"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="md:justify-self-center">
            <h4 className="font-headline text-lg font-semibold tracking-wider">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-gray-400 transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:justify-self-start">
            <h4 className="font-headline text-lg font-semibold tracking-wider">
              Contact Us
            </h4>
            <ul className="mt-4 space-y-4 text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                <span>Suthamalli, Thirunelveli</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary" />
                <span>+91 9952603981</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary" />
                <span>ananthitechnologies@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-800 pt-8 text-center">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Ananthi Software. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
