
'use server';

import { revalidatePath } from 'next/cache';
import { promises as fs } from 'fs';
import path from 'path';

export interface GalleryImage {
    id: string;
    imageUrl: string;
    description?: string;
    createdAt: string;
}

const dbPath = path.join(process.cwd(), 'src', 'lib', 'gallery.json');

async function readDb(): Promise<GalleryImage[]> {
    try {
        const data = await fs.readFile(dbPath, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
            return [];
        }
        throw error;
    }
}

async function writeDb(data: GalleryImage[]): Promise<void> {
    await fs.writeFile(dbPath, JSON.stringify(data, null, 2));
}

export async function getGalleryImages(): Promise<GalleryImage[]> {
    const images = await readDb();
    return images.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export async function addGalleryImage(data: Pick<GalleryImage, 'imageUrl' | 'description'>): Promise<GalleryImage> {
    const images = await readDb();
    const newImage: GalleryImage = {
        ...data,
        id: `IMG-${Date.now()}`,
        createdAt: new Date().toISOString(),
    };
    images.push(newImage);
    await writeDb(images);
    
    revalidatePath('/admin/gallery');
    revalidatePath('/gallery');
    
    return newImage;
}

export async function deleteGalleryImage(id: string): Promise<{ success: boolean }> {
    let images = await readDb();
    const initialLength = images.length;
    images = images.filter(image => image.id !== id);
    
    if (images.length === initialLength) {
        return { success: false };
    }

    await writeDb(images);
    
    revalidatePath('/admin/gallery');
    revalidatePath('/gallery');

    return { success: true };
}
