import { cn } from "@/lib/cn";

interface ButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: "primary" | "outline";
}

export function Button({ variant = "primary", className, ...props }: ButtonProps) {
  return (
    <a
      className={cn(
        "inline-flex items-center rounded-2xl px-5 py-2.5 text-sm font-medium transition",
        variant === "primary" && "bg-accent text-white hover:opacity-90",
        variant === "outline" && "border border-border hover:bg-border/40",
        className,
      )}
      {...props}
    />
  );
}
