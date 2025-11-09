'use client';

import { useState, useEffect, type SVGProps, MouseEvent } from 'react';
import Link from 'next/link';
import { Menu, X, Code2, Github, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

const navItems = [
  { label: 'About', href: '#about', sectionIndex: 1 },
  { label: 'Skills', href: '#skills', sectionIndex: 2 },
  { label: 'Projects', href: '#projects', sectionIndex: 3 },
  { label: 'Contact', href: '#contact', sectionIndex: 4 },
];

const WhatsappIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    {...props}
  >
    <path
      d="M16.6,14.2l-1.5-0.8c-0.3-0.1-0.5-0.1-0.7,0.1l-0.7,0.8c-0.2,0.2-0.5,0.3-0.8,0.2c-0.7-0.3-1.4-0.7-2-1.2c-0.6-0.5-1.1-1.2-1.4-1.9c-0.1-0.3,0-0.6,0.2-0.8l0.7-0.7c0.2-0.2,0.2-0.5,0.1-0.7l-0.8-1.5C9.6,7.4,9.4,7.2,9.1,7.2H7.9C7.6,7.2,7.3,7.5,7.3,7.8c0,0.4,0.1,0.8,0.3,1.2c0.3,0.6,0.6,1.1,1,1.6c0.8,0.9,1.8,1.7,2.8,2.2c0.6,0.3,1.2,0.5,1.8,0.6c0.4,0.1,0.8,0.1,1.2,0c0.3-0.1,0.6-0.4,0.6-0.7v-1.1C17.1,14.6,16.9,14.3,16.6,14.2z"
    ></path>
    <path
      d="M12,2C6.5,2,2,6.5,2,12s4.5,10,10,10c5.5,0,10-4.5,10-10S17.5,2,12,2z M12,20.5c-4.7,0-8.5-3.8-8.5-8.5S7.3,3.5,12,3.5S20.5,7.3,20.5,12S16.7,20.5,12,20.5z"
    ></path>
  </svg>
);


const socialLinks = [
  { icon: Github, href: 'https://github.com/YesithValdes' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/alexis-yesith-valdes-valdez-218092211/' },
  { icon: WhatsappIcon, href: 'https://wa.me/573182532667' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('');

  const handleScrollTo = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const sectionId = href.substring(1);
    const section = document.getElementById(sectionId);
    
    if (section) {
        const parentContainer = section.closest('.md\\:relative');
        if (parentContainer) {
            const sectionIndex = Array.from(parentContainer.children).findIndex(child => child.contains(section));
            if (sectionIndex !== -1) {
                window.scrollTo({
                    top: window.innerHeight * sectionIndex,
                    behavior: 'smooth'
                });
            }
        } else {
            section.scrollIntoView({ behavior: 'smooth' });
        }
    }
    setIsMobileMenuOpen(false);
  };
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
      
      const scrollPosition = window.scrollY + window.innerHeight / 2;
      const sectionIndex = Math.floor(scrollPosition / window.innerHeight);
      const activeItem = navItems.find(item => item.sectionIndex === sectionIndex);

      if (activeItem) {
          setActiveLink(activeItem.href);
      } else if (sectionIndex === 0) {
          setActiveLink('');
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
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
          <Link href="/" onClick={(e) => { e.preventDefault(); window.scrollTo({top: 0, behavior: 'smooth'}) }} className="flex items-center gap-2 font-headline text-lg font-bold text-primary">
            <Code2 className="h-6 w-6" />
            AIFolio
          </Link>
          
          <div className="flex-1 flex justify-center">
            <nav className="hidden md:flex items-center gap-6">
                {navItems.map((item) => (
                <a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => handleScrollTo(e, item.href)}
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
                     <Link href="/" onClick={(e) => { e.preventDefault(); window.scrollTo({top: 0, behavior: 'smooth'}); setIsMobileMenuOpen(false); }} className="flex items-center gap-2 font-headline text-lg font-bold text-primary">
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
                    {navItems.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        onClick={(e) => handleScrollTo(e, item.href)}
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
