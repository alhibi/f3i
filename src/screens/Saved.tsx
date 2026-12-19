import { BrandMark } from '../components/BrandMark'
import { useMemo } from 'react'
import { getAdjective } from '../data/adjectives'
import { getAdverb } from '../data/adverbs'
import { getArticleCategory } from '../data/articles'
import { getConjunction } from '../data/conjunctions'
import {
  getEncyclopediaEntry,
  getEncyclopediaScenario,
} from '../data/encyclopedia'
import { getNoun } from '../data/nouns'
import { getPreposition } from '../data/prepositions'
import { getPronounCategory } from '../data/pronouns'
import { getVerb } from '../data/verbs'
import { haptic } from '../lib/speech'
import { go } from '../lib/route'
import { useSaved, type SavedItem, type SavedKind } from '../lib/storage'
import { num } from '../lib/text'
import { BookmarkFilledIcon } from '../components/Icons'

type Row = {
  item: SavedItem
  title: string
  gloss: string
  meta: string
  path: string
  ltr: boolean
}

const GROUP_ORDER: SavedKind[] = [
  'verb',
  'noun',
  'adjective',
  'article',
  'pronoun',
  'preposition',
  'adverb',
  'conjunction',
  'encyclopedia',
  'scenario',
]

const GROUP_LABEL: Record<SavedKind, string> = {
  verb: 'الأفعال',
  noun: 'الأسماء',
  adjective: 'الصفات',
  article: 'الأدوات',
  pronoun: 'الضمائر',
  preposition: 'حروف الجر',
  adverb: 'الظروف',
  conjunction: 'أدوات الربط',
  encyclopedia: 'الموسوعة',
  scenario: 'المواقف',
}

function resolve(item: SavedItem): Row | null {
  switch (item.kind) {
    case 'verb': {
      const verb = getVerb(item.id)
      if (!verb) return null
      return {
        item,
        title: verb.inf,
        gloss: verb.ar,
        meta: verb.level,
        path: `/verb/${encodeURIComponent(verb.inf)}`,
        ltr: true,
      }
    }
    case 'noun': {
      const noun = getNoun(item.id)
      if (!noun) return null
      return {
        item,
        title: `${noun.article} ${noun.lemma}`,
        gloss: noun.ar,
        meta: noun.level,
        path: `/noun/${encodeURIComponent(noun.id)}`,
        ltr: true,
      }
    }
    case 'adjective': {
      const adjective = getAdjective(item.id)
      if (!adjective) return null
      return {
        item,
        title: adjective.id,
        gloss: adjective.ar,
        meta: adjective.level,
        path: `/adjective/${encodeURIComponent(adjective.id)}`,
        ltr: true,
      }
    }
    case 'article': {
      const article = getArticleCategory(item.id)
      if (!article) return null
      return {
        item,
        title: article.de,
        gloss: article.ar,
        meta: article.level,
        path: `/article/${encodeURIComponent(article.id)}`,
        ltr: true,
      }
    }
    case 'pronoun': {
      const pronoun = getPronounCategory(item.id)
      if (!pronoun) return null
      return {
        item,
        title: pronoun.de,
        gloss: pronoun.ar,
        meta: pronoun.level,
        path: `/pronoun/${encodeURIComponent(pronoun.id)}`,
        ltr: true,
      }
    }
    case 'preposition': {
      const prep = getPreposition(item.id)
      if (!prep) return null
      return {
        item,
        title: prep.lemma,
        gloss: prep.gloss,
        meta: prep.level,
        path: `/preposition/${encodeURIComponent(prep.id)}`,
        ltr: true,
      }
    }
    case 'adverb': {
      const adverb = getAdverb(item.id)
      if (!adverb) return null
      return {
        item,
        title: adverb.lemma,
        gloss: adverb.gloss,
        meta: adverb.level,
        path: `/adverb/${encodeURIComponent(adverb.id)}`,
        ltr: true,
      }
    }
    case 'conjunction': {
      const conjunction = getConjunction(item.id)
      if (!conjunction) return null
      return {
        item,
        title: conjunction.lemma,
        gloss: conjunction.gloss,
        meta: conjunction.level,
        path: `/conjunction/${encodeURIComponent(conjunction.id)}`,
        ltr: true,
      }
    }
    case 'encyclopedia': {
      const entry = getEncyclopediaEntry(item.id)
      if (!entry) return null
      return {
        item,
        title: entry.de,
        gloss: entry.ar,
        meta: entry.level,
        path: `/encyclopedia/${encodeURIComponent(entry.id)}`,
        ltr: true,
      }
    }
    case 'scenario': {
      const scenario = getEncyclopediaScenario(item.id)
      if (!scenario) return null
      return {
        item,
        title: scenario.titleDe,
        gloss: scenario.title,
        meta: scenario.level,
        path: `/encyclopedia/scene/${encodeURIComponent(scenario.id)}`,
        ltr: true,
      }
    }
    default:
      return null
  }
}

