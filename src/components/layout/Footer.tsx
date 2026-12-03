import { siteConfig, socialLinks } from "@/data/site";

export function Footer() {
  return (
    <footer className="pb-24 lg:pb-0 mt-16 border-t border-border sm:mt-24">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-3 px-6 py-6 text-sm text-muted sm:flex-row sm:justify-between">
        <p>
          © {new Date().getFullYear()} {siteConfig.name}
        </p>
        <ul className="flex gap-4">
          {socialLinks.map((s) => (
            <li key={s.href}>
              <a href={s.href} target="_blank" rel="noreferrer" className="hover:text-foreground">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
