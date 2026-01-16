interface Option {
  value: string;
  label: string;
}

interface FormSelectProps {
  label: string;
  value?: string;
  onChange?: (value: string) => void;
  options: Option[];
  disabled?: boolean;
  className?: string;
  labelWidth?: string;
  selectClassName?: string;
}

export function FormSelect({
  label,
  value = '',
  onChange,
  options,
  disabled = false,
  className = '',
  labelWidth = 'w-32',
  selectClassName = '',
}: FormSelectProps) {
  return (
    <div className={`flex items-center gap-1 ${className}`}>
      <label className={`${labelWidth} text-right text-[11px] font-semibold text-text-dark pr-2 shrink-0`}>
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        disabled={disabled}
        className={`flex-1 h-[22px] px-1 text-[11px] border border-border-grey bg-input-bg disabled:bg-gray-200 ${selectClassName}`}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
