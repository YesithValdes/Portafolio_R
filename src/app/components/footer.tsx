import { Github, Linkedin } from 'lucide-react';
import { type SVGProps } from 'react';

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
  { icon: Github, href: '#' },
  { icon: Linkedin, href: '#' },
  { icon: WhatsappIcon, href: '#' },
];

export default function Footer() {
  return (
    <footer className="py-6 text-center text-muted-foreground">
      <div className="flex md:hidden justify-center gap-6 mb-4">
        {socialLinks.map((link, index) => (
          <a key={index} href={link.href} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
            <link.icon className="h-6 w-6" />
          </a>
        ))}
      </div>
      <p className="font-mono text-xs">
        Designed & Built by Alexis Valdez
      </p>
      
      <div className="hidden md:block fixed bottom-0 right-8" aria-orientation="vertical">
        <div className="flex flex-col items-center gap-6 after:content-[''] after:block after:w-px after:h-24 after:bg-muted-foreground after:mt-6">
            <a href="mailto:alexis.valdez@example.com" className="font-mono text-xs tracking-widest [writing-mode:vertical-rl] hover:text-primary transition-colors transform hover:-translate-y-1">
                alexis.valdez@example.com
            </a>
        </div>
      </div>
    </footer>
  );
}
