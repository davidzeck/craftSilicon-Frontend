interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  variant?: 'default' | 'primary';
  className?: string;
}

export function Button({
  children,
  onClick,
  disabled = false,
  variant = 'default',
  className = '',
}: ButtonProps) {
  const baseStyles = 'w-[70px] h-[25px] text-[11px] font-medium border transition-colors';

  const variantStyles = {
    default: 'bg-gradient-to-b from-gray-100 to-gray-200 border-gray-400 text-text-dark hover:from-gray-200 hover:to-gray-300 disabled:opacity-50',
    primary: 'bg-gradient-to-b from-blue-500 to-blue-600 border-blue-700 text-white hover:from-blue-600 hover:to-blue-700 disabled:opacity-50',
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
