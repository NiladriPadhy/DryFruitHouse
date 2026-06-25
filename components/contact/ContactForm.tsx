'use client';

import { useState, useEffect, Suspense } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useSearchParams } from 'next/navigation';
import { Send, LoaderCircle } from 'lucide-react';
import { inquirySchema, subjectOptions, type InquiryFormValues } from '@/lib/validation';
import { branches } from '@/content/branches';
import { FormField } from './FormField';
import { SelectField } from './SelectField';
import { FormSuccess } from './FormSuccess';
import { FormError } from './FormError';

type Status = 'idle' | 'submitting' | 'success' | 'error';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

function ContactFormInner() {
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<Status>('idle');

  const accessKey = process.env.NEXT_PUBLIC_FORM_ACCESS_KEY;

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<InquiryFormValues>({
    resolver: zodResolver(inquirySchema),
    defaultValues: { subject: 'General Inquiry' },
  });

  // Preset subject from the query string (e.g. corporate-gifting CTA → US4/T052).
  useEffect(() => {
    const subject = searchParams.get('subject');
    if (subject && (subjectOptions as readonly string[]).includes(subject)) {
      setValue('subject', subject as InquiryFormValues['subject']);
    }
  }, [searchParams, setValue]);

  const onSubmit = async (values: InquiryFormValues) => {
    // Honeypot caught a bot — pretend success, send nothing.
    if (values._honeypot) {
      setStatus('success');
      return;
    }

    setStatus('submitting');

    const branchName = values.preferredBranch
      ? (branches.find((b) => b.id === values.preferredBranch)?.name ?? values.preferredBranch)
      : 'Not specified';

    try {
      // Without an access key configured, surface a graceful error rather than
      // silently failing (keeps the UX honest in non-configured environments).
      if (!accessKey) {
        setStatus('error');
        return;
      }

      const res = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `New enquiry: ${values.subject}`,
          from_name: values.name,
          name: values.name,
          email: values.email,
          phone: values.phone,
          enquiry_subject: values.subject,
          preferred_branch: branchName,
          message: values.message,
        }),
      });

      if (res.ok) {
        setStatus('success');
        reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return <FormSuccess onReset={() => setStatus('idle')} />;
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {status === 'error' && (
        <FormError
          message={
            accessKey
              ? undefined
              : 'The enquiry form is not fully configured yet. Please contact us directly.'
          }
        />
      )}

      {/* Honeypot — visually hidden, ignored by humans, tempting to bots. */}
      <div className="absolute left-[-9999px]" aria-hidden="true">
        <label htmlFor="company-website">Company website</label>
        <input
          id="company-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register('_honeypot')}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField
          label="Full Name"
          required
          autoComplete="name"
          placeholder="Your name"
          error={errors.name?.message}
          {...register('name')}
        />
        <FormField
          label="Phone"
          type="tel"
          required
          autoComplete="tel"
          placeholder="+91 ..."
          error={errors.phone?.message}
          {...register('phone')}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField
          label="Email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          error={errors.email?.message}
          {...register('email')}
        />
        <SelectField
          label="Subject"
          required
          options={subjectOptions.map((s) => ({ value: s, label: s }))}
          error={errors.subject?.message}
          {...register('subject')}
        />
      </div>

      <SelectField
        label="Preferred Branch"
        placeholder="Select a branch (optional)"
        options={branches.map((b) => ({ value: b.id, label: b.name }))}
        error={errors.preferredBranch?.message}
        {...register('preferredBranch')}
      />

      <FormField
        as="textarea"
        label="Message"
        required
        placeholder="How can we help you?"
        error={errors.message?.message}
        {...register('message')}
      />

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-espresso px-7 py-3.5 text-sm font-medium text-cream transition-colors hover:bg-bark disabled:opacity-60"
      >
        {status === 'submitting' ? (
          <>
            <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
            Sending…
          </>
        ) : (
          <>
            <Send className="h-4 w-4" aria-hidden="true" />
            Send Enquiry
          </>
        )}
      </button>
    </form>
  );
}

/** Contact form wrapped in Suspense (required for useSearchParams in static export). */
export function ContactForm() {
  return (
    <Suspense fallback={<div className="h-96 rounded-3xl bg-sand/50" />}>
      <ContactFormInner />
    </Suspense>
  );
}
