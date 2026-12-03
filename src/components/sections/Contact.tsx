import { FaArrowUpRightFromSquare, FaEnvelope, FaGithub, FaLinkedin, FaTelegram } from "react-icons/fa6";
import { contact, siteConfig, socialLinks } from "@/data/site";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

const icons: Record<string, React.ReactNode> = {
  Email: <FaEnvelope />,
  GitHub: <FaGithub />,
  LinkedIn: <FaLinkedin />,
  Telegram: <FaTelegram />,
};

/** One soft brand tone per channel, used for the icon tile and hover state. */
const tones: Record<string, string> = {
  Email: "#ea4335",
  GitHub: "#6e56cf",
  LinkedIn: "#0a66c2",
  Telegram: "#26a5e4",
};

/** "https://t.me/rottany" -> "@rottany", "https://github.com/x" -> "github.com/x" */
function handleOf(label: string, href: string) {
  try {
    const url = new URL(href);
    const last = url.pathname.split("/").filter(Boolean).pop();
    if (label === "Telegram" && last) return `@${last}`;
    return `${url.hostname.replace(/^www\./, "")}${url.pathname.replace(/\/$/, "")}`;
  } catch {
    return href;
  }
}

export function Contact() {
  const channels = [
    ...(siteConfig.email
      ? [{ label: "Email", detail: siteConfig.email, href: `mailto:${siteConfig.email}` }]
      : []),
    ...socialLinks.map((link) => ({
      label: link.label,
      detail: handleOf(link.label, link.href),
      href: link.href,
    })),
  ];

  return (
    <Section id="contact" title="Contact">
      <Reveal>
        <h3 className="max-w-xl text-2xl font-bold tracking-tight sm:text-3xl">
          {contact.heading.split("*").map((part, i) =>
            i % 2 ? (
              <span key={i} className="text-accent">
                {part}
              </span>
            ) : (
              part
            ),
          )}
        </h3>
        <p className="mt-3 max-w-xl text-muted">{contact.text}</p>
      </Reveal>

      <ul className="mt-8 grid gap-3 sm:grid-cols-2">
        {channels.map((channel, index) => (
          <li key={channel.label}>
            <Reveal delay={index * 80} className="h-full">
              <a
                href={channel.href}
                style={{ "--tone": tones[channel.label] ?? "var(--accent)" } as React.CSSProperties}
                target={channel.href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="group flex h-full items-center gap-4 rounded-xl border border-border p-4 transition duration-300 hover:-translate-y-0.5 hover:border-[color-mix(in_srgb,var(--tone)_45%,transparent)] hover:bg-[color-mix(in_srgb,var(--tone)_5%,transparent)] hover:shadow-[0_8px_20px_-14px_var(--tone)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[color-mix(in_srgb,var(--tone)_12%,transparent)] text-lg text-[var(--tone)] ring-1 ring-inset ring-[color-mix(in_srgb,var(--tone)_20%,transparent)] transition duration-300 group-hover:bg-[var(--tone)] group-hover:text-white">
                  {icons[channel.label]}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">{channel.label}</span>
                  <span className="block truncate text-sm text-muted">{channel.detail}</span>
                </span>
                <FaArrowUpRightFromSquare
                  size={13}
                  className="shrink-0 text-muted transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--tone)]"
                />
              </a>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
