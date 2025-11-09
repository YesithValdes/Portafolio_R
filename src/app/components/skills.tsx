'use client';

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

const duplicatedSkills = [...skills, ...skills];

export default function Skills() {
  return (
    <section id="skills" className="py-32">
      <div className="text-center mb-12">
        <h2 className="font-headline text-3xl font-bold text-primary">
          Technical Skills
        </h2>
      </div>
      <div 
        className="w-full max-w-4xl mx-auto overflow-hidden carousel-container"
        style={{ maskImage: 'linear-gradient(to right, rgba(0,0,0,0), black 20%, black 80%, rgba(0,0,0,0))' }}
      >
        <div className="flex w-max carousel-slide">
          {duplicatedSkills.map((skill, index) => (
            <div key={index} className="flex-shrink-0 px-10">
              <div className="flex flex-col items-center gap-4 text-center">
                <div className="p-4 rounded-full bg-card/80 transition-all duration-300 ease-in-out hover:bg-primary/10 hover:drop-shadow-glow">
                  {skill.icon}
                </div>
                <p className="font-mono text-sm text-gray-300">{skill.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
