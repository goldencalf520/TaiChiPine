import Link from "next/link";
import { navItems } from "@/content/site";

export function Header() {
  return (
    <header className="sticky top-px z-40 bg-paper/90 backdrop-blur-sm border-b border-mist/60">
      <div className="mx-auto max-w-5xl px-6 py-4 flex items-center justify-between">
        <Link href="/" className="group">
          <span className="font-serif text-lg text-ink tracking-wide group-hover:text-bamboo transition-colors duration-500">
            太极瑜伽松身功
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-stone hover:text-ink transition-colors duration-500"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/free-7days"
            className="text-sm px-4 py-2 bg-cinnabar text-paper rounded-sm hover:bg-cinnabar-hover transition-colors duration-500"
          >
            免费七日课
          </Link>
        </nav>

        <Link
          href="/free-7days"
          className="md:hidden text-sm px-3 py-1.5 bg-cinnabar text-paper rounded-sm"
        >
          免费七日课
        </Link>
      </div>
    </header>
  );
}
