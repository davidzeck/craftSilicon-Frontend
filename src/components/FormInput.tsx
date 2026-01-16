interface FormInputProps {
  label: string;
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  readOnly?: boolean;
  hasSearch?: boolean;
  className?: string;
  inputClassName?: string;
  labelWidth?: string;
}

export function FormInput({
  label,
  value = '',
  onChange,
  placeholder,
  disabled = false,
  readOnly = false,
  hasSearch = false,
  className = '',
  inputClassName = '',
  labelWidth = 'w-32',
}: FormInputProps) {
  return (
    <div className={`flex items-center gap-1 ${className}`}>
      <label className={`${labelWidth} text-right text-[11px] font-semibold text-text-dark pr-2 shrink-0`}>
        {label}
      </label>
      <div className="relative flex-1">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          readOnly={readOnly}
          className={`w-full h-[22px] px-2 text-[11px] border border-border-grey bg-input-bg disabled:bg-gray-200 ${inputClassName}`}
        />
        {hasSearch && (
          <button className="absolute right-0 top-0 h-[22px] w-[22px] flex items-center justify-center bg-input-bg border-l border-border-grey">
            <svg className="w-3 h-3 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
