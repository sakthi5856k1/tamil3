
'use client';

import { useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { deleteStaffMember } from '@/lib/staff-db';
import { useToast } from '@/hooks/use-toast';
import { Trash2, Loader2 } from 'lucide-react';

interface DeleteStaffButtonProps {
  staffId: string;
}

export function DeleteStaffButton({ staffId }: DeleteStaffButtonProps) {
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleDelete = () => {
    if (confirm('Are you sure you want to remove this staff member?')) {
      startTransition(async () => {
        try {
          await deleteStaffMember(staffId);
          toast({
            title: 'Staff Member Removed',
            description: 'The staff member has been removed from the team.',
          });
        } catch (error) {
          toast({
            variant: 'destructive',
            title: 'Error',
            description: 'Failed to remove the staff member. Please try again.',
          });
        }
      });
    }
  };

  return (
    <Button
      variant="destructive"
      size="icon"
      onClick={handleDelete}
      disabled={isPending}
      className="h-8 w-8"
    >
      {isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
      <span className="sr-only">Delete Staff Member</span>
    </Button>
  );
}
