'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Loader2, Send, Briefcase } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { AnimateOnScroll } from '../animate-on-scroll';

const careersFormSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  position: z.string().min(1, { message: 'Please select a position.' }),
  portfolio: z.string().url({ message: 'Please enter a valid URL.' }).optional().or(z.literal('')),
  resume: z.any().refine((files) => files?.length > 0, 'Resume is required.'),
  coverLetter: z.string().min(10, { message: 'Message must be at least 10 characters.' }),
});

export function Careers() {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof careersFormSchema>>({
    resolver: zodResolver(careersFormSchema),
    defaultValues: {
      name: '',
      email: '',
      position: '',
      portfolio: '',
      coverLetter: '',
    },
  });

  async function onSubmit(values: z.infer<typeof careersFormSchema>) {
    setIsLoading(true);
    
    // Here you would typically handle the form submission, e.g., send to an API.
    // For this example, we'll simulate a delay and show a success message.
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsLoading(false);

    toast({
      title: 'Application Sent!',
      description: 'Thank you for your interest. We will review your application and get back to you soon.',
    });

    form.reset();
  }

  return (
    <section id="careers" className="w-full py-20 md:py-32 bg-secondary/30">
      <div className="container">
        <AnimateOnScroll
          animationClass="animate-fade-in-up"
          className="mx-auto max-w-4xl text-center"
        >
          <h2 className="font-headline text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
            Join Our Team
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">
            We are always looking for talented individuals to join our mission. If you are passionate about technology and innovation, we would love to hear from you.
            You can also send your resume to{' '}
            <a
              href="mailto:ananthitechnologies@gmail.com"
              className="text-accent underline"
            >
              ananthitechnologies@gmail.com
            </a>
            .
          </p>
        </AnimateOnScroll>

        <AnimateOnScroll
          animationClass="animate-fade-in-up"
          delay="0.2s"
          className="mx-auto mt-12 max-w-xl"
        >
          <div className="rounded-lg border bg-background/50 p-8 shadow-2xl backdrop-blur-sm">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Jane Doe" {...field} className="bg-secondary/50" />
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
                          <Input
                            type="email"
                            placeholder="you@example.com"
                            {...field}
                            className="bg-secondary/50"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField
                  control={form.control}
                  name="position"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Position</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="bg-secondary/50">
                            <SelectValue placeholder="Select a role" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="frontend-developer">Frontend Developer</SelectItem>
                          <SelectItem value="backend-developer">Backend Developer</SelectItem>
                          <SelectItem value="full-stack-developer">Full-Stack Developer</SelectItem>
                          <SelectItem value="ui-ux-designer">UI/UX Designer</SelectItem>
                          <SelectItem value="internship">Internship</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="portfolio"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Portfolio/Website (Optional)</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="https://your-portfolio.com"
                          {...field}
                          className="bg-secondary/50"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="resume"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Resume/CV</FormLabel>
                      <FormControl>
                        <Input
                          type="file"
                          accept=".pdf,.doc,.docx"
                          className="bg-secondary/50 file:text-foreground"
                          onChange={(e) => field.onChange(e.target.files)}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="coverLetter"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Cover Letter / Message</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Why are you a great fit for our team?"
                          className="min-h-[120px] bg-secondary/50"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isLoading} className="w-full" size="lg">
                  {isLoading ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <>
                      Submit Application
                      <Briefcase className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </form>
            </Form>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
