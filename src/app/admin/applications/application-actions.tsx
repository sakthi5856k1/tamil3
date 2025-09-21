
"use client";

import { useState, useTransition } from 'react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, CheckCircle, XCircle, Eye } from 'lucide-react';
import { updateApplicationStatus } from '@/lib/applications-db';
import type { Application } from '@/lib/applications-db';
import { ApplicationDetailsModal } from './application-details-modal';
import { useToast } from '@/hooks/use-toast';

interface ApplicationActionsProps {
  application: Application;
}

export function ApplicationActions({ application }: ApplicationActionsProps) {
  const [isPending, startTransition] = useTransition();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { toast } = useToast();

  const handleUpdateStatus = (status: 'Approved' | 'Rejected') => {
    startTransition(async () => {
      await updateApplicationStatus(application.id, status);
      toast({
        title: 'Status Updated',
        description: `Application from ${application.name} has been ${status.toLowerCase()}.`,
      });
    });
  };

  return (
    <>
      <ApplicationDetailsModal
        application={application}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="h-8 w-8 p-0">
            <span className="sr-only">Open menu</span>
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>Actions</DropdownMenuLabel>
          <DropdownMenuItem onClick={() => setIsModalOpen(true)}>
            <Eye className="mr-2 h-4 w-4" />
            View Application
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={() => handleUpdateStatus('Approved')}
            disabled={isPending}
            className="text-green-500 focus:text-green-600 focus:bg-green-500/10"
          >
            <CheckCircle className="mr-2 h-4 w-4" />
            Approve
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => handleUpdateStatus('Rejected')}
            disabled={isPending}
            className="text-red-500 focus:text-red-600 focus:bg-red-500/10"
          >
            <XCircle className="mr-2 h-4 w-4" />
            Deny
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
}
