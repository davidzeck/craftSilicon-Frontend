interface FormCheckboxProps {
  label: string;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
}

export function FormCheckbox({
  label,
  checked = false,
  onChange,
  disabled = false,
  className = '',
}: FormCheckboxProps) {
  return (
    <div className={`flex items-center justify-end gap-2 ${className}`}>
      <label className="text-[11px] font-semibold text-text-dark text-right">
        {label}
      </label>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange?.(e.target.checked)}
        disabled={disabled}
        className="w-4 h-4 border border-border-grey bg-input-bg"
      />
    </div>
  );
}
