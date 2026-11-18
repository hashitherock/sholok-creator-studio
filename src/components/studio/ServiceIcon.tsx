import { cva, type VariantProps } from "class-variance-authority";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const tile = cva("grid shrink-0 place-items-center rounded-xl ring-1 ring-inset", {
  variants: {
    tone: {
      primary: "bg-primary-soft text-primary ring-primary/10",
      ember: "bg-ember-soft text-ember ring-ember/10",
    },
    size: {
      sm: "size-8 [&_svg]:size-4",
      md: "size-10 [&_svg]:size-5",
      lg: "size-14 rounded-2xl [&_svg]:size-7",
    },
  },
  defaultVariants: { tone: "primary", size: "md" },
});

interface ServiceIconProps extends VariantProps<typeof tile> {
  icon: LucideIcon;
  className?: string;
}

export function ServiceIcon({ icon: Icon, tone, size, className }: ServiceIconProps) {
  return (
    <span className={cn(tile({ tone, size }), className)}>
      <Icon strokeWidth={1.75} />
    </span>
  );
}
