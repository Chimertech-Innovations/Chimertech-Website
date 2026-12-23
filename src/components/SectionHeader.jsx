export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  dark = false,
}) {
  const alignClasses = align === 'center' ? 'mx-auto text-center max-w-3xl' : 'max-w-3xl';

  return (
    <div className={alignClasses}>
      {eyebrow && (
        <span
          className={`inline-block rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-wider ${
            dark
              ? 'bg-emerald-400/15 text-emerald-300'
              : 'bg-brand-100 text-brand-900'
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl ${
          dark ? 'text-white' : 'text-slate-900'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            dark ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
