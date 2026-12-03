// Chỉnh thông tin blog ở đây.
export const SITE = {
  title: 'nghoapc',
  description: 'Code, linh tinh, và mấy chuyện lảm nhảm của hắn.',
  author: 'nghoapc',
  lang: 'vi',
  url: 'https://nghoapc.dev',
};

export const CATEGORIES = {
  tech: { label: 'Code', href: '/tech', blurb: 'Mấy thứ hắn học được khi đi code. Ghi lại kẻo quên =))' },
  til: { label: '#TIL', href: '/til', blurb: 'Today I Learned. Mấy mẩu nhỏ hắn vừa biết, note lẹ vô đây.' },
  random: { label: 'Linh tinh', href: '/random', blurb: 'Review sách, đi phượt, nhạc, cà phê và mấy chuyện lảm nhảm lúc nửa đêm.' },
} as const;

export type Category = keyof typeof CATEGORIES;

export const NAV = [
  { label: 'Code', href: '/tech' },
  { label: '#TIL', href: '/til' },
  { label: 'Linh tinh', href: '/random' },
  { label: 'Tags', href: '/tags' },
  { label: 'About', href: '/about' },
];

export const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/nghoapc' },
  { label: 'Blogspot cũ', href: 'https://nghoapc.blogspot.com/' },
  { label: 'RSS', href: '/rss.xml' },
];
