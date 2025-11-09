import { Button } from '@/components/ui/button';

export default function Contact() {
  return (
    <section id="contact" className="py-32 text-center">
      <div className="max-w-xl mx-auto">
        <h2 className="font-mono text-primary mb-4">
          04. What&apos;s Next?
        </h2>
        <h3 className="font-headline text-4xl md:text-5xl font-bold text-foreground mb-4">
          Get In Touch
        </h3>
        <p className="text-muted-foreground mb-8">
          I&apos;m currently open to new opportunities and my inbox is always open. Whether you have a question or just want to say hi, I&apos;ll do my best to get back to you!
        </p>
        <a href="mailto:example@example.com">
          <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/10 h-14 px-10 text-base">
            Say Hello
          </Button>
        </a>
      </div>
    </section>
  );
}
