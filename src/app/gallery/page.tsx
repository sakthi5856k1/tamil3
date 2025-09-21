
import { getGalleryImages } from '@/lib/gallery-db';
import GalleryClientPage from './gallery-client-page';

export default async function GalleryPage() {
  const images = await getGalleryImages();
  
  return <GalleryClientPage images={images} />;
}
