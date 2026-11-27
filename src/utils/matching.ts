import { JobOpportunity, UserProfile } from '../types';

export interface SkillMatchResult {
  percentage: number;
  matchedSkills: string[];
  missingSkills: string[];
  fieldMatch: boolean;
  experienceAligned: boolean;
}

function normalizeToken(value: string): string {
  return value.toLowerCase().trim().replace(/[^a-z0-9+#.\s-]/g, '');
}

function skillsOverlap(userSkill: string, requiredSkill: string): boolean {
  const a = normalizeToken(userSkill);
  const b = normalizeToken(requiredSkill);
  if (!a || !b) return false;
  if (a === b) return true;
  if (a.length >= 3 && b.includes(a)) return true;
  if (b.length >= 3 && a.includes(b)) return true;
  const aWords = a.split(/\s+/).filter((w) => w.length > 2);
  const bWords = b.split(/\s+/).filter((w) => w.length > 2);
  return aWords.some((word) => bWords.includes(word));
}

export function calculateJobMatch(
  profile: UserProfile | null,
  job: JobOpportunity
): SkillMatchResult {
  if (!profile) {
    return {
      percentage: 0,
      matchedSkills: [],
      missingSkills: job.requiredSkills,
      fieldMatch: false,
      experienceAligned: false,
    };
  }

  const userSkillNames = profile.skills.map((s) => s.name);
  const matchedSkills: string[] = [];
  const missingSkills: string[] = [];

  for (const req of job.requiredSkills) {
    const matched = userSkillNames.some((uSkill) => skillsOverlap(uSkill, req));
    if (matched) {
      matchedSkills.push(req);
    } else {
      missingSkills.push(req);
    }
  }

  const skillRatio =
    job.requiredSkills.length > 0 ? matchedSkills.length / job.requiredSkills.length : 0;

  const fieldMatch =
    normalizeToken(profile.professionalField) === normalizeToken(job.field) ||
    normalizeToken(profile.professionalField).includes(normalizeToken(job.field)) ||
    normalizeToken(job.field).includes(normalizeToken(profile.professionalField));

  const minYearsByLevel: Record<JobOpportunity['experienceLevel'], number> = {
    Entry: 0,
    Mid: 2,
    Senior: 5,
  };
  const experienceAligned = profile.yearsExperience >= minYearsByLevel[job.experienceLevel];

  // Weighted scoring: 72% skills overlap, 18% professional field alignment, 10% experience level
  const rawScore =
    skillRatio * 72 + (fieldMatch ? 18 : 4) + (experienceAligned ? 10 : 3);
  const percentage = Math.min(99, Math.max(12, Math.round(rawScore)));

  return {
    percentage,
    matchedSkills,
    missingSkills,
    fieldMatch,
    experienceAligned,
  };
}

export function calculateProfileCompletion(profile: UserProfile | null): number {
  if (!profile) return 0;

  let score = 0;
  if (profile.fullName.trim()) score += 10;
  if (profile.country.trim()) score += 10;
  if (profile.professionalField.trim()) score += 10;
  if (profile.educationLevel.trim()) score += 10;
  if (profile.headline.trim()) score += 10;
  if (profile.bio.trim().length >= 20) score += 10;
  if (profile.skills.length >= 3) score += 15;
  else if (profile.skills.length > 0) score += 8;
  if (profile.education.length > 0) score += 10;
  if (profile.experience.length > 0) score += 10;
  if (profile.portfolioLinks.length > 0) score += 5;

  return Math.min(100, score);
}

export function sanitizeExternalUrl(url: string): string | null {
  const trimmed = url.trim();
  if (!trimmed) return null;
  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function formatShortDate(isoOrDateString: string): string {
  const date = new Date(isoOrDateString);
  if (Number.isNaN(date.getTime())) return isoOrDateString;
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}
