import { Avatar, Pivot, type Hue } from "@notjustanna/design-system";
import avanadeIcon from "@/assets/brands/avanade.png?url";
import tokenlabIcon from "@/assets/brands/tokenlab.png?url";
import kaffaIcon from "@/assets/brands/kaffa.png?url";
import type { ReactNode } from "react";

const freelanceImages = import.meta.glob("@/assets/freelance/*.jpg", { eager: true, import: 'default', query: '?url' });

function sinceDate(startYear: number, startMonth: number, startDay: number): string {
  const now = new Date();
  const start = new Date(startYear, startMonth - 1, startDay);
  let years = now.getFullYear() - start.getFullYear();
  let months = now.getMonth() - start.getMonth();
  if (now.getDate() < start.getDate()) months--;
  if (months < 0) { years--; months += 12; }
  const parts = [];
  if (years > 0) parts.push(`${years} year${years > 1 ? 's' : ''}`);
  if (months > 0) parts.push(`${months} month${months > 1 ? 's' : ''}`);
  return parts.join(' ') || 'less than a month';
}

type WorkExperienceCardProps = {
  icon: string
  iconAlt: string
  hue: Hue
  name: string
  role: string
  dateRange: string
  children: ReactNode
}

/** A tinted panel in the company's hue, seam on the left. */
function Panel({ hue, children }: { hue: Hue; children: ReactNode }) {
  return <div data-hue={hue} className="tile-tint seam-left flex flex-col gap-4 p-6 sm:p-8">{children}</div>;
}

function WorkExperienceCard({ icon, iconAlt, hue, name, role, dateRange, children }: WorkExperienceCardProps) {
  return <Panel hue={hue}>
    <div className="flex items-center gap-4">
      {/* Logos sit on char so transparent ones (Kaffa) never vanish into their own hue. */}
      <Avatar name={name} src={icon} hue={hue} size={48} aria-label={iconAlt} style={{ background: "var(--ds-char)" }} />
      <div>
        <h3 className="m-0 text-title font-semibold">{name}</h3>
        <p className="m-0 text-small text-muted">{role} · {dateRange}</p>
      </div>
    </div>
    <div className="max-w-3xl space-y-2 leading-relaxed">
      {children}
    </div>
  </Panel>;
}

function KaffaTab() {
  return <WorkExperienceCard
    icon={kaffaIcon} iconAlt="Kaffa icon"
    hue="amber"
    name="Kaffa" role="Senior Engineer, Strategic Projects"
    dateRange={`May 2025 - present (${sinceDate(2025, 5, 12)})`}
  >
    <p>At Kaffa, I began by implementing and customizing their operational asset management platform
      for an energy distribution client, then transitioned to the company&apos;s product innovation team.</p>
    <p>There I took on some of the more technically interesting challenges: building a Lua scripting layer
      to make the platform fully loadable from a single executable, and authoring a Static
      Reflections library for Kotlin — twice, once with ByteBuddy and once with KSP.</p>
    <p>Since then: a GIS platform in TypeScript with Vite + React, and a Bun-powered task graph
      executor for spinning up and configuring temporary development environments.</p>
    <p>I&apos;m now on the Strategic Projects squad, as the sole engineer on a greenfield platform for
      the utilities sector. It isn&apos;t public yet, so that&apos;s as much as I can say — except that
      it&apos;s the largest thing I&apos;ve built.</p>
  </WorkExperienceCard>;
}

function AvanadeTab() {
  return <WorkExperienceCard
    icon={avanadeIcon} iconAlt="Avanade icon"
    hue="ember"
    name="Avanade" role="Full-stack Developer"
    dateRange="May 2024 - Mar 2025 (11 months)"
  >
    <p>Consulting: several agile teams, clients I am NDA&apos;d from telling you about, and the most
      paranoid security posture I have ever worked under. Those two facts are related.</p>
    <p>Java/Spring on the back, TypeScript/NextJS on the front. I mean the paranoia as a compliment,
      by the way — it taught me a lot about what &quot;enterprise&quot; actually costs to build.</p>
    <p>It ended in the Q1 2025 layoffs, along with a lot of other people&apos;s jobs.</p>
  </WorkExperienceCard>;
}

function FreelanceTab() {
  return <Panel hue="verdigris">
    <div>
      <h3 className="m-0 text-title font-semibold">Freelance full-stack developer</h3>
      <p className="m-0 text-small text-muted">Freelance · Jul 2023 - Mar 2024 (8 months)</p>
    </div>
    <div className="space-y-3">
      <div className="space-y-2">
        <p>Developed landing pages and showcase websites for small businesses, with focus on affordable hosting
          and easy upkeep.</p>
        <p>Deployed websites now receive 3.9k unique visitors monthly, with zero hosting costs.</p>
      </div>
      <div>
        <span
          className="mb-2 block text-small text-muted">Showcase of completed projects</span>
        <div className="max-sm:mx-auto max-sm:max-w-sm max-sm:space-y-gap sm:grid sm:grid-cols-2 sm:gap-gap">
          {Object.entries(freelanceImages).map(([key, value]) => <img key={key} src={value as string}
            alt={key}
            className="w-full" />)}
        </div>
      </div>
    </div>
  </Panel>;
}

function TokenlabTab() {
  return <WorkExperienceCard
    icon={tokenlabIcon} iconAlt="Tokenlab icon"
    hue="heather"
    name="Tokenlab" role="Full-stack Developer"
    dateRange="Nov 2020 - Jul 2023 (2 years 9 months)"
  >
    <p>My first job, and the one where I learned the most per hour. An AWS serverless shop — Lambda and
      DynamoDB, because our clients liked absurd economics — which is where I picked up the habit of
      treating cost as a design constraint.</p>
    <p>I arrived as a junior with more technical knowledge than sense, and left as a mid who had
      figured out that most of the hard problems were communication problems wearing a stack trace.</p>
    <p>Three years of it. I&apos;d recommend the experience to anyone starting out.</p>
  </WorkExperienceCard>;
}

export function WorkExperience() {
  return <section className="space-y-4">
    <h2 className="m-0 flex items-baseline gap-3 text-h2 font-semibold">Work experience <span className="text-body font-semibold tracking-normal text-muted">5+ years</span></h2>
    <Pivot
      aria-label="Work experience"
      items={[
        { label: "Kaffa", content: <KaffaTab /> },
        { label: "Avanade", content: <AvanadeTab /> },
        { label: "Freelance", content: <FreelanceTab /> },
        { label: "Tokenlab", content: <TokenlabTab /> },
      ]}
    />
  </section>;
}
