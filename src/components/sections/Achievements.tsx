import Image from "next/image";
import { FaFacebook, FaInstagram, FaLinkedin, FaTelegram, FaXTwitter } from "react-icons/fa6";
import { achievements } from "@/data/site";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

const platformIcons: Record<string, React.ReactNode> = {
  linkedin: <FaLinkedin />,
  facebook: <FaFacebook />,
  instagram: <FaInstagram />,
  telegram: <FaTelegram />,
  x: <FaXTwitter />,
  twitter: <FaXTwitter />,
};

/** Link only when a real URL exists; otherwise a plain card. */
function Wrapper({
  href,
  className,
  children,
}: {
  href?: string;
  className: string;
  children: React.ReactNode;
}) {
  if (!href) return <div className={className}>{children}</div>;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}

export function Achievements() {
  if (achievements.length === 0) return null;

  return (
    <Section id="achievements" title="Achievements">
      <p className="mb-6 max-w-xl text-muted">
        Milestones I&apos;ve shared on social media.
      </p>
      <ul className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {achievements.map((item, index) => (
          <li key={item.title}>
            <Reveal delay={index * 80} className="h-full">
              <Wrapper
                href={item.href}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-border p-2 transition duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_8px_20px_-12px_color-mix(in_srgb,var(--accent)_30%,transparent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                {item.image && (
                  <div className="relative aspect-[16/10] overflow-hidden rounded-lg">
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 280px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                    {item.platform && (
                      <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-background/85 px-2.5 py-1 text-xs font-medium backdrop-blur">
                        <span className="text-accent">
                          {platformIcons[item.platform.toLowerCase()] ?? null}
                        </span>
                        {item.platform}
                      </span>
                    )}
                  </div>
                )}
                <div className="flex flex-1 flex-col p-3 pt-4">
                  <h3 className="font-semibold leading-snug">{item.title}</h3>
                  <p className="mt-2 flex-1 text-sm text-muted">{item.caption}</p>
                  <p className="mt-4 flex items-center justify-between text-xs text-muted">
                    <time>{item.date}</time>
                    {item.href && (
                      <span className="font-medium text-accent transition group-hover:translate-x-0.5">
                        View post →
                      </span>
                    )}
                  </p>
                </div>
              </Wrapper>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
