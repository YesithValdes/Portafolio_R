import { Github, Linkedin, Twitter } from 'lucide-react';

const socialLinks = [
  { icon: Github, href: '#' },
  { icon: Linkedin, href: '#' },
  { icon: Twitter, href: '#' },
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
        Designed & Built by Jane Doe
      </p>
       <div className="hidden md:block fixed bottom-0 left-8" aria-orientation="vertical">
        <div className="flex flex-col items-center gap-6 after:content-[''] after:block after:w-px after:h-24 after:bg-muted-foreground after:mt-6">
            {socialLinks.map((link, index) => (
            <a key={index} href={link.href} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors transform hover:-translate-y-1">
                <link.icon className="h-5 w-5" />
            </a>
            ))}
        </div>
      </div>
      <div className="hidden md:block fixed bottom-0 right-8" aria-orientation="vertical">
        <div className="flex flex-col items-center gap-6 after:content-[''] after:block after:w-px after:h-24 after:bg-muted-foreground after:mt-6">
            <a href="mailto:example@example.com" className="font-mono text-xs tracking-widest [writing-mode:vertical-rl] hover:text-primary transition-colors transform hover:-translate-y-1">
                example@example.com
            </a>
        </div>
      </div>
    </footer>
  );
}
