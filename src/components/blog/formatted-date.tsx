/**
 * Post dates are date-only in frontmatter, so they parse as UTC midnight. Format them in UTC too:
 * otherwise the build (UTC) and a visitor's browser disagree west of UTC — "Aug 14" turns into
 * "Aug 13" when an island hydrates, and React reports a hydration mismatch.
 */
export function FormattedDate({ date }: { date: Date }) {
  return (
    <time dateTime={date.toISOString()}>
      {date.toLocaleDateString('en-us', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        timeZone: 'UTC',
      })}
    </time>
  );
}
