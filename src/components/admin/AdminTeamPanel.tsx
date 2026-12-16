import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { FilePlus, LinkedinLogo } from '@/components/ui/icons';
import { Pencil, Trash2, X } from 'lucide-react';
import {
  listAdminTeamMembers,
  removeTeamMember,
  saveTeamMember,
  type AdminTeamMember,
  type TeamMemberInput,
} from '@/data/teamPortal';

const emptyMember: TeamMemberInput = {
  id: '',
  name: '',
  role: '',
  bio: '',
  image: '',
  image_alt: '',
  linkedin_url: '',
  display_order: 1,
};

const fieldClass =
  'mt-2 h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15';
const textAreaClass =
  'mt-2 min-h-28 w-full rounded-lg border border-border bg-white px-3 py-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15';

const slugify = (value: string) =>
  value.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function toInput(member: AdminTeamMember): TeamMemberInput {
  return {
    id: member.id,
    name: member.name,
    role: member.role,
    bio: member.bio,
    image: member.image,
    image_alt: member.image_alt,
    linkedin_url: member.linkedin_url,
    display_order: member.display_order,
  };
}

export function AdminTeamPanel() {
  const [members, setMembers] = useState<AdminTeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [editorOpen, setEditorOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState<AdminTeamMember | null>(null);
  const [draft, setDraft] = useState<TeamMemberInput>(emptyMember);

  const loadMembers = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      setMembers(await listAdminTeamMembers());
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Unable to load team profiles.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadMembers();
  }, [loadMembers]);

  const startNew = () => {
    setEditing(null);
    const nextOrder = members.length
      ? Math.max(...members.map((member) => member.display_order)) + 1
      : 1;
    setDraft({ ...emptyMember, display_order: nextOrder });
    setError('');
    setEditorOpen(true);
  };

  const startEdit = (member: AdminTeamMember) => {
    setEditing(member);
    setDraft(toInput(member));
    setError('');
    setEditorOpen(true);
  };

  const save = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setError('');
    setNotice('');
    const member: TeamMemberInput = {
      ...draft,
      id: editing?.id ?? slugify(draft.name),
      name: draft.name.trim(),
      role: draft.role.trim(),
      bio: draft.bio.trim(),
      image: draft.image.trim(),
      image_alt: draft.image_alt.trim(),
      linkedin_url: draft.linkedin_url.trim(),
    };

    try {
      if (!member.id) throw new Error('Enter a name to create a valid profile ID.');
      await saveTeamMember(member);
      await loadMembers();
      setEditorOpen(false);
      setNotice(editing ? 'Team profile updated.' : 'Team profile added.');
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Unable to save team profile.');
    } finally {
      setSaving(false);
    }
  };

  const deleteMember = async (member: AdminTeamMember) => {
    if (!window.confirm(`Remove ${member.name} from the team section?`)) return;
    setError('');
    setNotice('');
    try {
      await removeTeamMember(member.id);
      await loadMembers();
      setNotice(`${member.name} removed from the website team section.`);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Unable to delete team profile.');
    }
  };

  return (
    <>
      <section className="motion-safe:animate-enter-up">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm text-secondaryText">
              Manage the people, roles, biographies, photos, and optional LinkedIn links shown on the
              website.
            </p>
            <p className="mt-1 text-xs text-muted">
              Profiles appear in display order starting at 1; lower numbers appear first.
            </p>
          </div>
          <button
            type="button"
            onClick={startNew}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-white transition hover:bg-primary-dark"
          >
            <FilePlus size={19} /> Add team member
          </button>
        </div>

        {error && (
          <p role="alert" className="mb-4 rounded-lg bg-danger-bg p-3 text-sm text-danger">
            {error}
          </p>
        )}
        {notice && (
          <p role="status" className="mb-4 rounded-lg bg-success-bg p-3 text-sm text-success-text">
            {notice}
          </p>
        )}

        {loading ? (
          <div className="rounded-xl border border-border bg-white p-8 text-sm text-secondaryText">
            Loading team profiles…
          </div>
        ) : members.length ? (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {members.map((member) => (
              <article
                key={member.id}
                className="overflow-hidden rounded-xl border border-border bg-white transition-shadow hover:shadow-md"
              >
                <img
                  src={member.image}
                  alt={member.image_alt}
                  className="aspect-[16/10] w-full bg-surface object-cover"
                />
                <div className="p-4">
                  <h2 className="font-display text-lg font-semibold">{member.name}</h2>
                  <p className="mt-1 text-sm font-medium text-primary-text">{member.role}</p>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-secondaryText">
                    {member.bio}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
                    {member.linkedin_url ? (
                      <span className="inline-flex items-center gap-1.5 text-xs text-secondaryText">
                        <LinkedinLogo size={16} /> LinkedIn linked
                      </span>
                    ) : (
                      <span className="text-xs text-muted">No LinkedIn link</span>
                    )}
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => startEdit(member)}
                        aria-label={`Edit ${member.name}`}
                        className="grid h-9 w-9 place-items-center rounded-lg border border-border text-secondaryText hover:bg-surface"
                      >
                        <Pencil size={17} />
                      </button>
                      <button
                        type="button"
                        onClick={() => void deleteMember(member)}
                        aria-label={`Delete ${member.name}`}
                        className="grid h-9 w-9 place-items-center rounded-lg border border-border text-danger hover:bg-danger-bg"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-border bg-white p-10 text-center">
            <h2 className="font-semibold">No team profiles yet</h2>
            <p className="mt-2 text-sm text-secondaryText">
              Add a profile to show your team on the website.
            </p>
          </div>
        )}
      </section>

      {editorOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#08100dcc] p-0 backdrop-blur-sm motion-safe:animate-fade-in sm:items-center sm:p-5">
          <form
            onSubmit={save}
            className="max-h-[94svh] w-full max-w-2xl overflow-y-auto rounded-t-2xl bg-white p-5 shadow-2xl motion-safe:animate-enter-up sm:rounded-2xl sm:p-7"
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <p className="type-eyebrow text-primary-text">
                  {editing ? 'Edit profile' : 'New profile'}
                </p>
                <h2 className="mt-1 font-display text-2xl font-semibold">
                  {editing ? 'Update team member' : 'Add team member'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                aria-label="Close team editor"
                className="grid h-10 w-10 place-items-center rounded-lg border border-border hover:bg-surface"
              >
                <X size={20} />
              </button>
            </div>
            {error && (
              <p role="alert" className="mb-4 rounded-lg bg-danger-bg p-3 text-sm text-danger">
                {error}
              </p>
            )}
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-medium">
                Full name
                <input
                  className={fieldClass}
                  value={draft.name}
                  onChange={(event) => setDraft({ ...draft, name: event.target.value })}
                  required
                  maxLength={120}
                />
              </label>
              <label className="text-sm font-medium">
                Role
                <input
                  className={fieldClass}
                  value={draft.role}
                  onChange={(event) => setDraft({ ...draft, role: event.target.value })}
                  required
                  maxLength={160}
                />
              </label>
              <label className="text-sm font-medium sm:col-span-2">
                Biography
                <textarea
                  className={textAreaClass}
                  value={draft.bio}
                  onChange={(event) => setDraft({ ...draft, bio: event.target.value })}
                  required
                  maxLength={2000}
                />
              </label>
              <label className="text-sm font-medium sm:col-span-2">
                Photo URL
                <input
                  className={fieldClass}
                  type="url"
                  value={draft.image}
                  onChange={(event) => setDraft({ ...draft, image: event.target.value })}
                  required
                />
              </label>
              {draft.image && (
                <img
                  src={draft.image}
                  alt=""
                  className="aspect-[16/7] max-h-56 w-full rounded-lg bg-surface object-cover sm:col-span-2"
                />
              )}
              <label className="text-sm font-medium sm:col-span-2">
                Photo description
                <input
                  className={fieldClass}
                  value={draft.image_alt}
                  onChange={(event) => setDraft({ ...draft, image_alt: event.target.value })}
                  required
                />
              </label>
              <label className="text-sm font-medium sm:col-span-2">
                LinkedIn profile URL <span className="font-normal text-muted">(optional)</span>
                <input
                  className={fieldClass}
                  type="url"
                  value={draft.linkedin_url}
                  onChange={(event) => setDraft({ ...draft, linkedin_url: event.target.value })}
                  placeholder="https://www.linkedin.com/in/…"
                />
              </label>
              <label className="text-sm font-medium">
                Display order
                <input
                  className={fieldClass}
                  type="number"
                  min={1}
                  value={draft.display_order}
                  onChange={(event) =>
                    setDraft({ ...draft, display_order: Number(event.target.value) })
                  }
                  required
                />
              </label>
            </div>
            <div className="mt-7 flex flex-col-reverse justify-end gap-3 border-t border-border pt-5 sm:flex-row">
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                className="h-11 rounded-lg border border-border px-5 text-sm font-semibold hover:bg-surface"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="h-11 rounded-lg bg-secondary px-5 text-sm font-semibold text-white hover:bg-primary disabled:opacity-50"
              >
                {saving ? 'Saving…' : editing ? 'Save changes' : 'Add team member'}
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
