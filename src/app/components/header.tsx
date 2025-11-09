'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Code2, Github, Linkedin, Twitter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const socialLinks = [
  { icon: Github, href: '#' },
  { icon: Linkedin, href: '#' },
  { icon: Twitter, href: '#' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    const sections = navItems.map((item) => {
      const href = item.href;
      // Ensure that the selector is valid, handling cases where href might be just "/"
      if (href.startsWith('#')) {
        return document.getElementById(href.substring(1));
      }
      return null;
    }).filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveLink(`#${entry.target.id}`);
          }
        });
      },
      {
        rootMargin: '-50% 0px -50% 0px',
        threshold: 0,
      }
    );

    sections.forEach((section) => {
      if (section) {
        observer.observe(section);
      }
    });

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      sections.forEach((section) => {
        if (section) {
          observer.unobserve(section);
        }
      });
    };
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled ? 'bg-background/80 backdrop-blur-sm shadow-md' : 'bg-transparent'
      )}
    >
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-headline text-lg font-bold text-primary">
            <Code2 className="h-6 w-6" />
            AIFolio
          </Link>
          
          <div className="flex-1 flex justify-center">
            <nav className="hidden md:flex items-center gap-6">
                {navItems.map((item) => (
                <a
                    key={item.label}
                    href={item.href}
                    className={cn(
                        "font-mono text-sm transition-colors",
                        activeLink === item.href ? "text-primary" : "text-foreground hover:text-primary"
                    )}
                >
                    {item.label}
                </a>
                ))}
            </nav>
          </div>

          <div className="hidden md:flex items-center gap-2">
            {socialLinks.map((link, index) => (
                <Button key={index} variant="ghost" size="icon" asChild>
                    <a href={link.href} target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-primary transition-colors">
                        <link.icon className="h-5 w-5" />
                    </a>
                </Button>
            ))}
          </div>

          <div className="md:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6 text-primary" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-background w-3/4">
                <div className="flex flex-col h-full p-6">
                  <div className="flex justify-between items-center mb-12">
                     <Link href="/" className="flex items-center gap-2 font-headline text-lg font-bold text-primary" onClick={() => setIsMobileMenuOpen(false)}>
                        <Code2 className="h-6 w-6" />
                        AIFolio
                      </Link>
                    <SheetTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <X className="h-6 w-6 text-primary" />
                      </Button>
                    </SheetTrigger>
                  </div>
                  <nav className="flex flex-col items-center justify-center flex-grow gap-8">
                    {navItems.map((item, index) => (
                      <a
                        key={item.label}
                        href={item.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={cn(
                            "font-mono text-lg transition-colors text-center",
                             activeLink === item.href ? "text-primary" : "text-foreground hover:text-primary"
                        )}
                      >
                        {item.label}
                      </a>
                    ))}
                  </nav>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
