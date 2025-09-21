import { features } from '@/lib/features';

export default function FeaturesPage() {
  return (
    <div className="container py-12">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="font-headline text-4xl md:text-5xl font-bold">All Features</h1>
          <p className="text-muted-foreground mt-3 max-w-2xl mx-auto">
            Explore the full range of features that make our VTC a top choice for virtual truckers.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div key={feature.title} className="bg-card p-6 rounded-lg shadow-sm hover:shadow-primary/20 hover:scale-105 transition-all duration-300 flex flex-col items-center text-center">
              <div className="mb-4">{feature.icon}</div>
              <h3 className="font-headline text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm flex-grow">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
