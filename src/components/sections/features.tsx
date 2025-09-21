import { Button } from '@/components/ui/button';
import { features } from '@/lib/features';
import Link from 'next/link';

const FeaturesSection = () => {
  return (
    <section id="features" className="py-20 bg-card">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">Our Features</h2>
          <p className="text-muted-foreground mt-2">Discover what makes our community unique.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.slice(0, 6).map((feature) => (
            <div key={feature.title} className="bg-background border p-6 rounded-lg shadow-md hover:shadow-primary/20 hover:scale-105 transition-all duration-300 flex flex-col items-center text-center animated-border-glow">
              <div className="mb-4">{feature.icon}</div>
              <h3 className="font-headline text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm flex-grow">{feature.description}</p>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Button variant="outline" asChild>
            <Link href="/features">View All Features</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
