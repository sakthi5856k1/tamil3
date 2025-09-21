
'use server';

import { revalidatePath } from 'next/cache';
import { promises as fs } from 'fs';
import path from 'path';
import { sendDiscordNotification } from './discord-webhook';

export type ApplicationStatus = 'Pending' | 'Approved' | 'Rejected';

export interface Application {
    id: string;
    name: string;
    age: number;
    discordTag: string;
    email: string;
    steamUrl: string;
    howFound?: string;
    experience: string;
    status: ApplicationStatus;
    date: string;
}

const dbPath = path.join(process.cwd(), 'src', 'lib', 'applications.json');

async function readDb(): Promise<Application[]> {
    try {
        const data = await fs.readFile(dbPath, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        // If the file doesn't exist, return an empty array
        if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
            return [];
        }
        throw error;
    }
}

async function writeDb(data: Application[]): Promise<void> {
    await fs.writeFile(dbPath, JSON.stringify(data, null, 2));
}

export async function createApplication(data: Omit<Application, 'id' | 'status' | 'date'>): Promise<Application> {
    const applications = await readDb();
    const newIdNumber = applications.length + 1;
    const paddedId = newIdNumber.toString().padStart(4, '0');

    const newApplication: Application = {
        ...data,
        id: `TP-${paddedId}`,
        status: 'Pending',
        date: new Date().toISOString(),
    };
    applications.push(newApplication);
    await writeDb(applications);

    // Send Discord notification
    await sendDiscordNotification(newApplication);

    return newApplication;
}

export async function getApplicationStatus(id: string): Promise<ApplicationStatus | 'Not Found'> {
    const applications = await readDb();
    const app = applications.find(app => app.id === id);
    return app ? app.status : 'Not Found';
}

export async function getAllApplications(): Promise<Application[]> {
    const applications = await readDb();
    // Sort by most recent first
    return applications.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export async function updateApplicationStatus(id: string, status: ApplicationStatus): Promise<Application | null> {
    const applications = await readDb();
    const appIndex = applications.findIndex(app => app.id === id);
    if (appIndex === -1) {
        return null;
    }
    applications[appIndex].status = status;
    await writeDb(applications);

    // Send Discord notification
    await sendDiscordNotification(applications[appIndex]);
    
    revalidatePath('/admin/applications');
    revalidatePath('/status');
    return applications[appIndex];
}

export async function getDashboardStats() {
    const applications = await readDb();
    const now = new Date();
    const twentyFourHoursAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);

    const pending = applications.filter(app => app.status === 'Pending').length;
    
    const approvedToday = applications.filter(app => 
        app.status === 'Approved' && new Date(app.date) >= twentyFourHoursAgo
    ).length;

    const rejectedToday = applications.filter(app => 
        app.status === 'Rejected' && new Date(app.date) >= twentyFourHoursAgo
    ).length;

    return {
        pending,
        approvedToday,
        rejectedToday,
    };
}
