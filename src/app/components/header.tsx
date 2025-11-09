'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Code2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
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
            DevFolio
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item, index) => (
              <a
                key={item.label}
                href={item.href}
                className="font-mono text-sm text-foreground hover:text-primary transition-colors"
              >
                <span className="text-primary">0{index + 1}.</span> {item.label}
              </a>
            ))}
             <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="sm" className="border-primary text-primary hover:bg-primary/10 hover:text-primary">
                Resume
              </Button>
            </a>
          </nav>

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
                        DevFolio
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
                        className="font-mono text-lg text-foreground hover:text-primary transition-colors text-center"
                      >
                        <p className="text-primary">0{index + 1}.</p>
                        {item.label}
                      </a>
                    ))}
                    <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="mt-4">
                      <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary/10 w-48">
                        Resume
                      </Button>
                    </a>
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
