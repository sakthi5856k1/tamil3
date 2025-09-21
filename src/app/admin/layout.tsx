
'use client';

import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { LayoutDashboard, FileText, Settings, Users, Image, Calendar, LogOut } from 'lucide-react';
import { cn } from '@/lib/utils';
import Logo from '@/components/logo';
import { Button } from '@/components/ui/button';

const navLinks = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/applications', label: 'Applications', icon: FileText },
  { href: '/admin/staff', label: 'Staff', icon: Users, disabled: false },
  { href: '/admin/gallery', label: 'Gallery', icon: Image, disabled: false },
  { href: '/admin/events', label: 'Events', icon: Calendar, disabled: true },
  { href: '/admin/settings', label: 'Site Settings', icon: Settings, disabled: true },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('tp-admin-auth');
    router.replace('/admin/login');
  };
  
  // If we are on the login page, render only the children which is the login form.
  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen">
      <aside className="w-64 border-r bg-card p-4 flex flex-col">
        <div className="mb-8">
          <Logo />
        </div>
        <nav className="flex flex-col gap-2 flex-grow">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.disabled ? '#' : link.href}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary',
                pathname === link.href && 'bg-muted text-primary',
                link.disabled && 'cursor-not-allowed opacity-50'
              )}
            >
              <link.icon className="h-4 w-4" />
              {link.label}
            </Link>
          ))}
        </nav>
         <Button variant="outline" onClick={handleLogout}>
          <LogOut className="mr-2 h-4 w-4" />
          Logout
        </Button>
      </aside>
      <main className="flex-1 p-8 bg-background">
        {children}
      </main>
    </div>
  );
}
