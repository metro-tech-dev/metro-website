import type { FC, FormEvent } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Container } from '@/components/layout';

const fieldClass =
  'mt-1 h-10 w-full rounded-sm border border-border bg-white px-3 text-xs text-foreground placeholder:text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20';

export const ContactSection: FC = () => {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const subject = encodeURIComponent('Metro Finance enquiry');
    const message = encodeURIComponent(
      Array.from(formData.entries())
        .map(([key, value]) => `${key}: ${value}`)
        .join('\n'),
    );
    window.location.href = `mailto:info@metrofinancial.co?subject=${subject}&body=${message}`;
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-secondary py-12 text-white sm:py-16 lg:py-20">
      <img
        src="/images/contact-us.png"
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/55 to-black/65" />
      <Container className="relative z-base">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <h2 className="max-w-[430px] font-display text-2xl font-medium leading-tight tracking-tight sm:text-3xl">
            Let&apos;s talk about what
            <br className="hidden sm:block" /> you&apos;re building.
          </h2>
          <form onSubmit={handleSubmit} className="bg-white p-5 text-foreground shadow-lg sm:p-7">
            <div className="grid gap-x-4 gap-y-4 sm:grid-cols-2">
              <label className="text-xs font-medium">
                Full Name
                <input className={fieldClass} name="Full name" placeholder="Your name" required />
              </label>
              <label className="text-xs font-medium">
                Role
                <input className={fieldClass} name="Role" placeholder="Your role" />
              </label>
              <label className="text-xs font-medium">
                Company
                <input className={fieldClass} name="Company" placeholder="Your company" required />
              </label>
              <label className="text-xs font-medium">
                Location
                <span className="relative block">
                  <select className={`${fieldClass} appearance-none pr-9`} name="Location" defaultValue="" required>
                    <option value="" disabled>
                      Select an option
                    </option>
                    <option>Lagos</option>
                    <option>Abuja</option>
                    <option>Other</option>
                  </select>
                  <ChevronDown size={15} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted" />
                </span>
              </label>
              <label className="text-xs font-medium">
                Email
                <input className={fieldClass} name="Email" type="email" placeholder="you@email.com" required />
              </label>
              <label className="text-xs font-medium">
                Phone Number
                <input className={fieldClass} name="Phone number" type="tel" placeholder="+00 000 0000" />
              </label>
              <label className="text-xs font-medium sm:col-span-2">
                What do you need?
                <span className="relative block">
                  <select className={`${fieldClass} appearance-none pr-9`} name="Service" defaultValue="" required>
                    <option value="" disabled>
                      Select an option
                    </option>
                    <option>Growth advisory</option>
                    <option>Capital solutions</option>
                    <option>Digital advisory</option>
                    <option>Other</option>
                  </select>
                  <ChevronDown size={15} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted" />
                </span>
              </label>
              <label className="text-xs font-medium sm:col-span-2">
                Message
                <textarea
                  className={`${fieldClass} h-20 resize-y py-3`}
                  name="Message"
                  placeholder="Tell us about your business & what you need..."
                  required
                />
              </label>
            </div>
            <button
              type="submit"
              className="mt-5 flex w-full items-center justify-between bg-secondary px-4 py-3 text-xs font-semibold text-white transition-colors hover:bg-primary"
            >
              Send enquiry <ArrowRight size={16} />
            </button>
          </form>
        </div>
      </Container>
    </section>
  );
};
