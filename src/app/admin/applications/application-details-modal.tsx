
"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import type { Application } from '@/lib/applications-db';

interface ApplicationDetailsModalProps {
  application: Application;
  isOpen: boolean;
  onClose: () => void;
}

const DetailItem = ({ label, value }: { label: string; value?: string | number | null }) => (
  <div>
    <p className="text-sm font-medium text-muted-foreground">{label}</p>
    <p className="text-base text-foreground">{value || 'N/A'}</p>
  </div>
);

export function ApplicationDetailsModal({ application, isOpen, onClose }: ApplicationDetailsModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Application Details</DialogTitle>
          <DialogDescription>
            Reviewing application for <span className="font-semibold text-primary">{application.name}</span> submitted on {new Date(application.date).toLocaleDateString()}.
          </DialogDescription>
        </DialogHeader>
        <Separator />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
          <DetailItem label="Application ID" value={application.id} />
          <DetailItem label="Full Name" value={application.name} />
          <DetailItem label="Age" value={application.age} />
          <DetailItem label="Email" value={application.email} />
          <DetailItem label="Discord Tag" value={application.discordTag} />
          <DetailItem label="Steam Profile URL" value={application.steamUrl} />
          <DetailItem label="How they found us" value={application.howFound} />
          <div className="md:col-span-2">
            <p className="text-sm font-medium text-muted-foreground">Experience</p>
            <p className="text-base text-foreground whitespace-pre-wrap">{application.experience || 'N/A'}</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
