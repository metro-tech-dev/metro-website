/**
 * File: src/components/sections/ContactSection.tsx
 * Purpose: Renders the contact form and contact information section.
 * Used by: HomePage.
 * Notes: Submission operations are delegated to data helpers.
 */
import { useEffect, useState, type FC, type FormEvent } from 'react';
import { ArrowRight, CheckCircle, Info } from '@/components/ui/icons';
import { Container } from '@/components/layout';
import { Button, Dropdown, Input, Textarea } from '@/components/ui';
import { useReveal } from '@/hooks/useReveal';
import { createContactSubmission, type ContactSubmissionInput } from '@/data/adminPortal';
import { CONTACT_SERVICES } from '@/data/contactServices';
import { fetchNigeriaStates, NIGERIA_STATES_FALLBACK } from '@/data/nigeriaStates';
import { isSupabaseConfigured } from '@/lib/supabase';

const fieldClass =
  'mt-1 h-10 w-full rounded-sm border border-border bg-white px-3 text-xs text-foreground placeholder:text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20';

export const ContactSection: FC = () => {
  const reveal = useReveal<HTMLDivElement>();
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [states, setStates] = useState<string[]>([]);
  const [statesLoading, setStatesLoading] = useState(true);
  const [statesError, setStatesError] = useState('');
  const [retryStates, setRetryStates] = useState(0);
  const [locationValue, setLocationValue] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    setStatesLoading(true);
    setStatesError('');
    void fetchNigeriaStates(controller.signal)
      .then((nextStates) => {
        if (!controller.signal.aborted) setStates(nextStates);
      })
      .catch((_caught: unknown) => {
        if (controller.signal.aborted) return;
        setStates(NIGERIA_STATES_FALLBACK);
        setStatesError(
          'We could not refresh the state directory. Your saved list of Nigerian states is ready to use.'
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) setStatesLoading(false);
      });

    return () => controller.abort();
  }, [retryStates]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setSubmitting(true);
    setSubmitted(false);
    setError('');

    try {
      const selectedLocation = String(formData.get('Location') ?? '').trim();
      const otherLocation = String(formData.get('Other location') ?? '').trim();
      const location = selectedLocation === 'Other' ? otherLocation : selectedLocation;
      const service = String(formData.get('Service') ?? '').trim();
      if (!location) throw new Error('Please select your location.');
      if (!service) throw new Error('Please select the service you need.');

      const submission: ContactSubmissionInput = {
        full_name: String(formData.get('Full name') ?? '').trim(),
        role: String(formData.get('Role') ?? '').trim(),
        company: String(formData.get('Company') ?? '').trim(),
        location,
        email: String(formData.get('Email') ?? '').trim(),
        phone: String(formData.get('Phone number') ?? '').trim(),
        service,
        message: String(formData.get('Message') ?? '').trim(),
      };
      await createContactSubmission(submission);
      form.reset();
      setLocationValue('');
      setSubmitted(true);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Unable to send your enquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-background-dark py-12 text-white sm:py-16 lg:py-20"
    >
      <img
        src="/images/contact-us.jpg"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/55 to-black/65" />
      <Container className="relative z-base">
        <div
          ref={reveal.ref}
          className={`grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 motion-safe:transition-[opacity,transform,filter] motion-safe:duration-700 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] ${
            reveal.visible ? 'translate-y-0 opacity-100 blur-0' : 'translate-y-6 opacity-0 blur-sm'
          }`}
        >
          <h2 className="max-w-[430px] font-display text-2xl font-medium leading-tight tracking-tight sm:text-3xl">
            Let&apos;s talk about what
            <br className="hidden sm:block" /> you&apos;re building.
          </h2>
          <form onSubmit={handleSubmit} className="bg-white p-5 text-foreground shadow-lg sm:p-7">
            <div className="grid gap-x-4 gap-y-4 sm:grid-cols-2">
              <label className="text-xs font-medium">
                Full Name
                <Input
                  unstyled
                  className={fieldClass}
                  name="Full name"
                  placeholder="Your name"
                  required
                />
              </label>
              <label className="text-xs font-medium">
                Role
                <Input unstyled className={fieldClass} name="Role" placeholder="Your role" />
              </label>
              <label className="text-xs font-medium">
                Company
                <Input
                  unstyled
                  className={fieldClass}
                  name="Company"
                  placeholder="Your company"
                  required
                />
              </label>
              <label className="text-xs font-medium">
                Location
                <Dropdown
                  name="Location"
                  aria-label="Location"
                  value={locationValue}
                  onChange={setLocationValue}
                  required
                  disabled={statesLoading || states.length === 0}
                  placeholder={statesLoading ? 'Loading states…' : 'Select your state'}
                  options={[
                    ...states.map((state) => ({ value: state, label: state })),
                    { value: 'Other', label: 'Other' },
                  ]}
                  noResultsOption={{ value: 'Other', label: 'Other' }}
                />
                {locationValue === 'Other' && (
                  <Input
                    unstyled
                    className={fieldClass}
                    name="Other location"
                    placeholder="Enter your country or location"
                    autoComplete="country-name"
                    required
                  />
                )}
                {statesError && (
                  <span
                    className="mt-2 flex items-start gap-2 rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-[11px] leading-relaxed text-amber-900"
                    role="status"
                  >
                    <Info size={14} className="mt-0.5 shrink-0" />
                    <span>
                      {statesError}{' '}
                      <Button
                        unstyled
                        type="button"
                        onClick={() => setRetryStates((attempt) => attempt + 1)}
                        className="font-semibold underline underline-offset-2"
                      >
                        Refresh list
                      </Button>
                    </span>
                  </span>
                )}
              </label>
              <label className="text-xs font-medium">
                Email
                <Input
                  unstyled
                  className={fieldClass}
                  name="Email"
                  type="email"
                  placeholder="you@email.com"
                  required
                />
              </label>
              <label className="text-xs font-medium">
                Phone Number
                <Input
                  unstyled
                  className={fieldClass}
                  name="Phone number"
                  type="tel"
                  placeholder="+00 000 0000"
                />
              </label>
              <label className="text-xs font-medium sm:col-span-2">
                What do you need?
                <Dropdown
                  name="Service"
                  aria-label="Requested service"
                  defaultValue=""
                  required
                  placeholder="Select an option"
                  options={CONTACT_SERVICES}
                />
              </label>
              <label className="text-xs font-medium sm:col-span-2">
                Message
                <Textarea
                  unstyled
                  className={`${fieldClass} h-20 resize-y py-3`}
                  name="Message"
                  placeholder="Tell us about your business & what you need..."
                  required
                />
              </label>
            </div>
            {submitted && (
              <p
                role="status"
                className="mt-4 flex items-center gap-2 text-sm text-success-text motion-safe:animate-enter-up"
              >
                <CheckCircle size={19} /> Thank you. Your enquiry has been received.
              </p>
            )}
            {error && (
              <p role="alert" className="mt-4 flex items-start gap-2 text-sm text-danger">
                <Info size={19} className="mt-0.5 shrink-0" /> {error}
              </p>
            )}
            {!isSupabaseConfigured && (
              <p className="mt-4 text-xs text-secondaryText">
                Enquiries are temporarily unavailable because the contact service has not been
                configured.
              </p>
            )}
            <Button
              unstyled
              type="submit"
              disabled={submitting || !isSupabaseConfigured}
              className="mt-5 flex w-full items-center justify-between bg-secondary px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? 'Sending enquiry…' : 'Send enquiry'} <ArrowRight size={18} />
            </Button>
          </form>
        </div>
      </Container>
    </section>
  );
};