function countLabel(count: number) {
  if (count === 1) return 'عنصر واحد'
  if (count === 2) return 'عنصران'
  if (count <= 10) return `${num(count)} عناصر`
  return `${num(count)} عنصرًا`
}

function savedTotalLabel(count: number) {
  if (count === 1) return 'عنصر واحد محفوظ'
  if (count === 2) return 'عنصران محفوظان'
  if (count <= 10) return `${num(count)} عناصر محفوظة`
  return `${num(count)} عنصرًا محفوظًا`
}

function sectionCountLabel(count: number) {
  if (count === 1) return 'قسم واحد'
  if (count === 2) return 'قسمين'
  return `${num(count)} أقسام`
}

export function Saved() {
  const { saved, toggleSaved } = useSaved()

  const groups = useMemo(() => {
    return GROUP_ORDER.map((kind) => ({
      kind,
      rows: saved
        .filter((item) => item.kind === kind)
        .map(resolve)
        .filter((row): row is Row => Boolean(row)),
    })).filter((group) => group.rows.length > 0)
  }, [saved])

  const kinds = groups.length

  return (
    <main className="screen screen--saved">
      <div className="top-scrim" aria-hidden="true" />
      <div className="saved-scroll">
        <header className="saved-head">
          <span className="saved-brand" dir="ltr">
            <BrandMark className="brand-mark" />
            K3<span className="brand-dot">.</span>
          </span>
          <h1>محفوظاتي</h1>
          <p>
            {saved.length > 0
              ? `${countLabel(saved.length)} من ${sectionCountLabel(kinds)}. كل ما تحفظه يبقى هنا، حتى من دون إنترنت.`
              : 'كل ما تحفظه من التبويبات العشرة، في مكان واحد.'}
          </p>
        </header>

        {saved.length > 0 ? (
          <div className="saved-body">
            <p className="saved-hint">
              اضغط على أي عنصر لفتحه، أو على العلامة لإزالته.
            </p>

            {groups.map((group) => (
              <section
                className="saved-group"
                key={group.kind}
                aria-label={GROUP_LABEL[group.kind]}
              >
                <div className="saved-group-head">
                  <h2>{GROUP_LABEL[group.kind]}</h2>
                  <span>{num(group.rows.length)}</span>
                </div>
                <div className="saved-list">
                  {group.rows.map((row) => (
                    <div className="saved-row" key={`${row.item.kind}:${row.item.id}`}>
                      <button
                        type="button"
                        className="saved-row-main"
                        onClick={() => {
                          haptic(6)
                          go(row.path)
                        }}
                      >
                        <span className="saved-row-top">
                          <span className="saved-row-title" dir={row.ltr ? 'ltr' : 'rtl'} lang={row.ltr ? 'de' : 'ar'}>
                            {row.title}
                          </span>
                          <span className="saved-row-meta">{row.meta}</span>
                        </span>
                        <span className="saved-row-gloss">{row.gloss}</span>
                      </button>
                      <button
                        type="button"
                        className="verb-row-save"
                        onClick={() => {
                          haptic(6)
                          toggleSaved(row.item.kind, row.item.id)
                        }}
                        aria-label={`إزالة ${row.title} من المحفوظات`}
                      >
                        <BookmarkFilledIcon size={19} />
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            ))}

            <p className="saved-hint saved-hint--foot">
              {savedTotalLabel(saved.length)} من عشرة أنواع: الأفعال،
              الأسماء، الصفات، الأدوات، الضمائر، حروف الجر، الظروف، أدوات
              الربط، الموسوعة، والمواقف.
            </p>
          </div>
        ) : (
          <div className="saved-empty">
            <div className="empty-watermark" aria-hidden="true">
              K3
            </div>
            <h2>جعبتك فارغة</h2>
            <p>
              احفظ فعلًا أو اسمًا أو صفة أو تعبيرًا من الموسوعة. العلامة نفسها
              في كل صفحة تفاصيل، وكل ما تحفظه يظهر هنا.
            </p>
            <button
              type="button"
              className="btn btn--ink"
              onClick={() => go('/')}
            >
              تصفّح الأفعال
            </button>
          </div>
        )}
      </div>
    </main>
  )
}
