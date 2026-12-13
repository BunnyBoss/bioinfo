/**
 * Central site configuration for bioinfo.si.
 *
 * Update these values once you create your GitHub repository, newsletter,
 * community support links, and Cloudflare analytics token.
 */
export const SITE_CONFIG = {
  title: 'bioinfo.si',
  tagline: 'Open bioinformatics guides, workflow frameworks, trends, and Colab labs for students and practitioners.',
  url: 'https://bioinfo.si',
  contactEmail: 'hello@bioinfo.si',

  github: {
    owner: 'BunnyBoss',
    repo: 'bioinfo',
    branch: 'main',
  },

  newsletter: {
    providerName: 'Kit (or Substack)',
    signupUrl: '', // e.g. 'https://bioinfo-si.kit.com/subscribe'
  },

  support: {
    kofiUrl: '', // e.g. 'https://ko-fi.com/bioinfosi'
    githubSponsorsUrl: '', // e.g. 'https://github.com/sponsors/YOUR_GITHUB_USERNAME'
    storeUrl: '', // e.g. 'https://bioinfosi.lemonsqueezy.com'
  },

  analytics: {
    cloudflareBeaconToken: '', // Optional: Cloudflare Web Analytics token
  },

  comments: {
    // Optional: Enable Giscus (https://giscus.app) once repo is public with Discussions enabled
    giscusRepo: '', // e.g. 'YOUR_GITHUB_USERNAME/bioinfo'
    giscusRepoId: '',
    giscusCategory: 'General',
    giscusCategoryId: '',
  },
} as const;

export function isGitHubConfigured(): boolean {
  return (
    Boolean(SITE_CONFIG.github.owner) &&
    SITE_CONFIG.github.owner !== 'YOUR_GITHUB_USERNAME'
  );
}

export function getGitHubRepoUrl(): string {
  if (!isGitHubConfigured()) {
    return 'https://github.com';
  }
  return `https://github.com/${SITE_CONFIG.github.owner}/${SITE_CONFIG.github.repo}`;
}

export function getColabUrl(notebookPathInRepo: string): string | null {
  if (!isGitHubConfigured()) {
    return null;
  }
  const cleanPath = notebookPathInRepo.replace(/^\/+/, '');
  return `https://colab.research.google.com/github/${SITE_CONFIG.github.owner}/${SITE_CONFIG.github.repo}/blob/${SITE_CONFIG.github.branch}/${cleanPath}`;
}
