import Header from '@/app/components/header';
import Hero from '@/app/components/hero';
import About from '@/app/components/about';
import Skills from '@/app/components/skills';
import Projects from '@/app/components/projects';
import Contact from '@/app/components/contact';
import Footer from '@/app/components/footer';
import { AnimatedSection } from '@/app/components/animated-section';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-grow">
        <Hero />

        <div className="container mx-auto px-4 md:px-8">
          <AnimatedSection>
            <About />
          </AnimatedSection>
          
          <AnimatedSection>
            <Skills />
          </AnimatedSection>

          <AnimatedSection>
            <Projects />
          </AnimatedSection>

          <AnimatedSection>
            <Contact />
          </AnimatedSection>
        </div>
      </main>
      <Footer />
    </div>
  );
}
