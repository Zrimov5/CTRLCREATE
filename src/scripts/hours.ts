// Izračun "Odprto zdaj / Zaprto" v časovnem pasu Europe/Ljubljana.

type Slot = [string, string];
export interface DayRule {
  days: number[];
  slots: Slot[];
}

const toMin = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};

// Dela prosti dnevi v Sloveniji (fiksni MM-DD + premični velikonočni ponedeljek).
const FIXED_HOLIDAYS = new Set(['01-01', '01-02', '02-08', '04-27', '05-01', '05-02', '06-25', '08-15', '10-31', '11-01', '12-25', '12-26']);
const MOVABLE_HOLIDAYS = new Set(['2026-04-06', '2027-03-29', '2028-04-17']);

function nowInLjubljana(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Ljubljana',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  const dayIdx = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
  const mmdd = `${get('month')}-${get('day')}`;
  const ymd = `${get('year')}-${mmdd}`;
  return {
    day: dayIdx,
    minutes: (Number(get('hour')) % 24) * 60 + Number(get('minute')),
    holiday: FIXED_HOLIDAYS.has(mmdd) || MOVABLE_HOLIDAYS.has(ymd),
  };
}

const dayNames = ['v nedeljo', 'v ponedeljek', 'v torek', 'v sredo', 'v četrtek', 'v petek', 'v soboto'];

export function getStatus(rules: DayRule[], now = new Date()): { open: boolean; text: string } {
  const { day, minutes, holiday } = nowInLjubljana(now);
  const slotsFor = (d: number) => rules.find((r) => r.days.includes(d))?.slots ?? [];

  if (holiday) {
    return { open: false, text: 'Zaprto · praznik' };
  }

  for (const [o, c] of slotsFor(day)) {
    if (minutes >= toMin(o) && minutes < toMin(c)) {
      return { open: true, text: `Odprto zdaj · do ${c}` };
    }
  }
  // Naslednje odprtje danes?
  const later = slotsFor(day).find(([o]) => toMin(o) > minutes);
  if (later) return { open: false, text: `Zaprto · odpremo danes ob ${later[0]}` };

  for (let i = 1; i <= 7; i++) {
    const d = (day + i) % 7;
    const s = slotsFor(d)[0];
    if (s) return { open: false, text: `Zaprto · odpremo ${i === 1 ? 'jutri' : dayNames[d]} ob ${s[0]}` };
  }
  return { open: false, text: 'Zaprto' };
}

/** Poišče vse elemente [data-open-status] in vanje vpiše trenutni status. */
export function mountStatus() {
  document.querySelectorAll<HTMLElement>('[data-open-status]').forEach((el) => {
    const rules = JSON.parse(el.dataset.openStatus || '[]') as DayRule[];
    const update = () => {
      const s = getStatus(rules);
      el.classList.toggle('is-open', s.open);
      el.classList.toggle('is-closed', !s.open);
      const t = el.querySelector('[data-status-text]');
      if (t) t.textContent = s.text;
    };
    update();
    setInterval(update, 60_000);
  });
}
