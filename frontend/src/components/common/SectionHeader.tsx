interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'left',
}: SectionHeaderProps) {
  return (
    <div
      className={`space-y-2.5 mb-10 ${
        align === 'center' ? 'text-center max-w-2xl mx-auto' : 'max-w-2xl'
      }`}
    >
      <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#55C7E8]">
        {eyebrow}
      </p>
      <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-light tracking-[-0.02em] text-[#F5F7FA]">
        {title}
      </h2>
      {subtitle && (
        <p className="text-sm sm:text-[15px] font-light text-[#A7B0C0] leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
