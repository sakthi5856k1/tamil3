
"use client";

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Loader2, CheckCircle, Copy } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { sendApplicationEmail } from '@/ai/flows/email-flow';
import { createApplication } from '@/lib/applications-db';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const applicationSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  age: z.coerce.number().min(16, 'You must be at least 16 years old.'),
  discordTag: z.string().min(2, 'Please enter a valid Discord tag.'),
  email: z.string().email('Please enter a valid email address.'),
  steamUrl: z.string().url('Please enter a valid Steam profile URL.'),
  experience: z.string({
    required_error: "Please select your experience level.",
  }),
  howFound: z.string({
    required_error: "Please select an option.",
  }),
  howFoundOther: z.string().optional(),
}).refine(data => {
  if ((data.howFound === 'A Friend' || data.howFound === 'Other') && (!data.howFoundOther || data.howFoundOther.trim() === '')) {
    return false;
  }
  return true;
}, {
  message: "Please provide details.",
  path: ["howFoundOther"],
});


type ApplicationFormValues = z.infer<typeof applicationSchema>;

export default function ApplicationForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [applicationId, setApplicationId] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<ApplicationFormValues>({
    resolver: zodResolver(applicationSchema),
    defaultValues: {
      name: '',
      age: undefined,
      discordTag: '',
      email: '',
      steamUrl: '',
      experience: undefined,
      howFound: undefined,
      howFoundOther: '',
    },
  });
  
  const howFoundValue = form.watch('howFound');

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (applicationId) {
      timer = setTimeout(() => {
        setApplicationId(null);
        form.reset();
      }, 60000); // 1 minute
    }
    return () => clearTimeout(timer);
  }, [applicationId, form]);


  async function onSubmit(data: ApplicationFormValues) {
    setIsSubmitting(true);
    
    try {
      // Combine howFound and howFoundOther for storage
      const applicationData = {
        ...data,
        howFound: data.howFound === 'A Friend' || data.howFound === 'Other' 
          ? `${data.howFound}: ${data.howFoundOther}` 
          : data.howFound,
      };
      
      // We don't need howFoundOther in the final object sent to the DB
      delete (applicationData as any).howFoundOther;

      const newApplication = await createApplication(applicationData);
      
      // Call the email flow
      await sendApplicationEmail({
        name: data.name,
        email: data.email,
        applicationId: newApplication.id,
      });

      setApplicationId(newApplication.id);
    } catch (error) {
      console.error('Failed to submit application:', error);
      toast({
        variant: 'destructive',
        title: 'Submission failed',
        description: 'There was an error submitting your application. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  const copyToClipboard = () => {
    if (applicationId) {
      navigator.clipboard.writeText(applicationId);
      toast({
        title: "Copied to clipboard!",
        description: "Your application ID has been copied.",
      });
    }
  };

  if (applicationId) {
    return (
      <Card className="bg-card">
        <CardContent className="p-8 text-center">
          <CheckCircle className="w-16 h-16 text-primary mx-auto mb-4" />
          <h2 className="text-2xl font-headline font-bold mb-2">Application Submitted!</h2>
          <p className="text-muted-foreground mb-6">
            Thank you for your interest. Your application is now under review. Please save your application ID to check the status later. A confirmation has been sent to your email. This message will disappear in one minute.
          </p>
          <div className="bg-background rounded-lg p-4 flex items-center justify-center gap-4">
            <p className="text-lg font-mono text-primary flex-grow text-center">{applicationId}</p>
            <Button size="icon" variant="ghost" onClick={copyToClipboard}>
              <Copy className="w-5 h-5" />
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-card">
      <CardContent className="p-8">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Tamil Pasanaga" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="age"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Age</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="18+" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="discordTag"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Discord Tag</FormLabel>
                  <FormControl>
                    <Input placeholder="tamilpasanaga#1234" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email Address</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="you@example.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="steamUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Steam Profile URL</FormLabel>
                  <FormControl>
                    <Input placeholder="https://steamcommunity.com/id/..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="experience"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Experience</FormLabel>
                   <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select your experience level" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="Fresher">Fresher</SelectItem>
                      <SelectItem value="Experience">Experience</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="howFound"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>How did you find our VTC?</FormLabel>
                   <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select an option" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="TruckersMP">TruckersMP</SelectItem>
                      <SelectItem value="A Friend">A Friend</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            {(howFoundValue === 'A Friend' || howFoundValue === 'Other') && (
              <FormField
                control={form.control}
                name="howFoundOther"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      {howFoundValue === 'A Friend' 
                        ? 'Friend\'s Name / Discord Tag' 
                        : 'Please specify'}
                    </FormLabel>
                    <FormControl>
                      <Input placeholder="Please provide details..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}
            <Button type="submit" disabled={isSubmitting} className="w-full font-bold">
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                'Submit Application'
              )}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
