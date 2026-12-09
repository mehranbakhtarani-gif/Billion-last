import React, { useState } from 'react';
import { SearchableSelectModal, SelectOption } from './SearchableSelectModal';
import { ChevronDown } from 'lucide-react';

interface SearchableSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  title?: string;
  searchPlaceholder?: string;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
}

export const SearchableSelect: React.FC<SearchableSelectProps> = ({
  value,
  onChange,
  options,
  title = 'انتخاب گزینه',
  searchPlaceholder = 'جستجو در موارد...',
  placeholder = 'انتخاب کنید...',
  className = '',
  disabled = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const selectedOption = options.find((opt) => opt.value === value);

  return (
    <>
      <button
        type="button"
        disabled={disabled}
        onClick={() => !disabled && setIsOpen(true)}
        className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-semibold text-slate-900 dark:text-white hover:border-teal-500/50 transition-all cursor-pointer disabled:opacity-50 ${className}`}
      >
        <span className="truncate">{selectedOption ? selectedOption.label : placeholder}</span>
        <ChevronDown className="w-4 h-4 text-slate-400 shrink-0 mr-1" />
      </button>

      <SearchableSelectModal
        open={isOpen}
        title={title}
        searchPlaceholder={searchPlaceholder}
        options={options}
        selectedValue={value}
        onSelect={(val) => {
          onChange(val);
          setIsOpen(false);
        }}
        onClose={() => setIsOpen(false)}
      />
    </>
  );
};
