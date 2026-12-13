export type UrgencyTier = "CRITICAL" | "SOON" | "SAFE" | "EXPIRED" | "INVALID";

export interface UrgencyInfo {
  tier: UrgencyTier;
  daysRemaining: number;
  label: string;
  badgeClass: string;
}

/**
 * Parses a YYYY-MM-DD string into a local-midnight Date without UTC offset drift.
 * Returns null if the string is missing or not a valid calendar date.
 */
function parseLocalDate(expiryDateStr: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(expiryDateStr.trim());
  if (!match) {
    const fallback = new Date(expiryDateStr);
    if (Number.isNaN(fallback.getTime())) return null;
    fallback.setHours(0, 0, 0, 0);
    return fallback;
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const parsed = new Date(year, month - 1, day);

  if (
    parsed.getFullYear() !== year ||
    parsed.getMonth() !== month - 1 ||
    parsed.getDate() !== day
  ) {
    return null;
  }

  return parsed;
}

export function getUrgencyInfo(expiryDateStr: string): UrgencyInfo {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const expiry = parseLocalDate(expiryDateStr);
  if (!expiry) {
    return {
      tier: "INVALID",
      daysRemaining: Number.POSITIVE_INFINITY,
      label: "Invalid date",
      badgeClass: "bg-gray-100 text-gray-700 border-gray-200",
    };
  }

  const diffTime = expiry.getTime() - today.getTime();
  // Round to nearest whole day so 23h/25h DST transitions never skew by 1 day.
  const daysRemaining = Math.round(diffTime / (1000 * 60 * 60 * 24));

  if (daysRemaining < 0) {
    return {
      tier: "EXPIRED",
      daysRemaining,
      label: `Expired ${Math.abs(daysRemaining)}d ago`,
      badgeClass: "bg-red-100 text-red-800 border-red-200",
    };
  }

  if (daysRemaining <= 7) {
    return {
      tier: "CRITICAL",
      daysRemaining,
      label: `${daysRemaining}d left (Action Required)`,
      badgeClass: "bg-rose-100 text-rose-800 border-rose-200 animate-pulse",
    };
  }

  if (daysRemaining <= 30) {
    return {
      tier: "SOON",
      daysRemaining,
      label: `${daysRemaining}d left (Renewal Due)`,
      badgeClass: "bg-amber-100 text-amber-800 border-amber-200",
    };
  }

  return {
    tier: "SAFE",
    daysRemaining,
    label: `${daysRemaining}d left (Safe)`,
    badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-200",
  };
}
