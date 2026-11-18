import { cn } from "@/lib/utils";

const tones = [
  "bg-primary-soft text-primary",
  "bg-ember-soft text-ember",
  "bg-info-soft text-info",
  "bg-success-soft text-success",
];

export function initials(name: string) {
  return name
    .replace(/^Dr\.\s*/, "")
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase();
}

export function UserAvatar({
  name,
  size = "md",
  online,
  className,
}: {
  name: string;
  size?: "sm" | "md" | "lg";
  online?: boolean;
  className?: string;
}) {
  const tone = tones[name.length % tones.length];
  return (
    <span className={cn("relative inline-flex shrink-0", className)}>
      <span
        className={cn(
          "grid place-items-center rounded-full font-semibold ring-2 ring-card",
          tone,
          size === "sm" && "size-7 text-[0.65rem]",
          size === "md" && "size-9 text-xs",
          size === "lg" && "size-14 text-base",
        )}
      >
        {initials(name)}
      </span>
      {online !== undefined && (
        <span
          className={cn(
            "absolute bottom-0 right-0 size-2.5 rounded-full ring-2 ring-card",
            online ? "bg-success" : "bg-border-strong",
          )}
        />
      )}
    </span>
  );
}
