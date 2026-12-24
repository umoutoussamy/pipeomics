/** "2026-12-23" as "23 December 2026", whatever the time zone of the machine. */
export function testDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}
