'use client';
import { useRef } from 'react';
import Autoplay from "embla-carousel-autoplay"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"
import {
  N8nIcon,
  PromptingIcon,
  AiPlatformsIcon,
  GeminiIcon,
  ChatGptIcon,
  ClaudeIcon,
  GrokIcon,
  PerplexityIcon,
  GithubIcon,
} from './tech-icons';
import { cn } from '@/lib/utils';

const skills = [
  { name: 'n8n', icon: <N8nIcon className="h-10 w-10" /> },
  { name: 'Prompting', icon: <PromptingIcon className="h-10 w-10" /> },
  { name: 'AI Platforms', icon: <AiPlatformsIcon className="h-10 w-10" /> },
  { name: 'Gemini', icon: <GeminiIcon className="h-10 w-10" /> },
  { name: 'ChatGPT', icon: <ChatGptIcon className="h-10 w-10" /> },
  { name: 'Claude', icon: <ClaudeIcon className="h-10 w-10" /> },
  { name: 'Grok', icon: <GrokIcon className="h-10 w-10" /> },
  { name: 'Perplexity', icon: <PerplexityIcon className="h-10 w-10" /> },
  { name: 'GitHub', icon: <GithubIcon className="h-10 w-10" /> },
];

const duplicatedSkills = [...skills, ...skills, ...skills, ...skills];

export default function Skills() {
    const plugin = useRef(
        Autoplay({ delay: 1000, stopOnInteraction: false, stopOnMouseEnter: true, stopOnFocusIn: false })
    )
  return (
    <section id="skills" className="py-32">
      <div className="text-center mb-12">
        <h2 className="font-headline text-3xl font-bold text-primary">
          Skills
        </h2>
      </div>
      <Carousel
        plugins={[plugin.current]}
        opts={{
          align: "start",
          loop: true,
        }}
        className="w-full max-w-4xl mx-auto"
      >
        <CarouselContent className="-ml-1 [mask-image:linear-gradient(to_right,rgba(0,0,0,0)_0%,rgb(0,0,0)_10%,rgb(0,0,0)_90%,rgba(0,0,0,0)_100%)]">
          {duplicatedSkills.map((skill, index) => (
            <CarouselItem key={index} className="basis-auto pl-10">
                <div className="flex flex-col items-center gap-4 text-center">
                    <div className="p-4 rounded-full bg-card/80 transition-all duration-300 ease-in-out hover:bg-primary/10 hover:drop-shadow-glow">
                    {skill.icon}
                    </div>
                    <p className="font-mono text-sm text-gray-300">{skill.name}</p>
                </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </section>
  );
}
