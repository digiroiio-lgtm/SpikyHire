import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/5 bg-slate-950 text-sm text-muted-foreground">
      <div className="container flex flex-col gap-4 py-10 md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} SpikyTalent Candidate Screener™</p>
        <div className="flex flex-wrap gap-4">
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <a href="mailto:team@spikytalent.com">team@spikytalent.com</a>
        </div>
      </div>
    </footer>
  );
}
