import { cn } from "@/lib/cn";

interface SectionProps {
  id: string;
  title: string;
  className?: string;
  children: React.ReactNode;
}

export function Section({ id, title, className, children }: SectionProps) {
  return (
    <section id={id} className={cn("scroll-mt-20 py-12 sm:py-16", className)}>
      <h2 className="mb-6 text-2xl font-bold">{title}</h2>
      {children}
    </section>
  );
}
