/**
 * File: src/components/sections/TeamSection.tsx
 * Purpose: Displays team member profiles.
 * Used by: HomePage.
 * Notes: Profile content comes from teamMembers.
 */
import { useEffect, useState, type FC } from 'react';
import { LinkedinLogo } from '@/components/ui/icons';
import { getTeamMembers } from '@/data/teamPortal';
import { TEAM_MEMBERS } from '@/data/teamMembers';
import { Container, Section, SectionHeader } from '@/components/layout';
import { Button } from '@/components/ui';

type TeamMember = (typeof TEAM_MEMBERS)[number];

/**
 * Card layout follows the design (550 x 642):
 * - the grayscale photo fills the entire card, edge to edge, top to bottom
 * - name and role sit directly on the photo (no header background)
 * - a soft dark fade at the top keeps the text readable on any photo
 * - a translucent green-grey footer holds the LinkedIn icon and bio
 * Sizes use container units (cqw) so the card scales like the design.
 */
const CARD_BASE =
  'relative overflow-hidden rounded-sm bg-surface-subtle [container-type:inline-size]';

// Focus point of the portrait inside the card.
// '50% 0%' keeps the top of the photo; raise the second number to shift
// the image up (shows more chin/neck), lower it to show more headroom.
const PHOTO_POSITION = '50% 0%';

const NAME_COLOR = 'text-white';
const ROLE_COLOR = 'text-brand-team-role';
const SHOW_TOP_FADE = true;

const MemberPhoto: FC<{ member: TeamMember; className?: string; eager?: boolean }> = ({
  member,
  className = '',
  eager = false,
}) => (
  <>
    <img
      src={member.image}
      alt={member.imageAlt}
      loading={eager ? 'eager' : 'lazy'}
      style={{ objectPosition: PHOTO_POSITION }}
      className={`absolute inset-0 h-full w-full object-cover grayscale ${className}`}
    />
    {SHOW_TOP_FADE && (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-[34%] bg-gradient-to-b from-black/60 via-black/25 to-transparent"
      />
    )}
  </>
);

const MemberHeader: FC<{ member: TeamMember }> = ({ member }) => (
  <div className="pointer-events-none absolute inset-x-0 top-0 z-[2] px-[5.8cqw] pt-[5.8cqw]">
    <h3
      className={`font-display text-[clamp(1.4rem,5.8cqw,2.1rem)] font-semibold leading-tight tracking-tight [text-shadow:0_1px_6px_rgba(0,0,0,0.35)] ${NAME_COLOR}`}
    >
      {member.name}
    </h3>
    <p
      className={`mt-[0.8cqw] text-[clamp(0.6875rem,2.55cqw,0.875rem)] font-semibold uppercase tracking-[0.02em] [text-shadow:0_1px_4px_rgba(0,0,0,0.35)] ${ROLE_COLOR}`}
    >
      {member.role}
    </p>
  </div>
);

const MemberFooter: FC<{ member: TeamMember }> = ({ member }) => (
  <div className="absolute inset-x-0 bottom-0 z-[2] min-h-[24.2%] bg-surface-team-overlay/70 px-[5.8cqw] py-[5cqw] text-white backdrop-blur-sm">
    {member.linkedinUrl && (
      <a
        href={member.linkedinUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={`${member.name} on LinkedIn`}
        className="relative z-[3] mb-[2.2cqw] inline-block text-white transition-opacity hover:opacity-80"
      >
        {/* The icon itself is the white rounded square with a see-through "in" */}
        <span className="block h-[clamp(1.5rem,5.8cqw,2rem)] w-[clamp(1.5rem,5.8cqw,2rem)]">
          <LinkedinLogo className="h-full w-full" />
        </span>
      </a>
    )}
    <p className="max-w-xl text-[clamp(0.75rem,2.55cqw,0.875rem)] leading-[1.55] text-white">
      {member.bio}
    </p>
  </div>
);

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
          rows.some((member) => member.id === current) ? current : (rows[0]?.id ?? '')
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
          <SectionHeader
            eyebrow="Our team"
            title={
              <>
                The people
                <br /> behind the work.
              </>
            }
            className="mb-0 max-w-none"
            eyebrowClassName="type-eyebrow mb-4 text-muted"
            titleClassName="font-display text-2xl font-medium leading-tight tracking-tight sm:text-3xl"
          />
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
            {/* Mobile and tablet: one large card plus a thumbnail strip */}
            <div className={`${CARD_BASE} aspect-[0.854/1] lg:hidden`}>
              <MemberPhoto member={activeMember} eager />
              <MemberHeader member={activeMember} />
              <MemberFooter member={activeMember} />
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
                  <Button
                    unstyled
                    key={member.id}
                    type="button"
                    onClick={() => setActiveId(member.id)}
                    aria-pressed={isActive}
                    aria-label={`View ${member.name}, ${member.role}`}
                    className={`overflow-hidden rounded-sm bg-surface-subtle transition-opacity duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
                      isActive ? 'opacity-100' : 'opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={member.image}
                      alt=""
                      loading="lazy"
                      style={{ objectPosition: PHOTO_POSITION }}
                      className="aspect-[0.68] w-full object-cover grayscale"
                    />
                  </Button>
                );
              })}
            </div>

            {/* Desktop: expanding accordion row, the active card matches the design */}
            <div className="hidden gap-2 lg:flex" style={{ height: 500 }}>
              {members.map((member) => {
                const isActive = member.id === activeMember.id;
                return (
                  <article
                    key={member.id}
                    className={`${CARD_BASE} min-w-0 transition-[flex] duration-500 motion-reduce:transition-none`}
                    style={{ flex: isActive ? '3 1 0%' : '1 1 0%' }}
                  >
                    <MemberPhoto
                      member={member}
                      className={`transition duration-500 ${isActive ? 'scale-100' : 'scale-105'}`}
                    />

                    {isActive ? (
                      <>
                        <MemberHeader member={member} />
                        <MemberFooter member={member} />
                      </>
                    ) : (
                      <Button
                        unstyled
                        type="button"
                        onClick={() => setActiveId(member.id)}
                        onMouseEnter={() => setActiveId(member.id)}
                        onFocus={() => setActiveId(member.id)}
                        aria-label={`Show ${member.name}, ${member.role}`}
                        className="absolute inset-0 z-[2] h-full w-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                      />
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
