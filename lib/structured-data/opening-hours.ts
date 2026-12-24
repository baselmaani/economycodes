const DAYS = [
  ["Mo", "Monday"],
  ["Tu", "Tuesday"],
  ["We", "Wednesday"],
  ["Th", "Thursday"],
  ["Fr", "Friday"],
  ["Sa", "Saturday"],
  ["Su", "Sunday"],
] as const;

const PART =
  /^([A-Z][a-z])(?:-([A-Z][a-z]))? ([01]\d|2[0-3]):([0-5]\d)-([01]\d|2[0-3]):([0-5]\d)$/;

/**
 * "Mo-Fr 09:00-17:00; Sa 10:00-14:00" as OpeningHoursSpecification nodes.
 * Returns undefined when any part can't be read: partial hours would tell
 * people the office is closed when it isn't.
 */
export function parseOpeningHours(value: string | undefined) {
  if (!value?.trim()) return undefined;
  const specs = [];
  for (const part of value.split(";").map((p) => p.trim())) {
    if (!part) continue;
    const match = part.match(PART);
    if (!match) return undefined;
    const [, from, to = from, openH, openM, closeH, closeM] = match;
    const start = DAYS.findIndex(([short]) => short === from);
    const end = DAYS.findIndex(([short]) => short === to);
    if (start < 0 || end < start) return undefined;
    specs.push({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: DAYS.slice(start, end + 1).map(([, name]) => name),
      opens: `${openH}:${openM}`,
      closes: `${closeH}:${closeM}`,
    });
  }
  return specs.length > 0 ? specs : undefined;
}
