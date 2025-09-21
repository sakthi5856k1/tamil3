
import Link from 'next/link';
import { Mail, MessageCircle, Truck } from 'lucide-react';
import Logo from '@/components/logo';

const Footer = () => {
  return (
    <footer className="bg-card text-card-foreground border-t">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Logo />
            <p className="text-sm text-muted-foreground">
              TAMIL PASANGA – The beginning to endless roads.
            </p>
          </div>

          <div>
            <h3 className="font-headline font-semibold mb-4">Get in Touch</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="mailto:support@tamilpasanga.com" className="flex items-center gap-2 hover:text-primary transition-colors"><Mail className="w-4 h-4" /> Email</a></li>
              <li><a href="https://discord.gg/m8jvP8DtMm" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors"><MessageCircle className="w-4 h-4" /> Discord</a></li>
              <li><a href="https://truckersmp.com/vtc/73933" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors"><Truck className="w-4 h-4" /> TruckersMP</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-headline font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li><Link href="/#features" className="hover:text-primary transition-colors">Features</Link></li>
              <li><Link href="/#achievements" className="hover:text-primary transition-colors">Our Achievements</Link></li>
              <li><Link href="/apply" className="hover:text-primary transition-colors">Apply Now</Link></li>
              <li><Link href="/admin" className="hover:text-primary transition-colors">Admin Panel</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-headline font-semibold mb-4">Support Us</h3>
            <p className="text-sm text-muted-foreground mb-2">Help us grow by supporting us on:</p>
            <ul className="space-y-2 text-sm">
              <li><a href="https://truckersmp.com/vtc/73933" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">TruckersMP VTC page</a></li>
              <li><a href="https://discord.gg/m8jvP8DtMm" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Discord</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t pt-6 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} TAMIL PASANGA. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
