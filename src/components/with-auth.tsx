
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function withAuth<P extends object>(
  WrappedComponent: React.ComponentType<P>
) {
  const WithAuthComponent = (props: P) => {
    const router = useRouter();
    const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

    useEffect(() => {
      // This is a simple, insecure client-side check.
      // In a real application, you would use a proper authentication system.
      try {
        const authStatus = localStorage.getItem('tp-admin-auth');
        if (authStatus === 'true') {
          setIsAuthenticated(true);
        } else {
          setIsAuthenticated(false);
          router.replace('/admin/login');
        }
      } catch (error) {
        // This can happen in SSR, localStorage is not available
        setIsAuthenticated(false);
        router.replace('/admin/login');
      }
    }, [router]);

    if (isAuthenticated === null) {
      return (
        <div className="flex min-h-screen items-center justify-center">
          {/* You can add a loading spinner here */}
        </div>
      );
    }
    
    if (!isAuthenticated) {
        // This will be caught by the useEffect and redirected, but as a fallback
        return null;
    }

    return <WrappedComponent {...props} />;
  };

  WithAuthComponent.displayName = `WithAuth(${(WrappedComponent.displayName || WrappedComponent.name || 'Component')})`;

  return WithAuthComponent;
}

