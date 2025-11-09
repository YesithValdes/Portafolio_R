import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';
import { N8nIcon, PromptingIcon } from './tech-icons';

export default function About() {
  const profileImage = PlaceHolderImages.find(p => p.id === 'about-me');
  const backgroundImage = PlaceHolderImages.find(p => p.id === 'project-4');

  return (
    <section id="about" className="relative py-24 rounded-lg overflow-hidden">
      <div className="absolute inset-0 bg-background"></div>
      {backgroundImage && (
        <>
            <Image
                src={backgroundImage.imageUrl}
                alt="Abstract background"
                fill
                className="object-cover opacity-10"
                data-ai-hint="abstract background"
            />
            <div className="absolute inset-0 bg-background/90"></div>
        </>
      )}
      <div className='relative'>
        <div className="mb-12">
          <h2 className="font-headline text-3xl font-bold text-primary">
            About Me
          </h2>
        </div>
        
        <div className="grid md:grid-cols-5 gap-8 md:gap-12 items-center">
            <div className="md:col-span-3 space-y-4 text-gray-300">
            <p>
                Hello! I&apos;m Alexis, an AI solutions developer with a passion for creating intelligent and automated systems. My journey into AI began with a deep curiosity for how machines can learn and solve complex problems, which has evolved into a career of building practical and impactful AI-driven applications.
            </p>
            <p>
                I specialize in using tools like Retrieval-Augmented Generation (RAG) and advanced prompting techniques to create powerful solutions. I enjoy designing everything from automated workflows to dynamic websites and landing pages, always with a focus on this ever-evolving AI environment.
            </p>
            <p>
                When I&apos;m not architecting AI models, you can find me exploring the latest research papers, experimenting with new platforms, or contributing to open-source projects.
            </p>
            </div>

            <div className="md:col-span-2 relative w-full max-w-sm mx-auto flex items-center justify-center">
            {profileImage && (
                <div className="solar-system-container">
                    <div 
                        className="sun"
                        style={{ backgroundImage: `url('${profileImage.imageUrl}')` }}
                    ></div>
                    <div className="orbit orbit-1">
                        <div className="planet planet-mercury flex items-center justify-center">
                            <N8nIcon className='h-4 w-4' />
                        </div>
                    </div>
                    <div className="orbit orbit-2">
                        <div className="planet planet-venus flex items-center justify-center">
                            <PromptingIcon className='h-5 w-5' />
                        </div>
                    </div>
                </div>
            )}
            </div>
        </div>
      </div>
    </section>
  );
}
