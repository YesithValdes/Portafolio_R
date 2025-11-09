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

export default function Skills() {
  return (
    <section id="skills" className="py-24">
      <div className="flex items-center mb-12">
        <h2 className="font-headline text-3xl font-bold text-primary whitespace-nowrap">
          <span className="font-mono text-2xl">02.</span> Skills
        </h2>
        <div className="w-full h-[1px] bg-border ml-6"></div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8">
        {skills.map((skill) => (
          <div key={skill.name} className="flex flex-col items-center gap-4 text-center">
            <div className="p-4 rounded-full bg-card/80 transition-all duration-300 ease-in-out hover:bg-primary/10 hover:drop-shadow-glow">
              {skill.icon}
            </div>
            <p className="font-mono text-sm text-gray-300">{skill.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
