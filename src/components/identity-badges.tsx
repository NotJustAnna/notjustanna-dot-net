import { Tag, type Hue } from "@notjustanna/design-system";

const identity: { label: string; hue: Hue }[] = [
  { label: "She / her", hue: "chili" },
  { label: "Transgender", hue: "ember" },
  { label: "Autistic", hue: "amber" },
];

export function IdentityBadges({ className = "" }: { className?: string }) {
  return (
    <ul className={`m-0 flex list-none flex-wrap gap-1.5 p-0 ${className}`}>
      {identity.map(({ label, hue }) => (
        <li key={label}>
          <Tag hue={hue} className="text-small!">{label}</Tag>
        </li>
      ))}
    </ul>
  );
}
