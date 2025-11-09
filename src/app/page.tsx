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
        <div className="relative">
          <div className="absolute inset-0 bg-black opacity-50 z-0"></div>
          <div
            className="absolute inset-0 z-0 bg-cover bg-center"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')" }}
          ></div>
          <div className="relative z-10">
            <Hero />
          </div>
        </div>

        <div className="container mx-auto px-4 md:px-8">
          <div className="relative py-16">
            <div className="absolute inset-0 bg-black opacity-60 z-0 rounded-lg"></div>
            <div
              className="absolute inset-0 z-0 bg-cover bg-center rounded-lg"
              style={{ backgroundImage: "url('https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')" }}
            ></div>
            <div className="relative z-10 p-8">
              <AnimatedSection>
                <About />
              </AnimatedSection>
            </div>
          </div>
          
          <div className="relative py-16 my-16">
            <div className="absolute inset-0 bg-black opacity-60 z-0 rounded-lg"></div>
            <div
              className="absolute inset-0 z-0 bg-cover bg-center rounded-lg"
              style={{ backgroundImage: "url('https://images.unsplash.com/photo-1506704599-32213704b769?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')" }}
            ></div>
            <div className="relative z-10 p-8">
              <AnimatedSection>
                <Skills />
              </AnimatedSection>
            </div>
          </div>

          <div className="relative py-16 my-16">
            <div className="absolute inset-0 bg-black opacity-60 z-0 rounded-lg"></div>
            <div
              className="absolute inset-0 z-0 bg-cover bg-center rounded-lg"
              style={{ backgroundImage: "url('https://images.unsplash.com/photo-1511377134814-a95a49474987?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')" }}
            ></div>
            <div className="relative z-10 p-8">
              <AnimatedSection>
                <Projects />
              </AnimatedSection>
            </div>
          </div>

          <div className="relative py-16 my-16">
            <div className="absolute inset-0 bg-black opacity-60 z-0 rounded-lg"></div>
             <div
              className="absolute inset-0 z-0 bg-cover bg-center rounded-lg"
              style={{ backgroundImage: "url('https://images.unsplash.com/photo-1534447677768-be436a0979f9?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')" }}
            ></div>
            <div className="relative z-10 p-8">
              <AnimatedSection>
                <Contact />
              </AnimatedSection>
            </div>
          </div>

        </div>
      </main>
      <Footer />
    </div>
  );
}
