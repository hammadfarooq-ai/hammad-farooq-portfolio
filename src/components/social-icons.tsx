import { socials } from "@/content/site";
import { socialIcon } from "./brand-icons";

export function SocialIcons({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex items-center gap-2 ${className}`} aria-label="Professional profiles">
      {socials.map((s) => {
        const Icon = socialIcon[s.key];
        return (
          <li key={s.key}>
            <a
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${s.label} (opens in a new tab)`}
              title={s.label}
              className="grid size-10 place-items-center rounded-full border border-line-strong text-fg-2 transition-colors hover:border-accent hover:text-accent"
            >
              <Icon className="size-4" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
