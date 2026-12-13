export function Footer() {
  return (
    <footer className="border-t border-black/10 bg-[var(--color-ink)] py-10 text-center text-white">
      <p className="text-lg font-bold">LEARNHUB</p>
      <p className="mx-auto mt-2 max-w-md text-xs text-white/60">
        A concept learning platform demo designed and built by{' '}
        <a href="https://bigcreater65-studio.github.io/website/" className="underline hover:text-white" target="_blank" rel="noopener noreferrer">
          BIGCREATER65
        </a>
        . Not a real institution.
      </p>
    </footer>
  )
}
