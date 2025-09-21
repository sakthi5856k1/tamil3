import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const HeroSection = () => {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-image');

  return (
    <section className="relative w-full py-20 md:py-32 bg-background isolate">
       {heroImage && (
        <>
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover -z-10"
            data-ai-hint={heroImage.imageHint}
            priority
          />
          <div className="absolute inset-0 bg-black/50 -z-10" />
        </>
      )}
      <div className="container text-center">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4 animated-gradient-text">
          TAMIL PASANGA
        </h1>
        <Card className="max-w-3xl mx-auto bg-card/50 backdrop-blur-sm border-border/50">
          <CardContent className="p-8">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Great Experience, Great Future
            </h2>
            <p className="text-muted-foreground mb-6">
              We focus on quality, not quantity. That’s our motto.
            </p>
            <Button asChild size="lg" className="font-bold text-lg">
              <Link href="/apply">Apply Now</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default HeroSection;
