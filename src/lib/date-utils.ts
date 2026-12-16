export interface CalendarDateParts {
  year: number;
  month: number; // 1-12
  day: number; // 1-31
}

/**
 * Returns today's local calendar date in YYYY-MM-DD format without UTC shift.
 */
export function getTodayIsoDate(): string {
  const now = new Date();
  return toIsoDate(now.getFullYear(), now.getMonth(), now.getDate());
}

/**
 * Formats year, 0-based month index, and day into YYYY-MM-DD.
 */
export function toIsoDate(
  year: number,
  monthIndex0: number,
  day: number,
): string {
  const mm = String(monthIndex0 + 1).padStart(2, "0");
  const dd = String(day).padStart(2, "0");
  return `${year}-${mm}-${dd}`;
}

/**
 * Parses a YYYY-MM-DD string and verifies it represents a real calendar date.
 */
export function parseIsoDate(value: string): CalendarDateParts | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (!match) return null;

  const year = Number.parseInt(match[1], 10);
  const month = Number.parseInt(match[2], 10);
  const day = Number.parseInt(match[3], 10);

  if (month < 1 || month > 12 || day < 1 || day > 31) return null;

  const probe = new Date(year, month - 1, day);
  if (
    probe.getFullYear() !== year ||
    probe.getMonth() !== month - 1 ||
    probe.getDate() !== day
  ) {
    return null;
  }

  return { year, month, day };
}

/**
 * Parses either YYYY-MM-DD or DD/MM/YYYY into normalized YYYY-MM-DD, or null if invalid.
 */
export function normalizeToIsoDate(value: string): string | null {
  const trimmed = value.trim();
  if (parseIsoDate(trimmed)) return trimmed;

  const ddmmyyyy = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(trimmed);
  if (!ddmmyyyy) return null;

  const candidate = `${ddmmyyyy[3]}-${ddmmyyyy[2]}-${ddmmyyyy[1]}`;
  return parseIsoDate(candidate) ? candidate : null;
}

/**
 * Adds whole local calendar days to a YYYY-MM-DD string.
 */
export function addDaysIso(isoDate: string, days: number): string {
  const parsed = parseIsoDate(isoDate);
  if (!parsed) return "";
  const next = new Date(parsed.year, parsed.month - 1, parsed.day + days);
  return toIsoDate(next.getFullYear(), next.getMonth(), next.getDate());
}

/**
 * Formats YYYY-MM-DD (or normalized input) as Indian DD/MM/YYYY display format.
 */
export function formatIsoToIndian(value: string): string {
  if (!value) return "";
  const iso = normalizeToIsoDate(value);
  if (!iso) return value;
  const [yyyy, mm, dd] = iso.split("-");
  return `${dd}/${mm}/${yyyy}`;
}

/**
 * Compares two YYYY-MM-DD dates chronologically (-1, 0, or 1).
 */
export function compareIsoDates(a: string, b: string): number {
  if (a < b) return -1;
  if (a > b) return 1;
  return 0;
}
