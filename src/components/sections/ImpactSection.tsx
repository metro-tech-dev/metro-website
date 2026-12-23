/**
 * File: src/components/sections/ImpactSection.tsx
 * Purpose: Presents company impact metrics.
 * Used by: HomePage.
 * Notes: Metric content comes from impactMetrics.
 */
import type { FC } from 'react';
import { useEffect, useState } from 'react';
import { Handshake, Layers, Users } from '@/components/ui/icons';
import { IMPACT_METRICS, type ImpactMetricValue } from '@/data/impactMetrics';
import { Container, Section } from '@/components/layout';
import { IconBox } from '@/components/ui';
import { useReveal } from '@/hooks/useReveal';

const icons = {
  users: Users,
  handshake: Handshake,
  layers: Layers,
} as const;

const COUNT_DURATION = 1800;

function useCountUp(metric: ImpactMetricValue, active: boolean, delay: number): number {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) {
      setCount(0);
      return;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCount(metric.target);
      return;
    }

    let frame = 0;
    let timer = 0;
    let startTime = 0;
    const animate = (time: number) => {
      if (!startTime) startTime = time;
      const progress = Math.min((time - startTime) / COUNT_DURATION, 1);
      const eased = 1 - (1 - progress) ** 3;
      setCount(Math.round(metric.target * eased));
      if (progress < 1) frame = window.requestAnimationFrame(animate);
    };

    timer = window.setTimeout(() => {
      frame = window.requestAnimationFrame(animate);
    }, delay);

    return () => {
      window.clearTimeout(timer);
      window.cancelAnimationFrame(frame);
    };
  }, [active, delay, metric.target]);

  return count;
}

function formatMetricValue(metric: ImpactMetricValue, value: number): string {
  const formattedCount = String(value).padStart(metric.minimumDigits ?? 0, '0');
  return `${metric.prefix ?? ''}${formattedCount}${metric.suffix ?? ''}`;
}

const ImpactMetricCard: FC<{
  metric: ImpactMetricValue;
  index: number;
  visible: boolean;
}> = ({ metric, index, visible }) => {
  const Icon = icons[metric.icon];
  const count = useCountUp(metric, visible, index * 120);

  return (
    <article
      style={{ transitionDelay: `${index * 100}ms` }}
      className={`group flex min-h-[210px] flex-col border border-white/10 bg-surface-dark p-6 motion-safe:transition-[opacity,transform,filter,border-color,background-color] motion-safe:duration-700 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] ${
        visible ? 'translate-y-0 opacity-100 blur-0' : 'translate-y-6 opacity-0 blur-sm'
      } hover:border-primary/40 hover:bg-surface-impact-hover motion-safe:hover:-translate-y-1 sm:min-h-[210px] md:min-h-[250px] md:p-6`}
    >
      <IconBox
        variant="primary"
        size="md"
        className="h-10 w-10 rounded-sm bg-primary text-white transition-transform duration-300 group-hover:scale-105 md:h-8 md:w-8"
      >
        <Icon size={20} className="md:h-[17px] md:w-[17px]" />
      </IconBox>
      <p className="mt-auto pt-8 font-display text-4xl font-medium leading-none text-white sm:text-5xl">
        {formatMetricValue(metric, count)}
      </p>
      <p className="mt-3 text-xs text-white/60">{metric.label}</p>
    </article>
  );
};

export const ImpactSection: FC = () => {
  const headingReveal = useReveal<HTMLDivElement>();
  const metricsReveal = useReveal<HTMLDivElement>();

  return (
    <Section
      id="impact"
      variant="dark"
      className="impact-chevron-pattern mx-1 rounded-sm py-14 text-white sm:mx-2 md:py-16"
    >
      <Container>
        <div
          ref={headingReveal.ref}
          className={`motion-safe:transition-[opacity,transform,filter] motion-safe:duration-700 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] ${
            headingReveal.visible ? 'opacity-100 blur-0' : 'translate-y-5 opacity-0 blur-sm'
          }`}
        >
          <p className="type-eyebrow mb-5 text-white/65">Our impact</p>
          <h2
            aria-label="What our clients have achieved."
            className="max-w-[440px] font-display text-3xl font-medium leading-tight tracking-tight sm:text-4xl"
          >
            What our clients <span className="sm:hidden">have</span>
            <span className="hidden sm:inline">have </span>achieved.
          </h2>
        </div>
        <div ref={metricsReveal.ref} className="mt-9 grid gap-3 md:mt-20 md:grid-cols-3">
          {IMPACT_METRICS.map((metric, index) => (
            <ImpactMetricCard
              key={metric.id}
              metric={metric}
              index={index}
              visible={metricsReveal.visible}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
};
