'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Send, CheckCircle } from 'lucide-react';
import Button from '@/components/ui/Button';
import { cn } from '@/lib/cn';

const contactFormSchema = z.object({
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must be less than 100 characters'),
  email: z.string().email('Please enter a valid email address'),
  company: z
    .string()
    .max(100, 'Company name must be less than 100 characters')
    .optional()
    .or(z.literal('')),
  message: z
    .string()
    .min(10, 'Message must be at least 10 characters')
    .max(1000, 'Message must be less than 1000 characters'),
});

type FormData = z.infer<typeof contactFormSchema>;

interface ContactFormProps {
  onSubmit?: (data: FormData) => Promise<void>;
  className?: string;
}

export default function ContactForm({ className }: ContactFormProps) {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(contactFormSchema),
  });

  const onFormSubmit = async (data: FormData) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log('Contact form submitted:', data);
    setIsSubmitted(true);
    reset();
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  if (isSubmitted) {
    return (
      <div className={cn('flex flex-col items-center justify-center py-16 text-center', className)}>
        <div className="p-4 rounded-full bg-emerald-100 text-emerald-600 mb-4">
          <CheckCircle className="h-8 w-8" />
        </div>
        <h3 className="text-xl font-semibold text-slate-900 mb-2">Message Sent!</h3>
        <p className="text-slate-500 max-w-sm">
          Thank you for reaching out. We&apos;ll get back to you within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onFormSubmit)}
      className={cn('space-y-5', className)}
      noValidate
    >
      {/* Name */}
      <div>
        <label htmlFor="contact-name" className="block text-sm font-medium text-slate-700 mb-1.5">
          Full Name *
        </label>
        <input
          id="contact-name"
          type="text"
          {...register('name')}
          className={cn(
            'w-full px-4 py-2.5 rounded-lg border text-sm bg-white transition-colors',
            'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
            errors.name ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-slate-300'
          )}
          placeholder="John Doe"
        />
        {errors.name && (
          <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>
        )}
      </div>

      {/* Email */}
      <div>
        <label htmlFor="contact-email" className="block text-sm font-medium text-slate-700 mb-1.5">
          Email *
        </label>
        <input
          id="contact-email"
          type="email"
          {...register('email')}
          className={cn(
            'w-full px-4 py-2.5 rounded-lg border text-sm bg-white transition-colors',
            'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
            errors.email ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-slate-300'
          )}
          placeholder="john@example.com"
        />
        {errors.email && (
          <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>
        )}
      </div>

      {/* Company */}
      <div>
        <label htmlFor="contact-company" className="block text-sm font-medium text-slate-700 mb-1.5">
          Company <span className="text-slate-400">(optional)</span>
        </label>
        <input
          id="contact-company"
          type="text"
          {...register('company')}
          className={cn(
            'w-full px-4 py-2.5 rounded-lg border text-sm bg-white transition-colors',
            'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
            errors.company ? 'border-red-300' : 'border-slate-300'
          )}
          placeholder="Acme Inc."
        />
        {errors.company && (
          <p className="mt-1 text-xs text-red-500">{errors.company.message}</p>
        )}
      </div>

      {/* Message */}
      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-slate-700 mb-1.5">
          Message *
        </label>
        <textarea
          id="contact-message"
          rows={5}
          {...register('message')}
          className={cn(
            'w-full px-4 py-2.5 rounded-lg border text-sm bg-white transition-colors resize-none',
            'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
            errors.message ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-slate-300'
          )}
          placeholder="Tell us how we can help..."
        />
        {errors.message && (
          <p className="mt-1 text-xs text-red-500">{errors.message.message}</p>
        )}
      </div>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        isLoading={isSubmitting}
        icon={<Send className="h-4 w-4" />}
        className="w-full"
      >
        Send Message
      </Button>
    </form>
  );
}
