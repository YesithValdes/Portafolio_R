import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center">
      <div className="container mx-auto px-4 md:px-8 text-center md:text-left max-w-4xl">
        <p className="font-mono text-primary mb-4 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
          Hi, my name is
        </p>
        <h1 className={cn("font-headline text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold animate-fade-in-up animate-color-change")} style={{ animationDelay: '200ms' }}>
          Alexis Valdez.
        </h1>
        <div className="animate-fade-in-up flex justify-center md:justify-start" style={{ animationDelay: '300ms' }}>
            <h2 className="font-headline text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-300 mt-2 w-fit overflow-hidden whitespace-nowrap border-r-4 border-r-white pr-2 animate-typing">
            I solve problems with AI.
            </h2>
        </div>
        <p className="mt-6 max-w-xl text-gray-300 animate-fade-in-up mx-auto md:mx-0" style={{ animationDelay: '400ms' }}>
          I’m a software engineer specializing in building exceptional AI-powered digital experiences. Currently, I’m focused on leveraging automation, RAG, and advanced prompting to build human-centered products.
        </p>
        <div className="mt-8 animate-fade-in-up" style={{ animationDelay: '500ms' }}>
          <a href="#projects">
            <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/10 hover:text-primary">
              Check out my projects
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}
