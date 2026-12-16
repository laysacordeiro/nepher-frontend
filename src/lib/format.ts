const WEEKDAYS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

const pad = (value: number) => String(value).padStart(2, '0');

export function formatTime(iso: string) {
  const date = new Date(iso);
  return `${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export function formatWeekday(iso: string) {
  return WEEKDAYS[new Date(iso).getDay()];
}

export function formatDay(iso: string) {
  return String(new Date(iso).getDate());
}

/** "Hoje às 16:00", "Amanhã às 09:30" ou "Sex, 18/12 às 14:00". */
export function formatSlot(iso: string, now = new Date()) {
  const date = new Date(iso);
  const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const time = formatTime(iso);

  if (date.toDateString() === now.toDateString()) return `Hoje às ${time}`;
  if (date.toDateString() === tomorrow.toDateString()) return `Amanhã às ${time}`;
  return `${formatWeekday(iso)}, ${pad(date.getDate())}/${pad(date.getMonth() + 1)} às ${time}`;
}

/** "450 m" ou "1,2 km". */
export function formatDistance(meters: number) {
  if (meters < 1000) return `${Math.round(meters)} m`;
  return `${(meters / 1000).toFixed(1).replace('.', ',').replace(',0', '')} km`;
}

/** "R$ 35" ou "R$ 1.250,50". */
export function formatPrice(cents: number) {
  const reais = String(Math.floor(cents / 100)).replace(/\B(?=(\d{3})+$)/g, '.');
  const rest = cents % 100;
  return `R$ ${reais}${rest ? `,${pad(rest)}` : ''}`;
}
