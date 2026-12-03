// Chỉnh thông tin blog ở đây.
export const SITE = {
  title: 'nghoapc',
  description: 'Ghi chép kỹ thuật và mấy chuyện linh tinh của Hoà.',
  author: 'Hoà Nguyễn',
  lang: 'vi',
  url: 'https://nghoapc.dev',
};

export const CATEGORIES = {
  tech: { label: 'Kỹ thuật', href: '/tech', blurb: 'Code, hệ thống, công cụ và những thứ học được khi đi làm.' },
  random: { label: 'Linh tinh', href: '/random', blurb: 'Review, đi đây đi đó, và mấy suy nghĩ vụn vặt.' },
} as const;

export type Category = keyof typeof CATEGORIES;

export const NAV = [
  { label: 'Kỹ thuật', href: '/tech' },
  { label: 'Linh tinh', href: '/random' },
  { label: 'Tags', href: '/tags' },
  { label: 'Về mình', href: '/about' },
];

// Đổi/ thêm link mạng xã hội của bạn.
export const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/' },
  { label: 'Blogspot cũ', href: 'https://nghoapc.blogspot.com/' },
  { label: 'RSS', href: '/rss.xml' },
];
