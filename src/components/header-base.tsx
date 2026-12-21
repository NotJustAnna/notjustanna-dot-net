import { useState, useEffect, useRef } from "react";
import { Icon, type Hue } from "@notjustanna/design-system";
import personalAvatar from "@/assets/profile/personal/avatar-mini.jpg?url";
import { ABOUT_HUE, CATEGORY_HUE, DEFAULT_HUE } from "@/lib/hues";

const pivots: { href: string; label: string; hue: Hue }[] = [
  { href: "/", label: "Posts", hue: DEFAULT_HUE },
  { href: "/development", label: "Development", hue: CATEGORY_HUE.dev },
  { href: "/tech", label: "Tech", hue: CATEGORY_HUE.tech },
  { href: "/ramblings", label: "Ramblings", hue: CATEGORY_HUE.ramblings },
  { href: "/about", label: "About", hue: ABOUT_HUE },
];

/** Which pivot a path belongs to. Paginated home (`/2`, `/3`…) and /featured still count as "posts". */
function isActive(href: string, pathname: string) {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (href === "/") return path === "/" || /^\/\d+$/.test(path) || path.startsWith("/featured");
  return path === href || path.startsWith(`${href}/`);
}

/**
 * v0 had a maroon band; v1 drops it, like the design system's own docs: the header sits
 * on the page, in the page's mode. The active pivot gets its section's seam.
 */
export function HeaderBase({ pathname, section }: { pathname: string; section?: string }) {
  const [isDark, setIsDark] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const current = section ?? pathname;

  useEffect(() => {
    setIsDark(document.documentElement.dataset.mode === "dark");
    // Like a Metro pivot: if the active section is off-screen, bring it to the front.
    // Measure after the webfont lands, or the fallback font's widths throw it off.
    document.fonts.ready.then(() => {
      const nav = navRef.current;
      const active = nav?.querySelector<HTMLElement>('[aria-current="page"]');
      if (!nav || !active) return;
      const navBox = nav.getBoundingClientRect();
      const activeBox = active.getBoundingClientRect();
      if (activeBox.right > navBox.right) {
        nav.scrollLeft += activeBox.left - navBox.left - parseFloat(getComputedStyle(nav).paddingLeft);
      }
    });
  }, []);

  function toggleTheme() {
    const next = !isDark;
    document.documentElement.dataset.mode = next ? "dark" : "light";
    localStorage.setItem("theme", next ? "dark" : "light");
    setIsDark(next);
  }

  return (
    <header className="text-text">
      <div className="mx-auto flex max-w-[68rem] flex-wrap items-center gap-x-8 px-4 sm:px-page">
        <a href="/" className="flex shrink-0 items-center gap-3 py-4 text-text no-underline">
          <img src={personalAvatar} alt="" className="size-9 object-cover" />
          <span className="text-title font-semibold">Anna Silva</span>
        </a>
        <nav
          ref={navRef}
          aria-label="Sections"
          className="order-last -mx-4 w-[calc(100%+2rem)] overflow-x-auto px-4 scrollbar-none sm:-mx-page sm:w-[calc(100%+6rem)] sm:px-page lg:order-none lg:mx-0 lg:ms-auto lg:w-auto lg:overflow-visible lg:px-0"
        >
          <ul className="m-0 flex w-max list-none gap-x-6 whitespace-nowrap p-0">
            {pivots.map(({ href, label, hue }) => {
              const active = isActive(href, current);
              return (
                <li key={href} data-hue={hue}>
                  <a
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={`block pb-3 pt-1 text-[1.0625rem] no-underline transition-colors lg:py-6 ${
                      active
                        ? "font-semibold text-text [box-shadow:inset_0_calc(var(--ds-seam)*-1)_0_var(--ds-hue)]"
                        : "text-muted hover:text-text"
                    }`}
                  >
                    {label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          className="-me-2 ms-auto inline-grid size-10 cursor-pointer place-items-center text-muted transition-colors hover:bg-surface-2 hover:text-text lg:ms-0"
        >
          <Icon name={isDark ? "sun" : "moon"} size={20} />
        </button>
      </div>
    </header>
  );
}
