/**
 * File: src/data/teamPortal.ts
 * Purpose: Provides team portal data operations.
 * Used by: team administration UI.
 * Notes: Keeps external data access outside components.
 */
import { TEAM_MEMBERS } from '@/data/teamMembers';
import { isSupabaseConfigured, requireSupabase } from '@/lib/supabase';

export interface AdminTeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  image_alt: string;
  linkedin_url: string;
  display_order: number;
  created_at?: string;
  updated_at?: string;
}

export type TeamMemberInput = Omit<AdminTeamMember, 'created_at' | 'updated_at'>;

function mapTeamRecord(record: AdminTeamMember) {
  return {
    id: record.id,
    name: record.name,
    role: record.role,
    bio: record.bio,
    image: record.image,
    imageAlt: record.image_alt,
    linkedinUrl: record.linkedin_url,
  };
}

export async function getTeamMembers() {
  if (!isSupabaseConfigured) return TEAM_MEMBERS;

  const { data, error } = await requireSupabase()
    .from('team_members')
    .select('id, name, role, bio, image, image_alt, linkedin_url, display_order')
    .order('display_order', { ascending: true })
    .returns<AdminTeamMember[]>();

  if (error) throw new Error(`Could not load team profiles: ${error.message}`);
  return data.map(mapTeamRecord);
}

export async function listAdminTeamMembers(): Promise<AdminTeamMember[]> {
  const { data, error } = await requireSupabase()
    .from('team_members')
    .select('*')
    .order('display_order', { ascending: true })
    .returns<AdminTeamMember[]>();

  if (error) throw new Error(`Could not load team profiles: ${error.message}`);
  return data.map((member) => ({
    ...member,
    display_order: Math.max(1, member.display_order + 1),
  }));
}

export async function saveTeamMember(member: TeamMemberInput): Promise<void> {
  const databaseMember = {
    ...member,
    display_order: Math.max(0, member.display_order - 1),
  };
  const { error } = await requireSupabase()
    .from('team_members')
    .upsert(databaseMember, { onConflict: 'id' });

  if (error) throw new Error(`Could not save team profile: ${error.message}`);
}

export async function removeTeamMember(id: string): Promise<void> {
  const { error } = await requireSupabase().from('team_members').delete().eq('id', id);
  if (error) throw new Error(`Could not delete team profile: ${error.message}`);
}
