import { CircleDashed } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "../../lib/utils";

const logoVariants = cva(
  "shrink-0 flex items-center justify-center backdrop-blur-xl transition-colors [&_svg]:text-current",
  {
    variants: {
      variant: {
        light: "bg-white/10 text-white",
        dark: "bg-primary/10 text-primary",
        default: "bg-muted text-foreground",
        gradient:
          "bg-gradient-to-br from-violet-500 via-fuchsia-500 to-orange-400 text-white shadow-sm shadow-fuchsia-500/20",
        violet: "bg-violet-500/15 text-violet-600 dark:text-violet-400",
        indigo: "bg-indigo-500/15 text-indigo-600 dark:text-indigo-400",
        sky: "bg-sky-500/15 text-sky-600 dark:text-sky-400",
        emerald: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
        amber: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
        orange: "bg-orange-500/15 text-orange-600 dark:text-orange-400",
        rose: "bg-rose-500/15 text-rose-600 dark:text-rose-400",
        fuchsia: "bg-fuchsia-500/15 text-fuchsia-600 dark:text-fuchsia-400",
        cyan: "bg-cyan-500/15 text-cyan-600 dark:text-cyan-400",
        mono: "bg-transparent text-foreground",
        ghost: "bg-transparent text-muted-foreground",
        outline: "border border-border bg-transparent text-foreground",
      },
      size: {
        xs: "size-7 rounded-sm",
        sm: "size-8 rounded-md",
        default: "size-10 rounded-md",
        lg: "size-12 rounded-lg",
        xl: "size-14 rounded-xl",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

const logoIconVariants = cva("shrink-0", {
  variants: {
    size: {
      xs: "size-3.5",
      sm: "size-4",
      default: "size-5",
      lg: "size-6",
      xl: "size-7",
    },
  },
  defaultVariants: {
    size: "default",
  },
});

type LogoProps = VariantProps<typeof logoVariants> & {
  className?: string;
};

const Logo = ({
  variant = "default",
  size = "default",
  className,
}: LogoProps) => {
  return (
    <div
      className={cn(logoVariants({ variant, size }), className)}
      aria-label="VeLo"
      role="img"
    >
      <CircleDashed className={logoIconVariants({ size })} />
    </div>
  );
};

export { Logo, logoVariants, logoIconVariants };
export default Logo;
