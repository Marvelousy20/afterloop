export function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function required(value: string, label: string): string | null {
  return value.trim() ? null : `${label} is required.`;
}

export const allowedEvidenceTypes = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/heic",
  "video/mp4",
  "video/quicktime",
  "application/pdf",
];

export const maxEvidenceBytes = 8 * 1024 * 1024;

export function validateEvidenceFile(file: File): string | null {
  if (!allowedEvidenceTypes.includes(file.type) && !file.type.startsWith("image/")) {
    return `${file.name} is not a supported photo, video or PDF.`;
  }
  if (file.size > maxEvidenceBytes) {
    return `${file.name} is larger than 8 MB.`;
  }
  return null;
}
