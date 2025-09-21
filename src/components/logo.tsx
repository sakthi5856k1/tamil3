import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@/lib/utils';

type LogoProps = {
  className?: string;
};

const Logo = ({ className }: LogoProps) => {
  return (
    <Link
      href="/"
      className={cn(
        'flex items-center gap-2',
        className
      )}
    >
      <Image
        src="https://media.discordapp.net/attachments/812969396540145694/1419200715330687076/logo.png?ex=68d0e52a&is=68cf93aa&hm=7e58109888f3bab025b0be98cf104c51cc7054a945cc9b425239f60f0c6388f6&=&format=webp&quality=lossless"
        alt="TAMIL PASANGA Logo"
        width={40}
        height={40}
        className="h-8 w-8 md:h-10 md:w-10"
      />
      <span className="font-headline text-lg font-bold tracking-tight animated-gradient-text">
        TAMIL PASANGA
      </span>
    </Link>
  );
};

export default Logo;
