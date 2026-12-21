import { SocialLinks } from "@/components/social-links";
import { IdentityBadges } from "@/components/identity-badges";

export function Footer({ flush = false }: { flush?: boolean }) {
  return (
    <footer data-mode="dark" className={`mt-10 md:mt-12 bg-surface text-text ${flush ? "max-[57.75rem]:mt-0" : ""}`}>
      <div className="mx-auto grid max-w-[68rem] gap-8 px-4 py-12 sm:px-page md:grid-cols-[1fr_auto] md:items-end md:py-16">
        <div className="flex flex-col gap-2">
          <p className="m-0 text-[clamp(2.5rem,6vw,4rem)] font-light leading-none tracking-[-0.03em]">Anna Silva</p>
          <p className="m-0 text-title text-muted">
            Usually <span className="font-semibold text-amber-ink">@notjustanna</span> on the internet.
          </p>
          <IdentityBadges className="mt-3" />
        </div>
        <div className="grid grid-cols-4 gap-gap md:w-[26rem]">
          <SocialLinks variant="tile" />
        </div>
      </div>
    </footer>
  );
}
