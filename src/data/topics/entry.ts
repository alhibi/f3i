import type {
  CountryArticle,
  WorldTopicEntry,
} from '../../lib/worldTypes'

/**
 * Compact constructor for one topic entry. Pass `null` for the plural when
 * the noun has no common plural or when singular and plural are the same
 * word; the validator enforces that rule.
 */
export function entry(
  de: string,
  ar: string,
  say: string,
  article: CountryArticle,
  plural: string | null,
  kind: string,
  extra: Pick<WorldTopicEntry, 'articleForm' | 'scientific' | 'note'> = {},
): WorldTopicEntry {
  return {
    de,
    ar,
    say,
    article,
    ...(plural ? { plural } : {}),
    kind,
    ...extra,
  }
}
