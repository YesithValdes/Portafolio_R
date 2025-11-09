import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Github, ExternalLink } from 'lucide-react';

const projects = PlaceHolderImages.filter(p => p.id.startsWith('project-')).map((p, i) => {
    const technologies = [
        ['React', 'Next.js', 'TypeScript'],
        ['Vue', 'Firebase', 'Tailwind'],
        ['SvelteKit', 'PostgreSQL', 'Stripe'],
        ['React Native', 'GraphQL', 'Apollo'],
    ];
    return {
        ...p,
        title: `Project ${i + 1}`,
        technologies: technologies[i % technologies.length],
    };
});

export default function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="flex items-center mb-12">
        <h2 className="font-headline text-3xl font-bold text-primary whitespace-nowrap">
          <span className="font-mono text-2xl">03.</span> Projects
        </h2>
        <div className="w-full h-[1px] bg-border ml-6"></div>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project, index) => (
          <Card key={project.id} className="bg-card/80 border-border/20 hover:border-primary/50 transition-all duration-300 group flex flex-col">
            <CardHeader className="p-0">
              <div className="relative aspect-video overflow-hidden rounded-t-lg">
                <Image
                  src={project.imageUrl}
                  alt={project.description}
                  data-ai-hint={project.imageHint}
                  width={600}
                  height={400}
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                />
                 <div className="absolute inset-0 bg-background/50"></div>
              </div>
            </CardHeader>
            <CardContent className="p-6 flex-grow">
              <p className="text-sm text-primary font-mono mb-1">Featured Project</p>
              <CardTitle className="font-headline text-xl text-foreground mb-3">{project.title}</CardTitle>
              <CardDescription className="text-muted-foreground bg-card/90 p-4 rounded-md shadow-inner">{project.description}</CardDescription>
            </CardContent>
            <CardFooter className="p-6 pt-0 justify-between">
              <div className="flex flex-wrap gap-2">
                {project.technologies.map(tech => (
                  <Badge key={tech} variant="secondary" className="font-mono text-xs bg-primary/10 text-primary">
                    {tech}
                  </Badge>
                ))}
              </div>
              <div className="flex items-center gap-4">
                 <a href="#" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                    <Github className="h-5 w-5" />
                 </a>
                 <a href="#" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                    <ExternalLink className="h-5 w-5" />
                 </a>
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
}
