import { cn } from "@/lib/utils";

interface SafetyNoticeProps {
  items: string[];
  title?: string;
  className?: string;
}

export function SafetyNotice({
  items,
  title = "安全须知与禁忌",
  className,
}: SafetyNoticeProps) {
  return (
    <div
      className={cn(
        "border border-cinnabar/30 bg-cinnabar/5 rounded-sm p-6",
        className
      )}
    >
      <div className="flex items-start gap-3 mb-4">
        <span className="text-cinnabar text-lg leading-none mt-0.5" aria-hidden="true">
          ⚠
        </span>
        <h3 className="font-serif text-lg text-ink">{title}</h3>
      </div>
      <ul className="space-y-2 text-sm text-stone">
        {items.map((item) => (
          <li key={item} className="flex gap-2">
            <span className="text-cinnabar shrink-0">·</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
