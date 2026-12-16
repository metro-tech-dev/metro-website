import { useEffect, useId, useRef, useState, type FC, type HTMLAttributes } from 'react';
import { CaretDown, CheckCircle } from '@/components/ui/icons';

export interface DropdownOption {
  value: string;
  label: string;
}

interface DropdownProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  options: DropdownOption[];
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
  const [open, setOpen] = useState(false);
  const [internalValue, setInternalValue] = useState(defaultValue);
  const selectedValue = value ?? internalValue;
  const selectedOption = options.find((option) => option.value === selectedValue);

  useEffect(() => {
    const form = rootRef.current?.closest('form');
    const handleReset = () => {
      setInternalValue(defaultValue);
      setOpen(false);
    };
    form?.addEventListener('reset', handleReset);

    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      form?.removeEventListener('reset', handleReset);
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [defaultValue]);

  const selectOption = (option: DropdownOption) => {
    if (value === undefined) setInternalValue(option.value);
    onChange?.(option.value);
    setOpen(false);
  };

  return (
    <div ref={rootRef} className="relative mt-1 block">
      <input type="hidden" name={name} value={selectedValue} required={required} />
      <button
        id={id}
        type="button"
        role="combobox"
        aria-label={ariaLabel}
        aria-expanded={open}
        aria-haspopup="listbox"
        disabled={disabled}
        onClick={() => setOpen((current) => !current)}
        className={`flex h-10 w-full items-center justify-between rounded-sm border bg-white px-3 text-left text-xs sm:text-sm shadow-sm outline-none transition-all duration-200 disabled:cursor-not-allowed disabled:bg-surface disabled:text-muted ${
          open
            ? 'border-primary ring-2 ring-primary/20'
            : 'border-border hover:border-secondary/50 hover:shadow-md'
        } ${selectedOption ? 'text-foreground' : 'text-muted'} ${className}`}
      >
        <span className="truncate">{selectedOption?.label ?? placeholder}</span>
        <CaretDown
          size={17}
          className={`ml-3 shrink-0 text-muted transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={ariaLabel}
          className="absolute left-0 right-0 top-[calc(100%+6px)] z-modal max-h-64 overflow-y-auto rounded-lg border border-border bg-white p-1.5 shadow-dropdown motion-safe:animate-enter-up"
        >
          {options.map((option) => {
            const selected = option.value === selectedValue;
            return (
              <button
                key={option.value}
                type="button"
                role="option"
                aria-selected={selected}
                onClick={() => selectOption(option)}
                className={`flex w-full items-center justify-between rounded-md px-3 py-2 sm:py-2.5 text-left text-xs sm:text-sm transition-colors ${
                  selected
                    ? 'bg-primary/10 font-semibold text-primary-text'
                    : 'text-foreground hover:bg-surface hover:text-secondary'
                }`}
              >
                <span>{option.label}</span>
                {selected && <CheckCircle size={16} weight="fill" className="shrink-0 text-primary-text" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
