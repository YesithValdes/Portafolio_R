import { Button } from '@/components/ui/button';

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center">
      <div className="container mx-auto px-4 md:px-8 text-left max-w-4xl">
        <p className="font-mono text-primary mb-4 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
          Hi, my name is
        </p>
        <h1 className="font-headline text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground animate-fade-in-up" style={{ animationDelay: '200ms' }}>
          Jane Doe.
        </h1>
        <h2 className="font-headline text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-muted-foreground mt-2 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
          I build things for the web.
        </h2>
        <p className="mt-6 max-w-xl text-muted-foreground animate-fade-in-up" style={{ animationDelay: '400ms' }}>
          I’m a software engineer specializing in building (and occasionally designing) exceptional digital experiences. Currently, I’m focused on building accessible, human-centered products.
        </p>
        <div className="mt-8 animate-fade-in-up" style={{ animationDelay: '500ms' }}>
          <a href="#projects">
            <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/10">
              Check out my projects
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}
