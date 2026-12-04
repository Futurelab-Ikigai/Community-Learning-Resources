// Community Learning Resource — white-label branding configuration.
// Change the values here (and the mark in /public/brand) to re-brand the platform.

export const branding = {
  platformName: 'Community Learning Resource',
  platformNameShort: 'Community Learning',
  organizationName: 'Community Learning Resource',
  tagline: 'Practical, self-paced learning for the people who lead local communities',
  logos: {
    primary: {
      light: '/brand/clr-mark.svg',
      dark: '/brand/clr-mark.svg',
      alt: 'Community Learning Resource',
    },
    thematic: {
      light: '/brand/clr-mark.svg',
      dark: '/brand/clr-mark.svg',
      alt: 'Community Learning Resource',
    },
    compact: {
      light: '/brand/clr-mark.svg',
      dark: '/brand/clr-mark.svg',
      alt: 'Community Learning Resource',
    },
    favicon: '/favicon.svg',
  },

  programme: {
    name: 'Community Learning Resource',
    mandatoryCourses: 14,
    electiveCourses: 26,
    totalCourses: 40,
    competencies: 11,
  },

  footer: {
    copyrightText: '© 2026 Community Learning Resource. Open to every community.',
  },
}

// Language names in their native scripts
export const languageNames = {
  en: { native: 'English', english: 'English' },
  hi: { native: 'हिंदी', english: 'Hindi' },
  gu: { native: 'ગુજરાતી', english: 'Gujarati' },
  or: { native: 'ଓଡ଼ିଆ', english: 'Odia' },
  as: { native: 'অসমীয়া', english: 'Assamese' },
  te: { native: 'తెలుగు', english: 'Telugu' },
}

export const supportedLanguages = ['en', 'hi', 'gu', 'or', 'as', 'te']
export const defaultLanguage = 'en'
