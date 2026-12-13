// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightBlog from 'starlight-blog';
import {
  SITE_CONFIG,
  getGitHubRepoUrl,
  isGitHubConfigured,
} from './src/config/site';

/** @type {Array<{ icon: 'github' | 'rss'; label: string; href: string }>} */
const socialLinks = [
  {
    icon: 'rss',
    label: 'Trends RSS',
    href: '/trends/rss.xml',
  },
];

if (isGitHubConfigured()) {
  socialLinks.unshift({
    icon: 'github',
    label: 'GitHub',
    href: getGitHubRepoUrl(),
  });
}

const headTags = [];
if (SITE_CONFIG.analytics.cloudflareBeaconToken) {
  headTags.push({
    tag: 'script',
    attrs: {
      defer: true,
      src: 'https://static.cloudflareinsights.com/beacon.min.js',
      'data-cf-beacon': JSON.stringify({
        token: SITE_CONFIG.analytics.cloudflareBeaconToken,
      }),
    },
  });
}

// https://astro.build/config
export default defineConfig({
  site: SITE_CONFIG.url,
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  integrations: [
    starlight({
      title: SITE_CONFIG.title,
      description: SITE_CONFIG.tagline,
      logo: {
        src: './public/favicon.svg',
        alt: 'bioinfo.si logo',
      },
      customCss: ['./src/styles/custom.css'],
      social: socialLinks,
      head: headTags,
      plugins: [
        starlightBlog({
          title: 'Trends',
          prefix: 'trends',
          navigation: 'header-end',
          metrics: {
            readingTime: true,
            words: 'rounded',
          },
          authors: {
            editorial: {
              name: 'bioinfo.si Editorial',
              title: 'Bioinformatics Guides & Digests',
            },
          },
        }),
      ],
      sidebar: [
        {
          label: 'Start Here',
          items: [
            { label: 'Learning Roadmap', slug: 'start-here/roadmap' },
            { label: 'Free Setup & Compute', slug: 'start-here/free-setup' },
          ],
        },
        {
          label: 'Basics & Foundations',
          items: [{ autogenerate: { directory: 'basics' } }],
        },
        {
          label: 'Frameworks & Workflows',
          items: [{ autogenerate: { directory: 'frameworks' } }],
        },
        {
          label: 'Growth & Support',
          items: [
            { label: 'Support & Sustainability', slug: 'support' },
          ],
        },
      ],
    }),
  ],
});
