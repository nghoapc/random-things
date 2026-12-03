// Tuổi tính theo giờ Việt Nam, dạng "31t 242 ngày".
// Dùng được cả lúc build (Astro) lẫn trên trình duyệt.
export const BIRTHDAY = '1995-04-06'; // yyyy-mm-dd

export function ageText(birthday = BIRTHDAY, now = new Date()) {
  const [by, bm, bd] = birthday.split('-').map(Number);
  const [y, m, d] = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' })
    .format(now)
    .split('-')
    .map(Number);

  let years = y - by;
  if (m < bm || (m === bm && d < bd)) years--;

  const lastBirthday = Date.UTC(by + years, bm - 1, bd);
  const days = Math.round((Date.UTC(y, m - 1, d) - lastBirthday) / 86_400_000);

  return days === 0 ? `${years}t` : `${years}t ${days} ngày`;
}
