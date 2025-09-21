import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const newsItems = [
  {
    id: 1,
    title: 'SCS Software Releases Update 1.50',
    date: 'July 18, 2024',
    excerpt: 'The latest update for Euro Truck Simulator 2 brings a refreshed UI, new content, and performance improvements.',
    imageId: 'news-1',
    category: 'SCS Updates'
  },
  {
    id: 2,
    title: 'TruckersMP Summer Event Announced',
    date: 'July 15, 2024',
    excerpt: 'Join thousands of players for the annual TruckersMP summer convoy event, featuring custom routes and special rewards.',
    imageId: 'news-2',
    category: 'TruckersMP Updates'
  },
  {
    id: 3,
    title: 'ProMods 2.70 Now Available',
    date: 'July 12, 2024',
    excerpt: 'The ProMods team has released their latest map expansion, adding new cities and roads across Europe.',
    imageId: 'news-3',
    category: 'Promods Update'
  },
];

const NewsSection = () => {
  return (
    <section id="news" className="py-20 bg-card">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">Latest News</h2>
          <p className="text-muted-foreground mt-2">
            Stay updated with the latest news and announcements.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsItems.map(item => {
            const image = PlaceHolderImages.find(img => img.id === item.imageId);
            return (
              <Card key={item.id} className="overflow-hidden flex flex-col bg-background hover:border-primary/50 transition-colors">
                {image && (
                  <div className="aspect-video relative">
                    <Image
                      src={image.imageUrl}
                      alt={item.title}
                      fill
                      className="object-cover"
                      data-ai-hint={image.imageHint}
                    />
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="font-headline">{item.title}</CardTitle>
                  <div className="flex justify-between items-center">
                    <p className="text-xs text-muted-foreground">{item.date}</p>
                    <p className="text-xs font-semibold text-primary">{item.category}</p>
                  </div>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-sm text-muted-foreground">{item.excerpt}</p>
                </CardContent>
                <CardFooter>
                  <Button variant="link" asChild className="p-0 h-auto">
                    <Link href="#">
                      Read More <ArrowRight className="w-4 h-4 ml-1" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
