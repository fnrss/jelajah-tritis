export function PageHeader({
  eyebrow,
  title,
  subtitle,
  image = '/images/hero-menoreh.jpg',
  children,
}) {
  return (
    <section className="relative overflow-hidden bg-forest-950 pt-28 pb-16 sm:pt-32 sm:pb-20">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-35"
        style={{ backgroundImage: `url(${image})` }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-forest-950/75 via-forest-950/70 to-forest-950/90"
        aria-hidden="true"
      />
      <div className="container-page relative z-10">
        {eyebrow && (
          <span className="inline-flex items-center gap-2 rounded-full border border-cream-200/25 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-cream-100 backdrop-blur-sm">
            {eyebrow}
          </span>
        )}
        <h1 className="mt-4 max-w-3xl font-serif text-3xl font-semibold leading-tight text-cream-50 sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-cream-100/85 sm:text-lg">
            {subtitle}
          </p>
        )}
        {children && <div className="mt-6">{children}</div>}
      </div>
    </section>
  );
}
