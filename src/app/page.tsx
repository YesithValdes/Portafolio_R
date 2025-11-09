import Header from '@/app/components/header';
import Hero from '@/app/components/hero';
import About from '@/app/components/about';
import Skills from '@/app/components/skills';
import Projects from '@/app/components/projects';
import Contact from '@/app/components/contact';
import Footer from '@/app/components/footer';

export default function Home() {
  return (
    <div className="bg-background text-foreground">
      <Header />
      <main>
        <div className="md:relative">
          <div className="md:sticky top-0 h-screen flex flex-col items-center justify-center bg-background">
            <Hero />
          </div>
          <div className="md:sticky top-0 md:h-screen flex flex-col items-center justify-center bg-background py-16 md:py-0">
            <div className="container mx-auto px-4 md:px-8">
                <About />
            </div>
          </div>
          <div className="md:sticky top-0 md:h-screen flex flex-col items-center justify-center bg-background py-16 md:py-0">
             <div className="container mx-auto px-4 md:px-8">
                <Skills />
            </div>
          </div>
          <div className="md:sticky top-0 md:h-screen flex flex-col items-center justify-center bg-background py-16 md:py-0">
             <div className="container mx-auto px-4 md:px-8">
                <Projects />
            </div>
          </div>
           <div className="md:sticky top-0 h-screen flex flex-col items-center justify-center bg-background py-16 md:py-0">
             <div className="container mx-auto px-4 md:px-8">
                <Contact />
            </div>
          </div>
        </div>
      </main>
      <div className="container mx-auto px-4 md:px-8">
        <Footer />
      </div>
    </div>
  );
}
