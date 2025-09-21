
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, ChevronDown } from 'lucide-react';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import Logo from '@/components/logo';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"


const navLinks = [
  { href: '/', label: 'Home' },
  { 
    label: 'Application',
    children: [
      { href: '/apply', label: 'Apply Now' },
      { href: '/status', label: 'Check Status' },
    ]
  },
  { href: '/staff', label: 'Staff' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/events', label: 'Events' },
];

const moreLinks = [
    { href: '/reports', label: 'Reports' },
    { href: '/feedback', label: 'Feedback' },
];

const Header = () => {
  const pathname = usePathname();

  const renderNavLinks = (isMobile = false) =>
    navLinks.map((link) => {
      if (link.children) {
        if (isMobile) {
          return (
            <div key={link.label}>
              <p className="block py-2 text-lg text-foreground/60">{link.label}</p>
              <div className="pl-4">
                {link.children.map(child => (
                   <Link
                    key={child.href}
                    href={child.href}
                    className={cn(
                      'transition-colors hover:text-primary',
                      pathname === child.href ? 'text-primary' : 'text-foreground/80',
                      'block py-2 text-lg'
                    )}
                  >
                    {child.label}
                  </Link>
                ))}
              </div>
            </div>
          )
        }
        return (
          <DropdownMenu key={link.label}>
              <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className={cn(
                    'text-sm font-medium transition-colors hover:text-primary focus-visible:ring-0 focus-visible:ring-offset-0 p-0',
                    link.children.some(c => c.href === pathname) ? 'text-primary' : 'text-foreground/80',
                    'data-[state=open]:text-primary'
                  )}>
                      {link.label}
                      <ChevronDown className="relative top-[1px] ml-1 h-3 w-3 transition duration-200 group-data-[state=open]:rotate-180" />
                  </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                  {link.children.map((child) => (
                       <DropdownMenuItem key={child.href} asChild>
                          <Link href={child.href}>
                              {child.label}
                          </Link>
                      </DropdownMenuItem>
                  ))}
              </DropdownMenuContent>
          </DropdownMenu>
        );
      }

      return (
        <Link
          key={link.href}
          href={link.href}
          className={cn(
            'transition-colors hover:text-primary',
            pathname === link.href ? 'text-primary' : 'text-foreground/80',
            isMobile ? 'block py-2 text-lg' : 'text-sm font-medium'
          )}
        >
          {link.label}
        </Link>
      )
    });

    const renderMoreLinks = (isMobile = false) => {
        if (isMobile) {
            return moreLinks.map((link) => (
                <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                        'transition-colors hover:text-primary',
                        pathname === link.href ? 'text-primary' : 'text-foreground/80',
                        'block py-2 text-lg'
                    )}
                >
                    {link.label}
                </Link>
            ));
        }

        return (
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="text-sm font-medium transition-colors hover:text-primary focus-visible:ring-0 focus-visible:ring-offset-0 p-0 text-foreground/80 data-[state=open]:text-primary">
                        More
                        <ChevronDown className="relative top-[1px] ml-1 h-3 w-3 transition duration-200 group-data-[state=open]:rotate-180" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start">
                    {moreLinks.map((link) => (
                         <DropdownMenuItem key={link.href} asChild>
                            <Link href={link.href}>
                                {link.label}
                            </Link>
                        </DropdownMenuItem>
                    ))}
                </DropdownMenuContent>
            </DropdownMenu>
        );
    }


  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="mr-4 hidden md:flex">
          <Logo />
        </div>
        
        <div className="flex md:hidden">
            <Sheet>
                <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">Toggle navigation menu</span>
                </Button>
                </SheetTrigger>
                <SheetContent side="left">
                <Logo />
                <nav className="mt-8 flex flex-col space-y-4">
                    {renderNavLinks(true)}
                    {renderMoreLinks(true)}
                </nav>
                </SheetContent>
            </Sheet>
        </div>

        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
            <div className="w-full flex-1 md:w-auto md:flex-none">
                 <div className="flex justify-center md:hidden">
                    <Logo />
                </div>
                <nav className="hidden items-center space-x-6 text-sm font-medium md:flex">
                    {renderNavLinks()}
                    {renderMoreLinks()}
                </nav>
            </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
