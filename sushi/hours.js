// Opening hours as [startMinute, endMinute] pairs per weekday (0 = Sunday).
const DAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

export function parseHours(lines) {
  if (!lines?.length) return null;
  const week = Array.from({ length: 7 }, () => []);
  for (const line of lines) {
    const day = DAYS.indexOf(line.slice(0, 2));
    if (day < 0) continue;
    for (const [, a, am, b, bm] of line.matchAll(/(\d{1,2}):(\d\d) - (\d{1,2}):(\d\d)/g)) {
      // The source writes evening openings as "5:00"; morning ones always have two digits.
      const start = (a.length === 1 ? +a + 12 : +a) * 60 + +am;
      let end = +b * 60 + +bm;
      if (end <= start) end += 1440;
      week[day].push([start, end]);
    }
  }
  return week;
}

/** Whether a place is open at an instant, in the metro's local time zone. Null when hours are unknown. */
export function openState(week, now = new Date(), timeZone = 'America/Chicago') {
  if (!week) return null;
  const parts = Object.fromEntries(new Intl.DateTimeFormat('en-US', {
    timeZone, weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(now).map(p => [p.type, p.value]));
  const day = DAYS.indexOf(parts.weekday.slice(0, 2)), min = +parts.hour * 60 + +parts.minute;
  const hit = week[day].find(([s, e]) => min >= s && min < e)
    ?? week[(day + 6) % 7].map(([s, e]) => [s - 1440, e - 1440]).find(([, e]) => min < e);
  return { open: Boolean(hit), closes: hit ? hit[1] % 1440 : null, today: week[day] };
}

export function clock(min) {
  const h = Math.floor(min / 60) % 24, m = min % 60;
  return `${h % 12 || 12}${m ? `:${String(m).padStart(2, '0')}` : ''} ${h < 12 ? 'am' : 'pm'}`;
}
