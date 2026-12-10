/**
 * 相对发布时间：显示已经过去的时间里最大的单位。
 * 不到 1 小时按分钟、不到 1 天按小时、不到 1 个日历月按天、
 * 不到 1 年按月，再往前按年。
 */
export function relativeTime(date: Date, now: Date = new Date()): string {
  const diff = Math.max(0, now.getTime() - date.getTime());

  const minutes = Math.floor(diff / 60_000);
  if (minutes < 1) return '刚刚';
  if (minutes < 60) return `${minutes} 分钟前`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} 小时前`;

  const months = fullMonthsBetween(date, now);
  if (months < 1) return `${Math.floor(diff / 86_400_000)} 天前`;
  if (months < 12) return `${months} 个月前`;
  return `${Math.floor(months / 12)} 年前`;
}

/** 按日历计算已过去的完整月数（用 UTC，和站内日期显示方式一致） */
function fullMonthsBetween(date: Date, now: Date): number {
  let months =
    (now.getUTCFullYear() - date.getUTCFullYear()) * 12 +
    (now.getUTCMonth() - date.getUTCMonth());
  if (now.getUTCDate() < date.getUTCDate()) months -= 1;
  return Math.max(0, months);
}
