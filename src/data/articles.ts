import type { ArticleCategory } from '../lib/articleTypes'
import { ARTICLE_KIND_ORDER } from '../lib/articles'
import {
  DEFINITE_ARTICLE,
  INDEFINITE_ARTICLE,
  NEGATIVE_ARTICLE,
} from './articlesBasic'
import {
  DEMONSTRATIVE_ARTICLE,
  POSSESSIVE_ARTICLE,
} from './articlesPossessive'
import {
  INTERROGATIVE_ARTICLE,
  QUANTIFIER_ARTICLE,
} from './articlesQuantifier'
import { ZERO_ARTICLE } from './articlesZero'

export const ARTICLES: ArticleCategory[] = [
  DEFINITE_ARTICLE,
  INDEFINITE_ARTICLE,
  NEGATIVE_ARTICLE,
  POSSESSIVE_ARTICLE,
  DEMONSTRATIVE_ARTICLE,
  INTERROGATIVE_ARTICLE,
  QUANTIFIER_ARTICLE,
  ZERO_ARTICLE,
]

export const ARTICLES_BY_KIND = new Map(
  ARTICLES.map((category) => [category.id, category]),
)

export function getArticleCategory(id: string): ArticleCategory | undefined {
  return ARTICLES_BY_KIND.get(id as ArticleCategory['id'])
}

export const ARTICLE_GROUPS = ARTICLE_KIND_ORDER.map((kind) => ({
  kind,
  category: ARTICLES_BY_KIND.get(kind)!,
}))
