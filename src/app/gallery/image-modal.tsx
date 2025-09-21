
'use client';

import Image from 'next/image';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
} from '@/components/ui/dialog';
import type { GalleryImage } from '@/lib/gallery-db';

interface ImageModalProps {
  image: GalleryImage | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ImageModal({ image, isOpen, onClose }: ImageModalProps) {
  if (!image) {
    return null;
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl w-auto p-4">
        <div className="flex justify-center">
          <Image
            src={image.imageUrl}
            alt={image.description || 'Gallery Image'}
            width={1920}
            height={1080}
            className="object-contain rounded-md max-h-[80vh]"
          />
        </div>
        {image.description && (
            <DialogHeader className="p-0 pt-2 text-center">
                <DialogDescription>{image.description}</DialogDescription>
            </DialogHeader>
        )}
      </DialogContent>
    </Dialog>
  );
}
