import { useEffect, useState, type FC } from 'react';
import { ArrowUpRight } from 'lucide-react';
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
            <div className="relative overflow-hidden rounded-md bg-surface lg:hidden">
              <div className="relative" style={{ height: 'min(620px, 165vw)' }}>
                <img
                  src={activeMember.image}
                  alt={activeMember.imageAlt}
                  className="absolute inset-0 h-full w-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/20" />
                <div className="absolute inset-x-0 top-0 p-6 text-white sm:p-8">
                  <h3 className="font-display text-2xl font-semibold leading-tight">
                    {activeMember.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-primary sm:text-sm">
                    {activeMember.role}
                  </p>
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-[#78918b]/80 p-5 text-white backdrop-blur-md sm:p-6">
                  {activeMember.linkedinUrl && (
                    <a
                      href={activeMember.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${activeMember.name} on LinkedIn`}
                      className="relative mb-3 inline-flex h-9 w-9 items-center justify-center rounded-sm bg-white text-secondary transition-colors hover:bg-primary hover:text-white"
                    >
                      <LinkedinLogo size={19} weight="fill" />
                      <ArrowUpRight size={11} className="absolute -right-1 -top-1" />
                    </a>
                  )}
                  <p className="max-w-xl text-sm leading-relaxed text-white/95">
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
                    className={`group/thumb overflow-hidden rounded-sm border-2 transition-colors ${
                      isActive ? 'border-primary' : 'border-transparent'
                    }`}
                  >
                    <img
                      src={member.image}
                      alt=""
                      loading="lazy"
                      className="aspect-[0.78] w-full object-cover object-center transition duration-300"
                      style={{ filter: isActive ? 'grayscale(0)' : 'grayscale(1)' }}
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
                    className={`group/card relative min-w-0 overflow-hidden rounded-md bg-surface transition-[flex] duration-500 motion-reduce:transition-none ${
                      isActive ? 'flex-[3]' : 'flex-1'
                    }`}
                    style={{ flex: isActive ? '3 1 0%' : '1 1 0%' }}
                  >
                    <img
                      src={member.image}
                      alt={member.imageAlt}
                      loading="lazy"
                      className={`absolute inset-0 h-full w-full object-cover object-center transition duration-500 ${
                        isActive ? 'scale-100' : 'scale-105'
                      }`}
                      style={{ filter: isActive ? 'grayscale(0)' : 'grayscale(1)' }}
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
                        <div className="pointer-events-none absolute inset-x-0 top-0 z-[2] bg-gradient-to-b from-white/90 via-white/45 to-transparent px-6 pb-12 pt-6">
                          <h3 className="font-display text-2xl font-semibold leading-tight text-foreground">
                            {member.name}
                          </h3>
                          <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-primary-text">
                            {member.role}
                          </p>
                        </div>
                        <div className="absolute inset-x-0 bottom-0 z-[2] bg-[#78918b]/80 p-5 text-white backdrop-blur-md">
                          {member.linkedinUrl && (
                            <a
                              href={member.linkedinUrl}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`${member.name} on LinkedIn`}
                              className="relative z-[3] mb-3 inline-flex h-9 w-9 items-center justify-center rounded-sm bg-white text-secondary transition-colors hover:bg-primary hover:text-white"
                            >
                              <LinkedinLogo size={19} weight="fill" />
                              <ArrowUpRight size={11} className="absolute -right-1 -top-1" />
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
