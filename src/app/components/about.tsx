import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';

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
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl font-bold text-primary">
            About Me
          </h2>
        </div>
        
        <div className="grid md:grid-cols-5 gap-8 md:gap-12 items-start">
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

            <div className="md:col-span-2 relative group w-full max-w-sm mx-auto flex items-center justify-center">
            {profileImage && (
                <div className="relative w-64 h-64 md:w-72 md:h-72 group">
                    <div className="absolute inset-0 rounded-full bg-card/80 shadow-2xl transition-all duration-300 group-hover:shadow-glow"></div>
                    <div className="absolute inset-0 rounded-full bg-gradient-radial from-transparent via-transparent to-black/50"></div>
                    <Image
                        src={profileImage.imageUrl}
                        alt={profileImage.description}
                        data-ai-hint={profileImage.imageHint}
                        width={400}
                        height={400}
                        className="relative object-cover w-full h-full rounded-full transition-all duration-300 transform group-hover:scale-105"
                    />
                    <div className="absolute inset-0 rounded-full border-2 border-primary/30 group-hover:border-primary/70 transition-colors duration-300"></div>
                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/10 via-transparent to-black/30 pointer-events-none"></div>
                    <div className="absolute top-[20%] left-[20%] w-1/4 h-1/4 bg-white/10 rounded-full blur-2xl opacity-50 -rotate-45 pointer-events-none transition-all duration-300 group-hover:opacity-80"></div>
                    <div
                        className="absolute inset-0 rounded-full"
                        style={{
                            background:
                            'radial-gradient(circle at center, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0) 50%, rgba(0,0,0,0.5) 95%)',
                        }}
                        ></div>
                </div>
            )}
            </div>
        </div>
      </div>
    </section>
  );
}
