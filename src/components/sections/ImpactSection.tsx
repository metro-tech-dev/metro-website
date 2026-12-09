import type { FC } from 'react';
import { IMPACT_METRICS } from '@/data/homeData';
import { Container, Section } from '@/components/layout';
import { IconBox } from '@/components/ui';
import { Users, Coins, Layers } from 'lucide-react';

const icons = [Users, Coins, Layers];

export const ImpactSection: FC = () => (
  <Section id="impact" variant="dark" className="mx-1 rounded-sm py-14 text-white sm:mx-2 md:py-16">
    <Container>
      <p className="type-eyebrow mb-4 text-white/55">Our impact</p>
      <h2 className="max-w-[440px] font-display text-2xl font-medium leading-tight tracking-tight sm:text-3xl">
        What our clients <span className="sm:hidden">have</span>
        <br className="hidden sm:block" />
        <span className="hidden sm:inline">have </span>achieved.
      </h2>
      <div className="mt-9 grid gap-2 md:grid-cols-3">
        {IMPACT_METRICS.map((metric, index) => {
          const Icon = icons[index] ?? Users;
          return (
            <article
              key={metric.id}
              className="flex min-h-[210px] flex-col border border-white/10 bg-white/[0.025] p-5 sm:min-h-[250px] sm:p-6"
            >
              <IconBox variant="primary" size="sm" className="rounded-sm bg-primary text-white">
                <Icon size={14} />
              </IconBox>
              <p className="mt-auto pt-8 text-xs text-white/75">{metric.label}</p>
              <p className="mt-2 font-display text-3xl font-medium leading-none text-white sm:text-4xl">
                {metric.value}
              </p>
            </article>
          );
        })}
      </div>
    </Container>
  </Section>
);
