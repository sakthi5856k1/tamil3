
'use client';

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
import { useTransition } from 'react';
import { addStaffMember } from '@/lib/staff-db';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const staffSchema = z.object({
  name: z.string().min(2, 'Please enter a valid name.'),
  position: z.string({ required_error: 'Please select a position.' }),
  truckersmpUrl: z.string().url('Please enter a valid TruckersMP profile URL.'),
  imageUrl: z.string().url('Please enter a valid image URL.'),
});

type StaffFormValues = z.infer<typeof staffSchema>;

const positions = [
  "Managing Director",
  "Hr Team",
  "Media Team",
  "Event Team",
  "Trainer",
];

export default function AddStaffForm() {
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const form = useForm<StaffFormValues>({
    resolver: zodResolver(staffSchema),
    defaultValues: {
      name: '',
      position: undefined,
      truckersmpUrl: '',
      imageUrl: '',
    },
  });

  function onSubmit(data: StaffFormValues) {
    startTransition(async () => {
      try {
        await addStaffMember(data);
        toast({
          title: 'Staff Member Added',
          description: `${data.name} has been added to the team.`,
        });
        form.reset();
      } catch (error) {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: 'Failed to add staff member. Please try again.',
        });
      }
    });
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Add New Staff Member</CardTitle>
        <CardDescription>
          Enter the details of the new staff member to add them to the team roster.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name</FormLabel>
                    <FormControl>
                      <Input placeholder="John Doe" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="position"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Position / Role</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a position" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {positions.map(pos => (
                          <SelectItem key={pos} value={pos}>{pos}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
             <FormField
              control={form.control}
              name="imageUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Image URL</FormLabel>
                  <FormControl>
                    <Input placeholder="https://example.com/avatar.png" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="truckersmpUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>TruckersMP Profile URL</FormLabel>
                  <FormControl>
                    <Input placeholder="https://truckersmp.com/user/..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isPending}>
              {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Add Staff Member
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
