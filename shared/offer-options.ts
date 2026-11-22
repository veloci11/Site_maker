import {
  isOptionIncluded,
  isPublicOffer,
  isOptionSelected,
  normalizeConfiguration,
  optionDefinitions,
  optionGroups,
  withOption,
  type Configuration,
  type OfferId,
  type OptionGroupId,
  type OptionId,
  type PublicOfferId,
} from './catalog.ts'

// Keep legacy IDs in the catalogue for saved dossiers; expose only approved additions.
// Blog includes its article editor. Shop includes its product editor and payment.
// A monthly plan replaces the previous plan through withOption/normalization.
export const PUBLIC_OPTIONS_BY_OFFER = {
  vitrine: [
    'additional-language', 'booking', 'online-payment', 'online-store',
    'blog', 'extra-pages', 'content-import', 'custom-3d', 'extra-scene-3d',
    'analytics', 'newsletter', 'hosting-monthly', 'maintenance-monthly', 'serenity-monthly',
  ],
  connecte: [
    'additional-language', 'user-accounts', 'booking', 'online-payment', 'online-store',
    'blog', 'extra-pages', 'content-import', 'custom-3d', 'extra-scene-3d',
    'newsletter', 'hosting-monthly', 'maintenance-monthly', 'serenity-monthly',
  ],
  immersif: [
    'additional-language', 'user-accounts', 'booking', 'online-payment', 'online-store',
    'blog', 'extra-pages', 'custom-3d', 'extra-scene-3d',
    'newsletter', 'hosting-monthly', 'maintenance-monthly', 'serenity-monthly',
  ],
  'sur-mesure': [],
} as const satisfies Record<OfferId, readonly OptionId[]>

/** Optional choices only; a selection can also cover another option (shop/payment). */
export function getPublicOptions(offer: OfferId | Configuration) {
  const configuration = normalizeConfiguration(typeof offer === 'string' ? { offerId: offer } : offer)
  const allowed = new Set<OptionId>(PUBLIC_OPTIONS_BY_OFFER[configuration.offerId])
  return optionDefinitions.filter(
    (option) => allowed.has(option.id) && !isOptionIncluded(configuration, option.id),
  )
}

const publicGroupOrder: Record<PublicOfferId, readonly OptionGroupId[]> = {
  vitrine: ['content', 'features', 'visibility', 'essentials', 'launch'],
  connecte: ['features', 'content', 'visibility', 'essentials', 'launch'],
  immersif: ['content', 'features', 'visibility', 'essentials', 'launch'],
}

const contentOptionOrder: Record<PublicOfferId, readonly OptionId[]> = {
  vitrine: ['extra-pages', 'content-import'],
  connecte: [],
  immersif: ['extra-scene-3d', 'custom-3d'],
}

export function getPublicOptionGroups(offerId: OfferId) {
  if (!isPublicOffer(offerId)) return []

  const groupOrder = publicGroupOrder[offerId]
  // Keep payment directly after the shop, which can hide that row.
  const priority: readonly OptionId[] = ['booking', 'online-store', 'online-payment', ...contentOptionOrder[offerId]]
  const rank = (id: OptionId) => {
    const index = priority.indexOf(id)
    return index < 0 ? priority.length : index
  }
  const options = getPublicOptions(offerId).sort((left, right) => rank(left.id) - rank(right.id))

  return optionGroups.map(group => ({
    ...group,
    title: offerId === 'immersif' && group.id === 'content' ? '3D et contenus' : group.title,
    options: options.filter(option => option.group === group.id),
  }))
    .filter(group => group.options.length > 0)
    .sort((left, right) => groupOrder.indexOf(left.id) - groupOrder.indexOf(right.id))
}

/** Validate new public requests; do not apply this restriction to saved projects. */
export function getUnavailableOptions(configuration: Configuration): OptionId[] {
  const allowed = new Set<OptionId>(PUBLIC_OPTIONS_BY_OFFER[configuration.offerId])
  return optionDefinitions
    .filter(
      (option) =>
        isOptionSelected(configuration, option.id) &&
        !allowed.has(option.id) &&
        // The retired gallery may still be included in historical dossiers.
        (option.id === 'portfolio-gallery' || !isOptionIncluded(configuration, option.id)),
    )
    .map((option) => option.id)
}

/** Prune a new public draft or a changed offer, never a historical project. */
export function prunePublicConfiguration(input: unknown): Configuration {
  let configuration = normalizeConfiguration(input)
  // Existing public drafts may still encode the former English-only choice.
  // Preserve one additional-language selection without assuming its language;
  // private normalization and saved historical dossiers remain unchanged.
  if (isPublicOffer(configuration.offerId) && configuration.language === 'fr-en') {
    configuration = normalizeConfiguration({
      ...configuration,
      language: 'fr',
      extras: [...new Set([...configuration.extras, 'additional-language'])],
    })
  }
  for (const id of getUnavailableOptions(configuration)) {
    configuration = withOption(configuration, id, false)
  }
  return configuration
}

/** Keep choices on the same offer and start at the base when changing offers. */
export function changePublicOffer(input: Configuration, offerId: OfferId): Configuration {
  const previous = normalizeConfiguration(input)
  if (previous.offerId === offerId) return prunePublicConfiguration(previous)
  return normalizeConfiguration({ offerId })
}
