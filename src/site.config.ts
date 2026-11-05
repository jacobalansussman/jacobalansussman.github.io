/**
 * Site-wide settings. Edit these values to change the name, links and
 * metadata used across every page.
 */
export const SITE = {
  name: 'Jacob Sussman',
  roleLine: 'Electrical engineer',
  location: 'Atlanta, GA',
  url: 'https://jacobalansussman.github.io',
  description:
    'Jacob Sussman is an electrical engineer in Atlanta, GA. This site has his résumé, projects and notes.',
  ogImage: '/og.png',
  links: {
    github: 'https://github.com/jacobalansussman',
    /**
     * Paste your LinkedIn profile URL here when you want it on the site,
     * e.g. 'https://www.linkedin.com/in/your-handle/'. While it is an empty
     * string the LinkedIn link is hidden everywhere.
     */
    linkedin: '',
  },
} as const;

export const NAV = [
  { href: '/resume/', label: 'Résumé' },
  { href: '/projects/', label: 'Projects' },
  { href: '/blog/', label: 'Blog' },
] as const;
