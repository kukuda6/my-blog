// 统一用 UTC 格式化，避免日期因为时区差一天
const fullFormatter = new Intl.DateTimeFormat('zh-CN', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  timeZone: 'UTC',
});

const monthFormatter = new Intl.DateTimeFormat('zh-CN', {
  year: 'numeric',
  month: 'long',
  timeZone: 'UTC',
});

const dayFormatter = new Intl.DateTimeFormat('zh-CN', {
  month: 'long',
  day: 'numeric',
  timeZone: 'UTC',
});

export function formatDate(date: Date): string {
  return fullFormatter.format(date);
}

export function formatMonth(date: Date): string {
  return monthFormatter.format(date);
}

export function formatDay(date: Date): string {
  return dayFormatter.format(date);
}

/** 杂志式的点分日期：2026.12.06 */
export function formatDateDot(date: Date): string {
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  return `${date.getUTCFullYear()}.${month}.${day}`;
}

export function toISODate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

const CJK = /[\u3400-\u9fff\uf900-\ufaff]/g;

/** 按中文阅读速度估算阅读分钟数（每分钟约 400 字） */
export function readingMinutes(body: string | undefined): number {
  const text = (body ?? '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ');
  const cjkCount = (text.match(CJK) ?? []).length;
  const wordCount = (text.replace(CJK, ' ').match(/[A-Za-z0-9_]+/g) ?? []).length;
  return Math.max(1, Math.round((cjkCount + wordCount * 1.5) / 400));
}

export function readingTime(body: string | undefined): string {
  return `约 ${readingMinutes(body)} 分钟`;
}
