
'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { ImageModal } from './image-modal';
import type { GalleryImage } from '@/lib/gallery-db';

export default function GalleryClientPage({ images }: { images: GalleryImage[] }) {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (image: GalleryImage) => {
    setSelectedImage(image);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    // Delay clearing the image to prevent flash of empty content
    setTimeout(() => setSelectedImage(null), 300);
  };
  
  return (
    <div className="container py-12">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">Gallery</h1>
        <p className="text-muted-foreground mt-3 max-w-2xl mx-auto">
          A collection of moments from our community and adventures on the road.
        </p>
      </div>

      {images.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {images.map((image) => (
            <Card 
              key={image.id} 
              className={cn("overflow-hidden group border-2 cursor-pointer", "animated-border-glow")}
              onClick={() => openModal(image)}
            >
              <CardContent className="p-0">
                <div className="aspect-w-16 aspect-h-9 relative">
                  <Image
                    src={image.imageUrl}
                    alt={image.description || 'Gallery Image'}
                    fill
                    className="object-cover transform group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
              </CardContent>
              {image.description && (
                <CardFooter className="p-3 bg-card/50">
                  <p className="text-xs text-muted-foreground truncate">{image.description}</p>
                </CardFooter>
              )}
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-xl text-muted-foreground">The gallery is currently empty. Check back soon!</p>
        </div>
      )}

      <ImageModal
        image={selectedImage}
        isOpen={isModalOpen}
        onClose={closeModal}
      />
    </div>
  );
}

