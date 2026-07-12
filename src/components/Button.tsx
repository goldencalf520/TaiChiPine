import Link from "next/link";
import { cn } from "@/lib/utils";

interface ButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
}

export function Button({
  href,
  children,
  variant = "primary",
  className,
}: ButtonProps) {
  const variants = {
    primary:
      "bg-cinnabar text-paper hover:bg-cinnabar-hover",
    secondary:
      "border border-bamboo text-bamboo hover:bg-bamboo hover:text-paper",
    ghost: "text-bamboo hover:text-ink underline-offset-4 hover:underline",
  };

  return (
    <Link
      href={href}
      className={cn(
        "inline-block px-6 py-3 text-sm tracking-wide transition-colors duration-500 rounded-sm",
        variants[variant],
        className
      )}
    >
      {children}
    </Link>
  );
}
