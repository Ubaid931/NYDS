export const JOURNAL_CATEGORIES = [
  "Essays & Ideas",
  "Perspectives",
  "Literature & Creative Writing",
  "Kashmir: Society & Culture",
  "Research & Inquiry",
  "Voices of Youth",
] as const;

export type JournalCategory = (typeof JOURNAL_CATEGORIES)[number];

export const TEAM_DEPARTMENTS = [
  "Founders & Core Team",
  "Editorial",
  "Creative",
  "Outreach",
] as const;

export const ARTICLE_STATUSES = [
  "DRAFT",
  "SCHEDULED",
  "PUBLISHED",
  "UNPUBLISHED",
] as const;

export const SUBMISSION_STATUSES = [
  "PENDING",
  "UNDER_REVIEW",
  "REVISION_REQUESTED",
  "APPROVED",
  "DECLINED",
] as const;

export const APPLICATION_STATUSES = [
  "NEW",
  "REVIEWED",
  "ACCEPTED",
  "ARCHIVED",
] as const;

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 90);
}

export function estimateReadingTime(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 220));
}

export function formatEditorialDate(date: Date | string | null | undefined): string {
  if (!date) return "Unpublished";
  const d = typeof date === "string" ? new Date(date) : date;
  if (Number.isNaN(d.getTime())) return "Unpublished";
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(d);
}

export function generateReferenceCode(prefix: string): string {
  const year = new Date().getFullYear();
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-${year}-${rand}`;
}
