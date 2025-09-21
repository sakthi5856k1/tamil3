'use server';
/**
 * @fileOverview A flow for sending application confirmation emails.
 *
 * - sendApplicationEmail - A function that handles sending the application confirmation.
 * - SendApplicationEmailInput - The input type for the sendApplicationEmail function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const SendApplicationEmailInputSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  applicationId: z.string(),
});

export type SendApplicationEmailInput = z.infer<typeof SendApplicationEmailInputSchema>;

export async function sendApplicationEmail(input: SendApplicationEmailInput): Promise<void> {
  await sendApplicationEmailFlow(input);
}

const sendApplicationEmailFlow = ai.defineFlow(
  {
    name: 'sendApplicationEmailFlow',
    inputSchema: SendApplicationEmailInputSchema,
    outputSchema: z.void(),
  },
  async (input) => {
    // In a real application, you would integrate with an email service like SendGrid, Resend, or Nodemailer.
    // For this example, we'll just log the email content to the console.
    console.log('--- Sending Application Confirmation Email ---');
    console.log(`To: ${input.email}`);
    console.log(`Subject: Your TAMIL PASANGA Application (#${input.applicationId})`);
    console.log(`Body:`);
    console.log(`Hi ${input.name},`);
    console.log(``);
    console.log(`Thank you for applying to join TAMIL PASANGA!`);
    console.log(`Your application ID is ${input.applicationId}. You can use this to check the status of your application on our website.`);
    console.log(``);
    console.log(`We will review your application and get back to you soon.`);
    console.log(``);
    console.log(`Best regards,`);
    console.log(`The TAMIL PASANGA Team`);
    console.log('-------------------------------------------');

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));
  }
);
