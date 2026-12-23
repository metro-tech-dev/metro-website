/**
 * File: src/components/admin/AdminSearchField.tsx
 * Purpose: Renders the labeled admin search control.
 * Used by: src/pages/AdminPage.tsx.
 * Notes: Uses the shared Input primitive with caller-owned styling.
 */
import { MagnifyingGlass } from '@/components/ui/icons';
import { Input } from '@/components/ui';

export function AdminSearchField({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}) {
  return (
    <label className="flex h-11 max-w-lg items-center gap-2 rounded-lg border border-border bg-white px-3 text-muted focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15">
      <MagnifyingGlass size={18} />
      <Input
        unstyled
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="h-full min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted"
      />
    </label>
  );
}
