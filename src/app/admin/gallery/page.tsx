
'use client';

import { getGalleryImages } from '@/lib/gallery-db';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import AddImageForm from './add-image-form';
import Image from 'next/image';
import { DeleteImageButton } from './delete-image-button';
import { cn } from '@/lib/utils';
import withAuth from '@/components/with-auth';
import type { GalleryImage } from '@/lib/gallery-db';
import { useEffect, useState } from 'react';

function AdminGalleryPage() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchImages() {
      const data = await getGalleryImages();
      setImages(data);
      setLoading(false);
    }
    fetchImages();
  }, []);

  if (loading) {
    return <div>Loading...</div>
  }

  return (
    <div className="grid gap-8">
      <Card>
        <CardHeader>
          <CardTitle>Add New Image</CardTitle>
          <CardDescription>
            Add a new image to the public gallery. Enter an image URL and an optional description.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AddImageForm />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Manage Gallery</CardTitle>
          <CardDescription>
            View and remove images from the gallery. There are currently {images.length} image(s).
          </CardDescription>
        </CardHeader>
        <CardContent>
          {images.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {images.map((image) => (
                <Card key={image.id} className={cn("overflow-hidden group relative border-2", "animated-border-glow")}>
                  <CardContent className="p-0">
                    <div className="aspect-w-16 aspect-h-9 relative">
                      <Image
                        src={image.imageUrl}
                        alt={image.description || 'Gallery Image'}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </CardContent>
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                     <DeleteImageButton imageId={image.id} />
                  </div>
                  {image.description && (
                    <CardFooter className="p-2 bg-card/80 backdrop-blur-sm">
                      <p className="text-xs text-muted-foreground truncate">{image.description}</p>
                    </CardFooter>
                  )}
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-10 border-2 border-dashed rounded-lg">
              <p className="text-muted-foreground">No images have been added yet.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

export default withAuth(AdminGalleryPage);
