/**
 * File: src/components/ui/Dropdown.tsx
 * Purpose: Implements the shared searchable dropdown and select control.
 * Used by: forms and admin pages.
 * Notes: Supports keyboard interaction and option filtering.
 */
import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type FC,
  type HTMLAttributes,
  type KeyboardEvent,
} from 'react';
import { CaretDown, CheckCircle, MagnifyingGlass } from '@/components/ui/icons';

export interface DropdownOption {
  value: string;
  label: string;
}

interface DropdownProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  options: DropdownOption[];
  noResultsOption?: DropdownOption;
  placeholder: string;
  name: string;
  defaultValue?: string;
  value?: string;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  onChange?: (value: string) => void;
}

export const Dropdown: FC<DropdownProps> = ({
  options,
  noResultsOption,
  placeholder,
  name,
  defaultValue = '',
  value,
  disabled = false,
  required = false,
  className = '',
  onChange,
  'aria-label': ariaLabel,
}) => {
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const [internalValue, setInternalValue] = useState(defaultValue);
  const selectedValue = value ?? internalValue;
  const selectedOption = options.find((option) => option.value === selectedValue);
  const filteredOptions = useMemo(() => {
    const search = query.trim().toLocaleLowerCase();
    return search
      ? options.filter((option) => option.label.toLocaleLowerCase().includes(search))
      : options;
  }, [options, query]);
  const canSelectNoResultsOption = filteredOptions.length === 0 && query.trim().length > 0;

  useEffect(() => {
    const form = rootRef.current?.closest('form');
    const handleReset = () => {
      setInternalValue(defaultValue);
      setQuery('');
      setOpen(false);
      setHighlightedIndex(0);
    };
    form?.addEventListener('reset', handleReset);

    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
        setQuery('');
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      form?.removeEventListener('reset', handleReset);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [defaultValue]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const selectOption = (option: DropdownOption) => {
    if (value === undefined) setInternalValue(option.value);
    onChange?.(option.value);
    setOpen(false);
    setQuery('');
    setHighlightedIndex(0);
  };

  const openDropdown = () => {
    if (disabled) return;
    setQuery('');
    setHighlightedIndex(0);
    setOpen(true);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (!open) {
        openDropdown();
        return;
      }
      setHighlightedIndex((current) =>
        Math.min(
          current + 1,
          canSelectNoResultsOption && noResultsOption ? 0 : filteredOptions.length - 1
        )
      );
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (!open) {
        openDropdown();
        return;
      }
      setHighlightedIndex((current) => Math.max(current - 1, 0));
    } else if (event.key === 'Enter' && open) {
      event.preventDefault();
      const option =
        filteredOptions[highlightedIndex] ??
        (canSelectNoResultsOption ? noResultsOption : undefined);
      if (option) selectOption(option);
    } else if (event.key === 'Escape' && open) {
      event.preventDefault();
      setOpen(false);
      setQuery('');
    } else if (event.key === 'Tab') {
      setOpen(false);
      setQuery('');
    }
  };

  return (
    <div ref={rootRef} className={`relative mt-1 block ${className}`}>
      <input type="hidden" name={name} value={selectedValue} required={required} />
      <div
        className={`flex h-10 w-full items-center rounded-sm border bg-white shadow-sm outline-none transition-all duration-200 disabled:bg-surface ${
          open
            ? 'border-primary ring-2 ring-primary/20'
            : 'border-border hover:border-secondary/50 hover:shadow-md'
        } ${disabled ? 'cursor-not-allowed bg-surface' : ''}`}
      >
        {open && (
          <MagnifyingGlass size={16} className="ml-3 shrink-0 text-muted" aria-hidden="true" />
        )}
        <input
          ref={inputRef}
          id={id}
          type="text"
          role="combobox"
          aria-label={ariaLabel}
          aria-expanded={open}
          aria-haspopup="listbox"
          aria-autocomplete="list"
          aria-controls={`${id}-listbox`}
          aria-activedescendant={
            open
              ? filteredOptions[highlightedIndex]
                ? `${id}-option-${highlightedIndex}`
                : canSelectNoResultsOption && noResultsOption
                  ? `${id}-no-results-option`
                  : undefined
              : undefined
          }
          autoComplete="off"
          disabled={disabled}
          value={open ? query : (selectedOption?.label ?? '')}
          placeholder={open ? 'Type to filter…' : placeholder}
          onFocus={() => {
            if (!open && !disabled) openDropdown();
          }}
          onClick={() => {
            if (!open) openDropdown();
          }}
          onChange={(event) => {
            setQuery(event.target.value);
            setHighlightedIndex(0);
            setOpen(true);
          }}
          onKeyDown={handleKeyDown}
          className={`h-full min-w-0 flex-1 bg-transparent px-3 text-left text-xs outline-none placeholder:text-muted sm:text-sm ${
            selectedOption && !open ? 'text-foreground' : 'text-muted'
          } disabled:cursor-not-allowed`}
        />
        <button
          type="button"
          tabIndex={-1}
          aria-label={open ? 'Close options' : 'Show options'}
          disabled={disabled}
          onClick={() => (open ? setOpen(false) : openDropdown())}
          className="grid h-full w-10 shrink-0 place-items-center text-muted disabled:cursor-not-allowed"
        >
          <CaretDown
            size={17}
            className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
            aria-hidden="true"
          />
        </button>
      </div>

      {open && (
        <div
          id={`${id}-listbox`}
          role="listbox"
          aria-label={ariaLabel}
          className="absolute left-0 right-0 top-[calc(100%+6px)] z-modal max-h-64 overflow-y-auto rounded-lg border border-border bg-white p-1.5 shadow-dropdown motion-safe:animate-enter-up"
        >
          {filteredOptions.length > 0 ? (
            filteredOptions.map((option, index) => {
              const selected = option.value === selectedValue;
              return (
                <button
                  key={option.value}
                  id={`${id}-option-${index}`}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onMouseEnter={() => setHighlightedIndex(index)}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => selectOption(option)}
                  className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-xs transition-colors sm:py-2.5 sm:text-sm ${
                    selected
                      ? 'bg-primary/10 font-semibold text-primary-text'
                      : highlightedIndex === index
                        ? 'bg-surface text-secondary'
                        : 'text-foreground hover:bg-surface hover:text-secondary'
                  }`}
                >
                  <span>{option.label}</span>
                  {selected && <CheckCircle size={16} className="shrink-0 text-primary-text" />}
                </button>
              );
            })
          ) : canSelectNoResultsOption && noResultsOption ? (
            <button
              id={`${id}-no-results-option`}
              type="button"
              role="option"
              aria-selected={selectedValue === noResultsOption.value}
              onMouseEnter={() => setHighlightedIndex(0)}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => selectOption(noResultsOption)}
              className={`w-full rounded-md px-3 py-2 text-left text-xs transition-colors sm:py-2.5 sm:text-sm ${
                highlightedIndex === 0
                  ? 'bg-surface text-secondary'
                  : 'text-foreground hover:bg-surface hover:text-secondary'
              }`}
            >
              No matching options. Use {noResultsOption.label} instead.
            </button>
          ) : (
            <p className="px-3 py-2 text-xs text-muted sm:text-sm" role="status">
              No matching options.
            </p>
          )}
        </div>
      )}
    </div>
  );
};
