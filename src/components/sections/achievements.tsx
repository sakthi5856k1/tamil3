
'use client';

import { useEffect, useRef, useState } from 'react';
import { Users, MessageCircle, Eye } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface AnimatedStatProps {
  finalValue: number;
  label: string;
  icon: React.ReactNode;
  duration?: number;
  suffix?: string;
}

const AnimatedStat: React.FC<AnimatedStatProps> = ({ finalValue, label, icon, duration = 2000, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let start = 0;
          const end = finalValue;
          if (start === end) return;

          const range = end - start;
          const increment = end > start ? 1 : -1;
          const stepTime = Math.abs(Math.floor(duration / range));
          
          const timer = setInterval(() => {
            start += increment * Math.ceil(range / (duration / stepTime));
            if ((increment > 0 && start >= end) || (increment < 0 && start <= end)) {
              start = end;
              clearInterval(timer);
            }
            setCount(start);
          }, stepTime);
        }
      },
      {
        threshold: 0.1,
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [finalValue, duration]);

  return (
    <Card ref={ref} className="text-center bg-card/80 backdrop-blur-sm border-border/50">
        <CardHeader className="flex flex-col items-center justify-center">
            {icon}
        </CardHeader>
        <CardContent>
            <p className="text-4xl font-bold text-primary mb-2">
                {count.toLocaleString()}{suffix}
            </p>
            <p className="text-muted-foreground">{label}</p>
        </CardContent>
    </Card>
  );
};


const stats = [
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    value: 50,
    label: 'Active Drivers',
    suffix: '+',
  },
  {
    icon: <MessageCircle className="h-8 w-8 text-primary" />,
    value: 500,
    label: 'Discord Members',
    suffix: '+',
  },
  {
    icon: <Eye className="h-8 w-8 text-primary" />,
    value: 5000,
    label: 'Monthly Website Views',
    suffix: '+',
  },
];

const AchievementsSection = () => {
  const bgImage = PlaceHolderImages.find(img => img.id === 'achievements-bg');
  return (
    <section id="achievements" className="relative py-20 bg-background isolate">
      {bgImage && (
        <>
          <Image
            src={bgImage.imageUrl}
            alt={bgImage.description}
            fill
            className="object-cover -z-10"
            data-ai-hint={bgImage.imageHint}
          />
          <div className="absolute inset-0 bg-black/60 -z-10" />
        </>
      )}
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">Our Stats</h2>
          <p className="text-muted-foreground mt-2">Celebrating our growth and community milestones.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
                <AnimatedStat 
                    key={index}
                    finalValue={stat.value}
                    label={stat.label}
                    icon={stat.icon}
                    suffix={stat.suffix}
                />
            ))}
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;
