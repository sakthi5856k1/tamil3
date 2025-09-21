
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
import { Textarea } from '@/components/ui/textarea';
import { useTransition } from 'react';
import { addGalleryImage } from '@/lib/gallery-db';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

const imageSchema = z.object({
  imageUrl: z.string().url('Please enter a valid URL.'),
  description: z.string().max(100, 'Description cannot be more than 100 characters.').optional(),
});

type ImageFormValues = z.infer<typeof imageSchema>;

export default function AddImageForm() {
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const form = useForm<ImageFormValues>({
    resolver: zodResolver(imageSchema),
    defaultValues: {
      imageUrl: '',
      description: '',
    },
  });

  function onSubmit(data: ImageFormValues) {
    startTransition(async () => {
      try {
        await addGalleryImage(data);
        toast({
          title: 'Image Added',
          description: 'The new image has been added to the gallery.',
        });
        form.reset();
      } catch (error) {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: 'Failed to add the image. Please try again.',
        });
      }
    });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="imageUrl"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Image URL</FormLabel>
              <FormControl>
                <Input placeholder="https://example.com/image.jpg" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description (Optional)</FormLabel>
              <FormControl>
                <Textarea placeholder="A brief description of the image..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" disabled={isPending}>
          {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Add Image
        </Button>
      </form>
    </Form>
  );
}
