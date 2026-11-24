export const legalPagePath = '/mentions-legales'
export const privacyPath = '/confidentialite'
export const quoteConditionsPath = '/conditions'

const legalPaths = [legalPagePath, privacyPath, quoteConditionsPath]

export const isLegalPagePath = (pathname: string) => legalPaths.includes(pathname)
