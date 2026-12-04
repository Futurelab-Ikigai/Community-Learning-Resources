// "Built by Futurelab Studios" credit shown at the foot of every page.

const FUTURELAB_URL = 'https://futurelabstudios.com'

export default function CraftedBy() {
  return (
    <footer className="mt-10 pt-6 pb-2 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3 select-none">
      <p className="text-xs text-muted-foreground">© 2026 Community Learning Resource</p>
      <a
        href={FUTURELAB_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2.5 text-muted-foreground hover:text-foreground transition-colors"
      >
        <span className="text-[10px] font-bold uppercase tracking-[0.12em] leading-none">Built by</span>
        <span className="bg-white rounded-full px-3 py-1.5 border border-[rgba(17,17,17,0.08)]">
          <img src="/brand/futurelab-studios.png" alt="Futurelab Studios" className="h-3.5 w-auto object-contain" />
        </span>
      </a>
    </footer>
  )
}
