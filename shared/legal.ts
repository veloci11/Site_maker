export const legalPagePath = '/mentions-legales'
export const legalSections = {
  publisher: 'edition',
  privacy: 'confidentialite',
  cookies: 'cookies',
  quotes: 'conditions',
} as const

export const privacyPath = `${legalPagePath}#${legalSections.privacy}`
export const quoteConditionsPath = `${legalPagePath}#${legalSections.quotes}`
