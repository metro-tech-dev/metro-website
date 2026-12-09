import type { FC } from 'react';
import { TEAM_MEMBERS } from '@/data/homeData';
import { Container, Section } from '@/components/layout';

export const TeamSection: FC = () => (
  <Section id="team" variant="white" className="py-16 md:py-20 lg:py-24">
    <Container>
      <div className="mb-9 grid gap-4 md:grid-cols-2 md:items-end lg:mb-12">
        <div>
          <p className="type-eyebrow mb-4 text-muted">Our team</p>
          <h2 className="font-display text-2xl font-medium leading-tight tracking-tight sm:text-3xl">
            The people
            <br /> behind the work.
          </h2>
        </div>
        <p className="max-w-[460px] text-xs leading-relaxed text-secondaryText md:justify-self-end">
          Our team brings together growth strategy, investment, fundraising, operations and product
          development. We are practical by design: we learn how a business actually works before we
          create what it needs next, and we work together for the next stage.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-[2fr_repeat(5,minmax(0,0.5fr))]">
        {TEAM_MEMBERS.slice(0, 1).map((member) => (
          <article
            key={member.id}
            className="group relative col-span-2 h-[540px] overflow-hidden bg-[#ededed] lg:col-span-1 lg:h-[455px]"
          >
            <img
              src={member.image}
              alt={member.imageAlt}
              className="absolute inset-x-0 top-[82px] h-[calc(100%-82px)] w-full object-cover object-[center_25%] grayscale transition duration-500 group-hover:grayscale-0 sm:top-[88px] sm:h-[calc(100%-88px)]"
            />
            <div className="absolute inset-x-0 top-0 p-5 text-foreground sm:p-6">
              <h3 className="text-lg font-semibold">{member.name}</h3>
              <p className="mt-1 text-[10px] font-medium uppercase tracking-wide text-primary-dark">
                {member.role}
              </p>
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-[#829b91]/85 p-4 text-white backdrop-blur-md sm:p-5">
              <p className="text-[10px] leading-relaxed text-white/90">
                {member.bio}
              </p>
              <span className="mt-3 inline-flex h-5 w-5 items-center justify-center rounded-sm bg-white text-[10px] font-bold text-secondary" aria-label="LinkedIn">
                in
              </span>
            </div>
          </article>
        ))}
        <div className="col-span-2 grid grid-cols-5 gap-2 lg:contents">
          {TEAM_MEMBERS.slice(1).map((member) => (
            <article
              key={member.id}
              className="group relative h-24 overflow-hidden bg-surface lg:h-[455px]"
            >
              <img
                src={member.image}
                alt={member.imageAlt}
                className="absolute inset-0 h-full w-full object-cover object-center grayscale transition duration-500 group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-1.5 text-white lg:p-2">
                <p className="truncate text-[8px] font-semibold lg:text-[10px]">{member.name}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Container>
  </Section>
);
