import { useEffect, useState, type FC } from 'react';
import { LinkedinLogo } from '@/components/ui/icons';
import { getTeamMembers } from '@/data/teamPortal';
import { TEAM_MEMBERS } from '@/data/teamMembers';
import { Container, Section } from '@/components/layout';

export const TeamSection: FC = () => {
  const [members, setMembers] = useState(TEAM_MEMBERS);
  const [activeId, setActiveId] = useState(TEAM_MEMBERS[0]?.id ?? '');
  const [loadError, setLoadError] = useState('');
  const activeMember = members.find((member) => member.id === activeId) ?? members[0];

  useEffect(() => {
    let active = true;
    void getTeamMembers()
      .then((rows) => {
        if (!active) return;
        setMembers(rows);
        setActiveId((current) =>
          rows.some((member) => member.id === current) ? current : rows[0]?.id ?? '',
        );
      })
      .catch((caught: unknown) => {
        if (active) {
          console.error('Could not load team profiles from Supabase.', caught);
          setLoadError('Admin-managed profiles are unavailable; showing the saved team list.');
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return (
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
          <p className="max-w-[460px] text-sm leading-relaxed text-secondaryText md:justify-self-end">
            Our team brings together growth strategy, investment, fundraising, operations and
            product development. We learn how a business works before shaping what it needs next.
          </p>
        </div>
        {loadError && (
          <p role="status" className="mb-4 text-sm text-muted">
            Showing saved team profiles. {loadError}
          </p>
        )}
        {activeMember ? (
          <>
            <div className="relative aspect-[0.854/1] overflow-hidden rounded-sm bg-[#eeeeee] lg:hidden">
              <div className="absolute inset-0">
                <img
                  src={activeMember.image}
                  alt={activeMember.imageAlt}
                  className="absolute inset-x-0 bottom-0 top-[19.4%] h-[80.6%] w-full object-cover object-top grayscale"
                />
                <div className="absolute inset-x-0 top-0 z-[1] h-[calc(19.4%+32px)] bg-gradient-to-b from-[#eeeeee] via-[#eeeeee] to-transparent px-[5.8%] pt-[6.5%] text-[#171717]">
                  <h3 className="font-display text-[clamp(1.5rem,5.5vw,2rem)] font-semibold leading-tight">
                    {activeMember.name}
                  </h3>
                  <p className="mt-1 text-[clamp(0.75rem,2.55vw,0.875rem)] font-semibold uppercase tracking-wide text-[#29a844]">
                    {activeMember.role}
                  </p>
                </div>
                <div className="absolute inset-x-0 bottom-0 min-h-[24.5%] bg-[#829893]/80 p-[5.8%] text-white backdrop-blur-md">
                  {activeMember.linkedinUrl && (
                    <a
                      href={activeMember.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${activeMember.name} on LinkedIn`}
                      className="relative mb-3 inline-flex h-[clamp(24px,5.8vw,32px)] w-[clamp(24px,5.8vw,32px)] items-center justify-center rounded-sm bg-white text-secondary transition-colors hover:bg-primary hover:text-white"
                    >
                      <LinkedinLogo size={20} weight="fill" />
                    </a>
                  )}
                  <p className="max-w-xl text-[clamp(0.75rem,2.55vw,0.875rem)] leading-relaxed text-white/95">
                    {activeMember.bio}
                  </p>
                </div>
              </div>
            </div>

            <div
              className="mt-4 grid grid-cols-6 gap-2 lg:hidden"
              role="group"
              aria-label="Choose a team member"
              style={{ gridTemplateColumns: 'repeat(6, minmax(0, 1fr))' }}
            >
              {members.map((member) => {
                const isActive = member.id === activeMember.id;
                return (
                  <button
                    key={member.id}
                    type="button"
                    onClick={() => setActiveId(member.id)}
                    onMouseEnter={() => setActiveId(member.id)}
                    aria-pressed={isActive}
                    aria-label={`View ${member.name}, ${member.role}`}
                    className="group/thumb overflow-hidden rounded-sm"
                  >
                    <img
                      src={member.image}
                      alt=""
                      loading="lazy"
                      className="aspect-[0.68] w-full object-cover object-center grayscale transition duration-300"
                    />
                  </button>
                );
              })}
            </div>

            <div className="hidden gap-2 lg:flex" style={{ height: 500 }}>
              {members.map((member) => {
                const isActive = member.id === activeMember.id;
                return (
                  <article
                    key={member.id}
                    className={`group/card relative min-w-0 overflow-hidden rounded-sm bg-[#eeeeee] transition-[flex] duration-500 motion-reduce:transition-none ${
                      isActive ? 'flex-[3]' : 'flex-1'
                    }`}
                    style={{ flex: isActive ? '3 1 0%' : '1 1 0%' }}
                  >
                    <img
                      src={member.image}
                      alt={member.imageAlt}
                      loading="lazy"
                      className={`absolute inset-x-0 bottom-0 top-[19.4%] h-[80.6%] w-full object-cover object-top grayscale transition duration-500 ${
                        isActive ? 'scale-100' : 'scale-105'
                      }`}
                    />
                    {!isActive && (
                      <button
                        type="button"
                        onClick={() => setActiveId(member.id)}
                        onMouseEnter={() => setActiveId(member.id)}
                        onFocus={() => setActiveId(member.id)}
                        aria-label={`Show ${member.name}, ${member.role}`}
                        className="absolute inset-0 z-[1] w-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                      />
                    )}
                    {isActive && (
                      <>
                        <button
                          type="button"
                          onClick={() => setActiveId(member.id)}
                          onMouseEnter={() => setActiveId(member.id)}
                          onFocus={() => setActiveId(member.id)}
                          aria-label={`${member.name}, selected profile`}
                          className="absolute inset-0 z-[1] w-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                        />
                        <div className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-[calc(19.4%+32px)] bg-gradient-to-b from-[#eeeeee] via-[#eeeeee] to-transparent px-8 pt-8 text-[#171717]">
                          <h3 className="font-display text-[clamp(1.5rem,2.2vw,2rem)] font-semibold leading-tight">
                            {member.name}
                          </h3>
                          <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-[#29a844]">
                            {member.role}
                          </p>
                        </div>
                        <div className="absolute inset-x-0 bottom-0 z-[2] bg-[#829893]/80 p-5 text-white backdrop-blur-md">
                          {member.linkedinUrl && (
                            <a
                              href={member.linkedinUrl}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`${member.name} on LinkedIn`}
                              className="relative z-[3] mb-3 inline-flex h-8 w-8 items-center justify-center rounded-sm bg-white text-secondary transition-colors hover:bg-primary hover:text-white"
                            >
                              <LinkedinLogo size={19} weight="fill" />
                            </a>
                          )}
                          <p className="max-w-xl text-xs leading-relaxed text-white/95 sm:text-sm">
                            {member.bio}
                          </p>
                        </div>
                      </>
                    )}
                  </article>
                );
              })}
            </div>
          </>
        ) : (
          <p className="rounded-lg border border-border p-8 text-center text-sm text-secondaryText">
            Team profiles will be added soon.
          </p>
        )}
      </Container>
    </Section>
  );
};
