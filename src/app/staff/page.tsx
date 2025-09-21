
import { getStaff, Staff } from '@/lib/staff-db';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const positionOrder: Staff['position'][] = [
  "Managing Director",
  "Hr Team",
  "Media Team",
  "Event Team",
  "Trainer",
];

export default async function StaffPage() {
  const staff = await getStaff();

  const groupedStaff = positionOrder.reduce((acc, position) => {
    const members = staff.filter((member) => member.position === position);
    if (members.length > 0) {
      acc[position] = members;
    }
    return acc;
  }, {} as Record<string, Staff[]>);

  return (
    <div className="container py-12">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">Our Team</h1>
        <p className="text-muted-foreground mt-3 max-w-2xl mx-auto">
          Meet the dedicated individuals who drive our community forward.
        </p>
      </div>

      {staff.length > 0 ? (
        <div className="space-y-12">
          {positionOrder.map((position) => {
            const members = groupedStaff[position];
            if (!members || members.length === 0) return null;

            return (
              <section key={position}>
                <div className="text-center mb-8">
                    <div className={cn("inline-block p-1 rounded-lg", "animated-border-glow")}>
                        <h2 className="font-headline text-3xl font-bold bg-background px-6 py-2 rounded-md">{position}</h2>
                    </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 justify-items-center">
                  {members.map((member) => (
                    <Card key={member.id} className={cn("overflow-hidden group text-center flex flex-col w-full max-w-[255px] transition-transform duration-300 hover:scale-105", "animated-border-glow")}>
                      <div className="relative aspect-[5/6.5] w-full">
                        <Image
                          src={member.imageUrl}
                          alt={member.name}
                          fill
                          className="object-cover"
                        />
                         <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                         <div className="absolute bottom-0 w-full p-4 text-white">
                            <h3 className="font-bold text-lg">{member.name}</h3>
                            <p className="text-sm text-white/80">{member.position}</p>
                         </div>
                      </div>
                      <CardContent className="p-4 flex-grow flex flex-col justify-center">
                         <Button asChild variant="outline" size="sm">
                            <Link href={member.truckersmpUrl} target="_blank" rel="noopener noreferrer">
                                TruckersMP Profile
                                <ExternalLink className="ml-2 h-4 w-4" />
                            </Link>
                         </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-20 border-2 border-dashed rounded-lg">
          <p className="text-xl text-muted-foreground">There are no staff members to display at the moment.</p>
        </div>
      )}
    </div>
  );
}
