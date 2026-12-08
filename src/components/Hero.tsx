export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[var(--color-ink)] py-24 text-center text-white sm:py-28">
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{ background: 'radial-gradient(ellipse at top, rgba(45,212,191,0.25), transparent 60%)' }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-2xl px-5">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-accent-light)]">Learn Anything, Anywhere</p>
        <h1 className="text-4xl font-bold leading-tight sm:text-5xl">Skills that move your career forward.</h1>
        <p className="mt-5 text-white/70">Practical courses in design, development, business, and marketing — taught by working practitioners.</p>
        <a href="#courses" className="mt-8 inline-flex rounded-full bg-[var(--color-accent)] px-7 py-3 text-sm font-semibold text-white">
          Browse Courses
        </a>
      </div>
    </section>
  )
}
