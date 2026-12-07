import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva("inline-flex items-center rounded-full px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors", {
  variants: {
    variant: {
      default: "bg-primary text-primary-foreground",
      glass: "glass text-foreground",
      outline: "border border-foreground/15",
    },
  },
  defaultVariants: { variant: "glass" },
});

function Badge({ className, variant, ...props }: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return <span data-slot="badge" className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
