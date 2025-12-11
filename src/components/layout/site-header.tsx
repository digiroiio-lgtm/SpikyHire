import Link from "next/link";
import { marketingNav } from "@/config/site";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 backdrop-blur">
      <div className="container flex items-center justify-between py-4">
        <Link href="/" className="font-semibold text-lg">
          SpikyTalent
        </Link>
        <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
          {marketingNav.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-foreground">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Button asChild variant="outline" size="sm">
            <Link href="/auth/sign-in">Log in</Link>
          </Button>
          <Button asChild size="sm" glow>
            <Link href="/screenings/new">Generate task</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
