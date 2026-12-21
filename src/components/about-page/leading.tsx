import {SocialLinks} from "@/components/social-links";
import {ABOUT_HUE} from "@/lib/hues";

export function Leading() {
  return <section data-hue={ABOUT_HUE} className="tile-tint seam-left flex flex-col gap-6 p-6 sm:p-10 max-[57.75rem]:-mx-4">
    <h1 className="m-0 max-w-3xl text-balance text-[clamp(2rem,5vw,3.25rem)] font-light leading-[1.08] tracking-[-0.035em]">
      I build the thing your developers needed yesterday.
    </h1>
    <div className="max-w-2xl space-y-4 text-[1.0625rem] leading-relaxed">
      <p>
        Backend mostly, frontend when it needs me, and — because someone always has to — the CI/CD and
        cloud architecture underneath. Scripting layers, compilers, static-reflection libraries, GIS
        platforms: the work I get handed tends to be the work nobody has a template for.
      </p>
      <p>
        When something needs understanding a layer deeper than the epic asked for, I go and read it —
        the framework&apos;s source, the build pipeline, a JVM bug report. That habit has fixed more
        production issues than any amount of guessing.
      </p>
      <p>
        Five years of it, across consulting, product teams, and my own freelance clients.
      </p>
      <p className="font-semibold text-hue-ink">
        If that sounds like someone you&apos;d want on your team — good. That was the idea.
      </p>
    </div>
    <div className="flex flex-wrap gap-2 pt-2">
      <SocialLinks />
    </div>
  </section>;
}
