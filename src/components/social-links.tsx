import type { ReactNode } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLinkedinIn } from "@fortawesome/free-brands-svg-icons/faLinkedinIn";
import { faGithub } from "@fortawesome/free-brands-svg-icons/faGithub";
import { faBluesky } from "@fortawesome/free-brands-svg-icons/faBluesky";
import { Icon, type Hue } from "@notjustanna/design-system";
import { decoratorProps } from "@/components/about-page/lib/decorator";

type Link = {
  label: string;
  href: string;
  icon: ReactNode;
  hue: Hue;
  extra?: Record<string, unknown>;
};

/** Each network gets its own autumn hue instead of its brand blue. */
const links: Link[] = [
  { label: "LinkedIn", href: "https://linkedin.com/in/notjustanna/", icon: <FontAwesomeIcon icon={faLinkedinIn} />, hue: "amber" },
  { label: "GitHub", href: "https://github.com/notjustanna", icon: <FontAwesomeIcon icon={faGithub} />, hue: "ember" },
  { label: "E-mail", href: "mailto:no@thankyou.net", icon: <Icon name="mail" />, hue: "chili", extra: decoratorProps },
  { label: "Bluesky", href: "https://bsky.app/profile/notjustanna.net", icon: <FontAwesomeIcon icon={faBluesky} />, hue: "heather" },
];

/**
 * `chip`: compact solid buttons, for inline use.
 * `tile`: Metro start-screen tiles, icon on top and label bottom-left.
 */
export function SocialLinks({ variant = "chip" }: { variant?: "chip" | "tile" }) {
  return <>
    {links.map(({ label, href, icon, hue, extra }) => variant === "tile" ? (
      <a
        key={label}
        {...extra}
        data-hue={hue}
        aria-label={label}
        href={href}
        className="tile-solid press flex aspect-square flex-col justify-between p-3 no-underline transition-[filter] hover:brightness-110 [&_svg]:size-6 sm:[&_svg]:size-7"
      >
        {icon}
        <span className="text-caption font-semibold sm:text-small">{label}</span>
      </a>
    ) : (
      <a
        key={label}
        {...extra}
        data-hue={hue}
        aria-label={label}
        href={href}
        className="tile-solid press inline-flex h-10 items-center gap-2 px-4 text-small font-semibold no-underline transition-[filter] hover:brightness-110 [&_svg]:size-4"
      >
        {icon}<span className="max-sm:hidden">{label}</span>
      </a>
    ))}
  </>;
}
