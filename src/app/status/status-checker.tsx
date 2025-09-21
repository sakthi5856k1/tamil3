"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Loader2, AlertCircle, CheckCircle, Clock, Search } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { getApplicationStatus } from '@/lib/applications-db';
import Link from 'next/link';

const statusSchema = z.object({
  applicationId: z.string().min(1, 'Please enter your application ID.'),
});

type StatusFormValues = z.infer<typeof statusSchema>;

type Status = 'Pending' | 'Approved' | 'Rejected' | null;

type StatusInfo = {
    [key in NonNullable<Status>]: {
        text: string;
        icon: JSX.Element;
        badgeVariant: 'secondary' | 'default' | 'destructive';
        className?: string;
        message: React.ReactNode;
    }
}

const statusInfo: StatusInfo = {
  Pending: {
    text: 'Under Review',
    icon: <Clock className="w-5 h-5 mr-2" />,
    badgeVariant: 'secondary',
    message: 'Your application is currently being reviewed by our staff. Please check back later.'
  },
  Approved: {
    text: 'Approved',
    icon: <CheckCircle className="w-5 h-5 mr-2 text-green-500" />,
    badgeVariant: 'default',
    className: 'bg-green-500/20 text-green-400 border-green-500/30',
    message: (
      <>
        Congratulations! Your application has been approved. Go To Discord Server Tag Hr Team{' '}
        <Link href="https://discord.gg/m8jvP8DtMm" target="_blank" rel="noopener noreferrer" className="text-primary underline">
          https://discord.gg/m8jvP8DtMm
        </Link>
      </>
    )
  },
  Rejected: {
    text: 'Rejected',
    icon: <AlertCircle className="w-5 h-5 mr-2 text-red-500" />,
    badgeVariant: 'destructive',
    message: 'We regret to inform you that your application was not successful at this time. You are welcome to re-apply in the future.'
  }
};


export default function StatusChecker() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<Status | 'Not Found'>(null);
  const [checkedId, setCheckedId] = useState<string | null>(null);

  const form = useForm<StatusFormValues>({
    resolver: zodResolver(statusSchema),
    defaultValues: {
      applicationId: '',
    },
  });

  async function onSubmit(data: StatusFormValues) {
    setIsSubmitting(true);
    setStatus(null);
    setCheckedId(data.applicationId);
    
    const result = await getApplicationStatus(data.applicationId);
    setStatus(result);
    
    setIsSubmitting(false);
    form.reset();
  }
  
  return (
    <Card className="bg-card">
      <CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex items-start gap-4">
            <FormField
              control={form.control}
              name="applicationId"
              render={({ field }) => (
                <FormItem className="flex-grow">
                  <FormLabel className="sr-only">Application ID</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter your Application ID (e.g., TP-0001)" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isSubmitting} className="font-bold">
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Checking...
                </>
              ) : (
                'Check Status'
              )}
            </Button>
          </form>
        </Form>
      </CardHeader>
      
      {status && checkedId && (
        <CardContent>
          <div className="border rounded-lg p-6">
            <div className="flex justify-between items-center mb-4">
              <div>
                <p className="text-sm text-muted-foreground">Status for ID:</p>
                <p className="font-mono text-foreground">{checkedId}</p>
              </div>
              {status !== 'Not Found' && (
                <Badge variant={statusInfo[status].badgeVariant} className={cn('text-sm', statusInfo[status].className)}>
                  {statusInfo[status].icon}
                  {statusInfo[status].text}
                </Badge>
              )}
            </div>
            {status === 'Not Found' ? (
                 <div className="flex items-center text-muted-foreground">
                    <Search className="w-5 h-5 mr-2" />
                    <p>Application ID not found. Please double-check the ID and try again.</p>
                 </div>
            ) : (
                <p className="text-muted-foreground">{statusInfo[status].message}</p>
            )}
          </div>
        </CardContent>
      )}
    </Card>
  );
}
