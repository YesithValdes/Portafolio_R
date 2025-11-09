import {
  NextjsIcon,
  ReactIcon,
  TailwindIcon,
  TypescriptIcon,
  JavascriptIcon,
  NodejsIcon,
  FirebaseIcon,
  GitIcon,
} from './tech-icons';

const skills = [
  { name: 'JavaScript', icon: <JavascriptIcon className="h-10 w-10" /> },
  { name: 'TypeScript', icon: <TypescriptIcon className="h-10 w-10" /> },
  { name: 'React', icon: <ReactIcon className="h-10 w-10" /> },
  { name: 'Next.js', icon: <NextjsIcon className="h-10 w-10" /> },
  { name: 'Node.js', icon: <NodejsIcon className="h-10 w-10" /> },
  { name: 'Tailwind CSS', icon: <TailwindIcon className="h-10 w-10" /> },
  { name: 'Firebase', icon: <FirebaseIcon className="h-10 w-10" /> },
  { name: 'Git', icon: <GitIcon className="h-10 w-10" /> },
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
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
        {skills.map((skill) => (
          <div key={skill.name} className="flex flex-col items-center gap-4 text-center">
            <div className="p-4 rounded-full bg-card/50 transition-all duration-300 ease-in-out hover:bg-primary/10 hover:drop-shadow-glow">
              {skill.icon}
            </div>
            <p className="font-mono text-sm text-muted-foreground">{skill.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
