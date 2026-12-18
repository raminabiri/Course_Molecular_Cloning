export type Progress = {
  version: 1;
  lastPage: string;
  read: string[];
  lessons?: string[];
  bookmarks: string[];
  notes: Record<string, string>;
  answers: Record<string, string>;
  scores: Record<string, number>;
  revealed: string[];
  dark: boolean;
};

export const emptyProgress: Progress = {
  version: 1,
  lastPage: '',
  read: [],
  bookmarks: [],
  notes: {},
  answers: {},
  scores: {},
  revealed: [],
  dark: false,
};

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every(item => typeof item === 'string');
}

function isStringMap(value: unknown): value is Record<string, string> {
  return value !== null && typeof value === 'object' && !Array.isArray(value) &&
    Object.values(value).every(item => typeof item === 'string');
}

function isScoreMap(value: unknown): value is Record<string, number> {
  return value !== null && typeof value === 'object' && !Array.isArray(value) &&
    Object.values(value).every(item => typeof item === 'number' && Number.isFinite(item) && item >= 0);
}

export function isProgress(value: unknown): value is Progress {
  if (value === null || typeof value !== 'object') return false;
  const item = value as Record<string, unknown>;
  return item.version === 1 &&
    typeof item.lastPage === 'string' &&
    isStringArray(item.read) &&
    (item.lessons === undefined || isStringArray(item.lessons)) &&
    isStringArray(item.bookmarks) &&
    isStringMap(item.notes) &&
    isStringMap(item.answers) &&
    isScoreMap(item.scores) &&
    isStringArray(item.revealed) &&
    typeof item.dark === 'boolean';
}

export type LoadResult = { progress: Progress; error: string | null };

export function loadProgress(): LoadResult {
  try {
    const raw = localStorage.getItem('molecular-cloning-course-progress-v1');
    if (!raw) return { progress: { ...emptyProgress }, error: null };
    const parsed: unknown = JSON.parse(raw);
    if (!isProgress(parsed)) {
      return {
        progress: { ...emptyProgress },
        error: 'ساختار پیشرفت ذخیره‌شده معتبر نیست؛ پیش از بازیابی، از نسخهٔ پشتیبان درست کمک بگیرید.',
      };
    }
    return { progress: parsed, error: null };
  } catch (error) {
    return {
      progress: { ...emptyProgress },
      error: `خواندن پیشرفت ذخیره‌شده ناموفق بود: ${error instanceof Error ? error.message : String(error)}`,
    };
  }
}

export function normalizeSearch(value: string): string {
  return value
    .replace(/[يى]/g, 'ی')
    .replace(/ك/g, 'ک')
    .toLocaleLowerCase('fa');
}

function positiveFinite(value: number, label: string): void {
  if (!Number.isFinite(value) || value <= 0) throw new RangeError(`${label} باید عددی بزرگ‌تر از صفر باشد.`);
}

export function calculateDilutionVolume(
  stockConcentration: number,
  targetConcentration: number,
  finalVolume: number,
): number {
  positiveFinite(stockConcentration, 'غلظت محلول مادر');
  positiveFinite(targetConcentration, 'غلظت نهایی');
  positiveFinite(finalVolume, 'حجم نهایی');
  if (targetConcentration > stockConcentration) {
    throw new RangeError('غلظت نهایی نمی‌تواند از غلظت محلول مادر بیشتر باشد.');
  }
  return targetConcentration * finalVolume / stockConcentration;
}

export function calculateDnaFemtomoles(massNg: number, lengthBp: number): number {
  positiveFinite(massNg, 'جرم DNA');
  positiveFinite(lengthBp, 'طول DNA');
  return massNg * 1_000_000 / (lengthBp * 660);
}

export function rpmToRcf(rpm: number, radiusCm: number): number {
  positiveFinite(rpm, 'RPM');
  positiveFinite(radiusCm, 'شعاع روتور');
  return 1.118e-5 * radiusCm * rpm ** 2;
}

export function rcfToRpm(rcf: number, radiusCm: number): number {
  positiveFinite(rcf, 'RCF');
  positiveFinite(radiusCm, 'شعاع روتور');
  return Math.sqrt(rcf / (1.118e-5 * radiusCm));
}
