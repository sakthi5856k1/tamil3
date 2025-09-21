
'use client';

import { useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { deleteGalleryImage } from '@/lib/gallery-db';
import { useToast } from '@/hooks/use-toast';
import { Trash2, Loader2 } from 'lucide-react';

interface DeleteImageButtonProps {
  imageId: string;
}

export function DeleteImageButton({ imageId }: DeleteImageButtonProps) {
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this image?')) {
      startTransition(async () => {
        try {
          await deleteGalleryImage(imageId);
          toast({
            title: 'Image Deleted',
            description: 'The image has been removed from the gallery.',
          });
        } catch (error) {
          toast({
            variant: 'destructive',
            title: 'Error',
            description: 'Failed to delete the image. Please try again.',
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
      <span className="sr-only">Delete Image</span>
    </Button>
  );
}
