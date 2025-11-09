import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';

export default function About() {
  const profileImage = PlaceHolderImages.find(p => p.id === 'about-me');
  const backgroundImage = PlaceHolderImages.find(p => p.id === 'project-4');

  return (
    <section id="about" className="relative py-24 rounded-lg overflow-hidden">
      {backgroundImage && (
        <>
            <Image
                src={backgroundImage.imageUrl}
                alt="Abstract background"
                fill
                className="object-cover"
                data-ai-hint="abstract background"
            />
            <div className="absolute inset-0 bg-background/90"></div>
        </>
      )}
      <div className='relative'>
        <div className="flex items-center mb-8">
            <h2 className="font-headline text-3xl font-bold text-primary whitespace-nowrap">
            <span className="font-mono text-2xl">01.</span> About Me
            </h2>
            <div className="w-full h-[1px] bg-border ml-6"></div>
        </div>
        
        <div className="grid md:grid-cols-5 gap-8 md:gap-12 items-start">
            <div className="md:col-span-3 space-y-4 text-gray-300">
            <p>
                Hello! I&apos;m Jane, a software engineer with a passion for creating dynamic and user-friendly web applications. My journey into web development started with a simple curiosity for how things work on the internet, which has since grown into a fulfilling career.
            </p>
            <p>
                I enjoy the process of turning complex problems into beautiful, interactive designs. I&apos;m constantly learning new technologies and improving my skills to keep up with the ever-evolving world of web development.
            </p>
            <p>
                When I&apos;m not coding, you can find me exploring new hiking trails, trying out new coffee shops, or getting lost in a good book.
            </p>
            </div>

            <div className="md:col-span-2 relative group w-full max-w-sm mx-auto">
            {profileImage && (
                <div className="relative w-full aspect-square rounded-lg overflow-hidden">
                    <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-300 z-10"></div>
                    <div className="absolute top-4 left-4 w-full h-full border-2 border-primary rounded-lg group-hover:top-3 group-hover:left-3 transition-all duration-300"></div>
                    <Image
                    src={profileImage.imageUrl}
                    alt={profileImage.description}
                    data-ai-hint={profileImage.imageHint}
                    width={400}
                    height={400}
                    className="object-cover w-full h-full rounded-lg filter grayscale group-hover:grayscale-0 transition-all duration-300"
                    />
                </div>
            )}
            </div>
        </div>
      </div>
    </section>
  );
}
