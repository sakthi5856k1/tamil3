
'use server';

import type { Application } from './applications-db';

const statusConfig = {
    Pending: {
        color: 0x3498db, // Blue
        title: 'New Application Received'
    },
    Approved: {
        color: 0x2ecc71, // Green
        title: 'Application Approved'
    },
    Rejected: {
        color: 0xe74c3c, // Red
        title: 'Application Denied'
    }
};

export async function sendDiscordNotification(application: Application): Promise<void> {
    const webhookUrl = process.env.DISCORD_WEBHOOK_URL;

    if (!webhookUrl || webhookUrl === "YOUR_DISCORD_WEBHOOK_URL_HERE") {
        console.warn('Discord webhook URL not set. Skipping notification.');
        return;
    }

    const config = statusConfig[application.status];
    const roleId = '1419223859483115591';

    const embed = {
        title: config.title,
        color: config.color,
        fields: [
            { name: 'Applicant Name', value: application.name, inline: true },
            { name: 'Application ID', value: application.id, inline: true },
            { name: 'Status', value: application.status, inline: true },
            { name: 'Discord Tag', value: application.discordTag, inline: true },
            { name: 'Email', value: application.email, inline: false },
        ],
        timestamp: new Date().toISOString(),
        footer: {
            text: 'TAMIL PASANGA Application Bot'
        }
    };

    const payload = {
      embeds: [embed],
      content: application.status === 'Pending' ? `<@&${roleId}>` : undefined,
    };

    try {
        const response = await fetch(webhookUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            console.error(`Error sending Discord notification: ${response.status} ${response.statusText}`);
            const errorBody = await response.text();
            console.error('Error body:', errorBody);
        }
    } catch (error) {
        console.error('Failed to send Discord notification:', error);
    }
}
