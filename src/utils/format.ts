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

export function toISODate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

const CJK = /[\u3400-\u9fff\uf900-\ufaff]/g;

/** 按中文阅读速度估算阅读时长（每分钟约 400 字） */
export function readingTime(body: string | undefined): string {
  const text = (body ?? '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ');
  const cjkCount = (text.match(CJK) ?? []).length;
  const wordCount = (text.replace(CJK, ' ').match(/[A-Za-z0-9_]+/g) ?? []).length;
  const minutes = Math.max(1, Math.round((cjkCount + wordCount * 1.5) / 400));
  return `约 ${minutes} 分钟`;
}

/**
 * 相对发布时间：1 小时内按分钟、1 天内按小时，再往前按天。
 * 注意：这段逻辑与 BaseLayout 里的内联脚本保持一致，改的时候两处一起改。
 */
export function relativeTime(date: Date, now: Date = new Date()): string {
  const diff = Math.max(0, now.getTime() - date.getTime());
  const minutes = Math.floor(diff / 60_000);
  if (minutes < 1) return '刚刚';
  if (minutes < 60) return `${minutes} 分钟前`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} 小时前`;
  return `${Math.floor(hours / 24)} 天前`;
}
