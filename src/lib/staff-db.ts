
'use server';

import { revalidatePath } from 'next/cache';
import { promises as fs } from 'fs';
import path from 'path';

export interface Staff {
    id: string;
    name: string;
    position: string;
    truckersmpUrl: string;
    imageUrl: string;
    createdAt: string;
}

const dbPath = path.join(process.cwd(), 'src', 'lib', 'staff.json');

async function readDb(): Promise<Staff[]> {
    try {
        const data = await fs.readFile(dbPath, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
            await writeDb([]); // Create the file if it doesn't exist
            return [];
        }
        throw error;
    }
}

async function writeDb(data: Staff[]): Promise<void> {
    await fs.writeFile(dbPath, JSON.stringify(data, null, 2));
}

export async function getStaff(): Promise<Staff[]> {
    const staff = await readDb();
    return staff.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
}

export async function addStaffMember(data: Pick<Staff, 'name' | 'position' | 'truckersmpUrl' | 'imageUrl'>): Promise<Staff> {
    const staff = await readDb();
    const newStaffMember: Staff = {
        ...data,
        id: `STAFF-${Date.now()}`,
        createdAt: new Date().toISOString(),
    };
    staff.push(newStaffMember);
    await writeDb(staff);
    
    revalidatePath('/admin/staff');
    revalidatePath('/staff');
    
    return newStaffMember;
}

export async function deleteStaffMember(id: string): Promise<{ success: boolean }> {
    let staff = await readDb();
    const initialLength = staff.length;
    staff = staff.filter(member => member.id !== id);
    
    if (staff.length === initialLength) {
        return { success: false };
    }

    await writeDb(staff);
    
    revalidatePath('/admin/staff');
    revalidatePath('/staff');

    return { success: true };
}
