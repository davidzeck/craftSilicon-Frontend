interface SectionHeaderProps {
  title: string;
  className?: string;
}

export function SectionHeader({ title, className = '' }: SectionHeaderProps) {
  return (
    <div className={`bg-gradient-to-r from-secondary-blue to-header-blue text-white text-[11px] font-semibold px-3 py-1 ${className}`}>
      {title}
    </div>
  );
}
