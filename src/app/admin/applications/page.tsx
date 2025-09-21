
'use client';

import { getAllApplications } from '@/lib/applications-db';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { ApplicationActions } from './application-actions';
import withAuth from '@/components/with-auth';
import type { Application } from '@/lib/applications-db';
import { useEffect, useState } from 'react';

function AdminApplicationsPage() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchApplications() {
      const data = await getAllApplications();
      setApplications(data);
      setLoading(false);
    }
    fetchApplications();
  }, []);

  const statusVariant: { [key: string]: 'default' | 'secondary' | 'destructive' } = {
    Approved: 'default',
    Pending: 'secondary',
    Rejected: 'destructive',
    'Manual Review': 'secondary'
  };

  const statusClass = {
     Approved: 'bg-green-500/20 text-green-400 border-green-500/30',
     Rejected: 'bg-red-500/20 text-red-400 border-red-500/30',
  }

  if (loading) {
    return <div>Loading...</div>
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Applications</CardTitle>
        <CardDescription>View and manage all submitted applications.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {applications.length > 0 ? (
              applications.map((app) => (
                <TableRow key={app.id}>
                  <TableCell className="font-medium">{app.name}</TableCell>
                  <TableCell>{app.email}</TableCell>
                  <TableCell>{new Date(app.date).toLocaleDateString()}</TableCell>
                  <TableCell>
                    <Badge variant={statusVariant[app.status] || 'secondary'} className={cn(statusClass[app.status as keyof typeof statusClass])}>
                        {app.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <ApplicationActions application={app} />
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} className="text-center">
                  No applications found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

export default withAuth(AdminApplicationsPage);
