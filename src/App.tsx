import { Suspense, lazy, useEffect, useLayoutEffect, useRef } from 'react'
import { getAdjective } from './data/adjectives'
import { getAdverb } from './data/adverbs'
import { getArticleCategory } from './data/articles'
import { getConjunction } from './data/conjunctions'
import {
  getEncyclopediaEntry,
  getEncyclopediaScenario,
} from './data/encyclopedia'
import { getNoun } from './data/nouns'
import { getPreposition } from './data/prepositions'
import { getPronounCategory } from './data/pronouns'
import { getVerb } from './data/verbs'
import {
  focusKeyForRoute,
  go,
  goBack,
  useRoute,
  type Route,
} from './lib/route'
import { haptic } from './lib/speech'
import { useSaved } from './lib/storage'
import type { Verb } from './lib/types'
import { ArcDial, type TabId } from './components/ArcDial'
import { AdjectiveDetail } from './screens/AdjectiveDetail'
import { Adjectives } from './screens/Adjectives'
import { Encyclopedia } from './screens/Encyclopedia'
import { EncyclopediaDetail } from './screens/EncyclopediaDetail'
import { EncyclopediaGuide } from './screens/EncyclopediaGuide'
import { EncyclopediaScenarioDetail } from './screens/EncyclopediaScenarioDetail'
import { Artikel } from './screens/Artikel'
import { ArtikelDetail } from './screens/ArtikelDetail'
import { ArtikelGuide } from './screens/ArtikelGuide'
import { AdverbDetail } from './screens/AdverbDetail'
import { AdverbGuide } from './screens/AdverbGuide'
import { Adverbs } from './screens/Adverbs'
import { Home } from './screens/Home'
import { KonjunktionDetail } from './screens/KonjunktionDetail'
import { KonjunktionGuide } from './screens/KonjunktionGuide'
import { Konjunktionen } from './screens/Konjunktionen'
import { NounDetail } from './screens/NounDetail'
import { Nouns } from './screens/Nouns'
import { PrepositionDetail } from './screens/PrepositionDetail'
import { PrepositionGuide } from './screens/PrepositionGuide'
import { Prepositions } from './screens/Prepositions'
import { Pronomen } from './screens/Pronomen'
import { PronomenDetail } from './screens/PronomenDetail'
import { PronomenGuide } from './screens/PronomenGuide'
import { Saved } from './screens/Saved'
import { Sources } from './screens/Sources'
import { VerbDetail } from './screens/VerbDetail'

// The intro is the only consumer of three.js and GSAP. Loading it on demand
// keeps a returning visit from downloading a scene it will never see.
const StartupExperience = lazy(() =>
  import('./components/StartupExperience').then((module) => ({
    default: module.StartupExperience,
  })),
)

/** The inline bootstrap in index.html decides this before the first paint. */
function introRequested(): boolean {
  return document.documentElement.dataset.intro === 'play'
}

const TAB_BY_ROUTE: Partial<Record<Route['name'], TabId>> = {
  home: 'home',
  adjectives: 'adjectives',
  nouns: 'nouns',
  pronouns: 'pronouns',
  pronounsGuide: 'pronouns',
  articles: 'articles',
  article: 'articles',
  articlesGuide: 'articles',
  prepositions: 'prepositions',
  prepositionsGuide: 'prepositions',
  adverbs: 'adverbs',
  adverbsGuide: 'adverbs',
  conjunctions: 'conjunctions',
  conjunctionsGuide: 'conjunctions',
  encyclopedia: 'encyclopedia',
  encyclopediaEntry: 'encyclopedia',
  encyclopediaScenario: 'encyclopedia',
  encyclopediaGuide: 'encyclopedia',
  verb: 'home',
  saved: 'saved',
}

export default function App() {
  const route = useRoute()
  const appFrameRef = useRef<HTMLDivElement>(null)
  const lastRouteRef = useRef<string | null>(null)
  const previousRouteRef = useRef<Route | null>(null)
  const { saved, toggleSaved } = useSaved()
  const found = route.name === 'verb' ? getVerb(route.inf) : undefined
  const foundAdjective =
    route.name === 'adjective' ? getAdjective(route.adj) : undefined
  const foundNoun = route.name === 'noun' ? getNoun(route.noun) : undefined
  const foundPronoun =
    route.name === 'pronoun'
      ? getPronounCategory(route.pronoun)
      : undefined
  const foundArticle =
    route.name === 'article' ? getArticleCategory(route.article) : undefined
  const foundPreposition =
    route.name === 'preposition' ? getPreposition(route.prep) : undefined
  const foundAdverb =
    route.name === 'adverb' ? getAdverb(route.adv) : undefined
  const foundConjunction =
    route.name === 'conjunction'
      ? getConjunction(route.konj)
      : undefined
  const foundEncyclopediaEntry =
    route.name === 'encyclopediaEntry'
      ? getEncyclopediaEntry(route.entry)
      : undefined
  const foundEncyclopediaScenario =
    route.name === 'encyclopediaScenario'
      ? getEncyclopediaScenario(route.scene)
      : undefined
  const savedVerbs = saved
    .map((inf) => getVerb(inf))
    .filter((verb): verb is Verb => Boolean(verb))
  const currentTab = TAB_BY_ROUTE[route.name] ?? null

  useEffect(() => {
    document.title =
      route.name === 'verb'
        ? `${found?.inf ?? route.inf} — f3i`
        : route.name === 'saved'
          ? 'محفوظاتي — f3i'
          : route.name === 'adjectives'
            ? 'الصفات — f3i'
            : route.name === 'adjective'
              ? `${foundAdjective?.id ?? route.adj} — f3i`
              : route.name === 'nouns'
                ? 'الأسماء — f3i'
                : route.name === 'noun'
                  ? `${foundNoun?.lemma ?? route.noun} — f3i`
                  : route.name === 'pronouns'
                    ? 'الضمائر — f3i'
                    : route.name === 'pronounsGuide'
                      ? 'دليل الضمائر — f3i'
                      : route.name === 'pronoun'
                          ? `${foundPronoun?.ar ?? route.pronoun} — f3i`
                          : route.name === 'prepositions'
                    ? 'حروف الجر — f3i'
                    : route.name === 'prepositionsGuide'
                      ? 'دليل الحروف — f3i'
                      : route.name === 'preposition'
                        ? `${foundPreposition?.lemma ?? route.prep} — f3i`
                        : route.name === 'adverbs'
                          ? 'الظروف — f3i'
                          : route.name === 'adverbsGuide'
                            ? 'دليل الظروف — f3i'
                            : route.name === 'adverb'
                              ? `${foundAdverb?.lemma ?? route.adv} — f3i`
                              : route.name === 'conjunctions'
                                ? 'أدوات الربط — f3i'
                                : route.name === 'conjunctionsGuide'
                                  ? 'دليل الربط — f3i'
                                  : route.name === 'conjunction'
                                    ? `${foundConjunction?.lemma ?? route.konj} — f3i`
                                    : route.name === 'articles'
                                      ? 'الأدوات والمحددات — f3i'
                                      : route.name === 'articlesGuide'
                                        ? 'دليل الأدوات — f3i'
                                        : route.name === 'article'
                                          ? `${foundArticle?.de ?? route.article} — f3i`
                                          : route.name === 'encyclopedia'
                                            ? 'الموسوعة — f3i'
                                            : route.name === 'encyclopediaGuide'
                                              ? 'دليل الأنواع — f3i'
                                              : route.name === 'encyclopediaEntry'
                                                ? `${foundEncyclopediaEntry?.de ?? route.entry} — f3i`
                                                : route.name === 'encyclopediaScenario'
                                                  ? `${foundEncyclopediaScenario?.title ?? route.scene} — f3i`
                                                  : route.name === 'sources'
                                                    ? 'المصادر والمنهج — f3i'
                                                    : 'f3i — مرجع الألمانية اليومية'
  }, [
    route,
    found,
    foundAdjective,
    foundNoun,
    foundPronoun,
    foundArticle,
    foundPreposition,
    foundAdverb,
    foundConjunction,
    foundEncyclopediaEntry,
    foundEncyclopediaScenario,
  ])

  useLayoutEffect(() => {
    const key = JSON.stringify(route)
    if (lastRouteRef.current === key) return
    const previous = previousRouteRef.current
    lastRouteRef.current = key
    previousRouteRef.current = route
    if (!previous) return

    // The dial survives a section change; a keyboard user browsing sections
    // must keep focus on it instead of being thrown to the new heading.
    const active = document.activeElement
    if (active instanceof Element && active.closest('.arc-dial')) return

    // Returning from a detail puts focus back on the card that opened it. Any
    // other navigation lands on the heading of the screen that replaced the
    // old one, so focus never silently falls back to <body>.
    const returnKey = focusKeyForRoute(previous)
    if (returnKey) {
      const card = document.querySelector<HTMLElement>(
        `[data-focus-key="${CSS.escape(returnKey)}"]`,
      )
      if (card) {
        card.focus({ preventScroll: true })
        return
      }
    }

    const screen = document.querySelector<HTMLElement>('.app-frame main')
    if (!screen) return
    const target =
      screen.querySelector<HTMLElement>('.section-title, h1') ?? screen
    target.setAttribute('data-route-focus', '')
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
    target.focus({ preventScroll: true })
  }, [route])

  function openVerb(inf: string) {
    haptic(6)
    go(`/verb/${encodeURIComponent(inf)}`)
  }

  function openAdjective(id: string) {
    haptic(6)
    go(`/adjective/${encodeURIComponent(id)}`)
  }

  function openNoun(id: string) {
    haptic(6)
    go(`/noun/${encodeURIComponent(id)}`)
  }

  function openPronoun(kind: string) {
    haptic(6)
    go(`/pronoun/${encodeURIComponent(kind)}`)
  }

  function openArticle(id: string) {
    haptic(6)
    go(`/article/${encodeURIComponent(id)}`)
  }

  function openPreposition(id: string) {
    haptic(6)
    go(`/preposition/${encodeURIComponent(id)}`)
  }

  function openAdverb(id: string) {
    haptic(6)
    go(`/adverb/${encodeURIComponent(id)}`)
  }

  function openConjunction(id: string) {
    haptic(6)
    go(`/conjunction/${encodeURIComponent(id)}`)
  }

  function openEncyclopediaEntry(id: string) {
    haptic(6)
    go(`/encyclopedia/${encodeURIComponent(id)}`)
  }

  function openEncyclopediaScenario(id: string) {
    haptic(6)
    go(`/encyclopedia/scene/${encodeURIComponent(id)}`)
  }

  return (
    <div className="stage">
      <div className="app-frame" id="app-frame" ref={appFrameRef}>
        <div className="grain" aria-hidden="true" />

        {route.name === 'home' && <Home onOpen={openVerb} />}

        {route.name === 'saved' && (
          <Saved
            verbs={savedVerbs}
            onOpen={openVerb}
            onToggle={(inf) => toggleSaved(inf)}
          />
        )}

        {route.name === 'sources' && <Sources />}

        {route.name === 'encyclopedia' && (
          <Encyclopedia
            onOpenEntry={openEncyclopediaEntry}
            onOpenScenario={openEncyclopediaScenario}
          />
        )}

        {route.name === 'encyclopediaGuide' && <EncyclopediaGuide />}

        {route.name === 'encyclopediaEntry' && foundEncyclopediaEntry && (
          <EncyclopediaDetail
            key={foundEncyclopediaEntry.id}
            entry={foundEncyclopediaEntry}
            onBack={() => goBack('/encyclopedia')}
          />
        )}

        {route.name === 'encyclopediaEntry' && !foundEncyclopediaEntry && (
          <main className="screen screen--missing">
            <div className="missing">
              <span className="empty-mark" aria-hidden="true">
                ؟
              </span>
              <h1>لم نجد هذا المدخل</h1>
              <p>ربما تغيّر الرابط، أو أن المدخل خارج الموسوعة بعد.</p>
              <button
                type="button"
                className="btn btn--ink"
                onClick={() => goBack('/encyclopedia')}
              >
                العودة إلى الموسوعة
              </button>
            </div>
          </main>
        )}

        {route.name === 'encyclopediaScenario' && foundEncyclopediaScenario && (
          <EncyclopediaScenarioDetail
            key={foundEncyclopediaScenario.id}
            scenario={foundEncyclopediaScenario}
            onBack={() => goBack('/encyclopedia')}
          />
        )}

        {route.name === 'encyclopediaScenario' && !foundEncyclopediaScenario && (
          <main className="screen screen--missing">
            <div className="missing">
              <span className="empty-mark" aria-hidden="true">
                ؟
              </span>
              <h1>لم نجد هذا الموقف</h1>
              <p>ربما تغيّر الرابط، أو أن الموقف خارج الموسوعة بعد.</p>
              <button
                type="button"
                className="btn btn--ink"
                onClick={() => goBack('/encyclopedia')}
              >
                العودة إلى المواقف
              </button>
            </div>
          </main>
        )}

        {route.name === 'adjectives' && (
          <Adjectives onOpen={openAdjective} />
        )}

        {route.name === 'adjective' && foundAdjective && (
          <AdjectiveDetail
            key={foundAdjective.id}
            adjective={foundAdjective}
            onBack={() => goBack('/adjectives')}
          />
        )}

        {route.name === 'nouns' && <Nouns onOpen={openNoun} />}

        {route.name === 'noun' && foundNoun && (
          <NounDetail
            key={foundNoun.id}
            noun={foundNoun}
            onBack={() => goBack('/nouns')}
          />
        )}

        {route.name === 'pronouns' && (
          <Pronomen onOpen={openPronoun} />
        )}

        {route.name === 'pronounsGuide' && (
          <PronomenGuide
            onBack={() => goBack('/pronouns')}
            onOpen={openPronoun}
          />
        )}

        {route.name === 'articles' && <Artikel onOpen={openArticle} />}

        {route.name === 'articlesGuide' && <ArtikelGuide />}

        {route.name === 'article' && foundArticle && (
          <ArtikelDetail
            key={foundArticle.id}
            category={foundArticle}
            onBack={() => goBack('/articles')}
          />
        )}

        {route.name === 'pronoun' && foundPronoun && (
          <PronomenDetail
            key={foundPronoun.id}
            category={foundPronoun}
            onBack={() => goBack('/pronouns')}
          />
        )}

        {route.name === 'article' && !foundArticle && (
          <main className="screen screen--missing">
            <div className="missing">
              <span className="empty-mark" aria-hidden="true">
                ؟
              </span>
              <h1>لم نجد هذه العائلة</h1>
              <p>ربما تغيّر الرابط، أو أن العائلة خارج المرجع بعد.</p>
              <button
                type="button"
                className="btn btn--ink"
                onClick={() => goBack('/articles')}
              >
                العودة إلى الأدوات
              </button>
            </div>
          </main>
        )}

        {route.name === 'pronoun' && !foundPronoun && (
          <main className="screen screen--missing">
            <div className="missing">
              <span className="empty-mark" aria-hidden="true">
                ؟
              </span>
              <h1>لم نجد هذه العائلة</h1>
              <p>ربما تغيّر الرابط، أو أن العائلة خارج المرجع بعد.</p>
              <button
                type="button"
                className="btn btn--ink"
                onClick={() => goBack('/pronouns')}
              >
                العودة إلى الضمائر
              </button>
            </div>
          </main>
        )}

        {route.name === 'prepositions' && (
          <Prepositions onOpen={openPreposition} />
        )}

        {route.name === 'prepositionsGuide' && (
          <PrepositionGuide
            onBack={() => goBack('/prepositions')}
            onOpen={openPreposition}
          />
        )}

        {route.name === 'preposition' && foundPreposition && (
          <PrepositionDetail
            key={foundPreposition.id}
            prep={foundPreposition}
            onBack={() => goBack('/prepositions')}
          />
        )}

        {route.name === 'adverbs' && (
          <Adverbs onOpen={openAdverb} />
        )}

        {route.name === 'adverbsGuide' && (
          <AdverbGuide
            onBack={() => goBack('/adverbs')}
            onOpen={openAdverb}
          />
        )}

        {route.name === 'adverb' && foundAdverb && (
          <AdverbDetail
            key={foundAdverb.id}
            adverb={foundAdverb}
            onBack={() => goBack('/adverbs')}
          />
        )}

        {route.name === 'conjunctions' && (
          <Konjunktionen onOpen={openConjunction} />
        )}

        {route.name === 'conjunctionsGuide' && (
          <KonjunktionGuide
            onBack={() => goBack('/conjunctions')}
            onOpen={openConjunction}
          />
        )}

        {route.name === 'conjunction' && foundConjunction && (
          <KonjunktionDetail
            key={foundConjunction.id}
            conjunction={foundConjunction}
            onBack={() => goBack('/conjunctions')}
          />
        )}

        {route.name === 'preposition' && !foundPreposition && (
          <main className="screen screen--missing">
            <div className="missing">
              <span className="empty-mark" aria-hidden="true">
                ؟
              </span>
              <h1>لم نجد هذا الحرف</h1>
              <p>ربما تغيّر الرابط، أو أن الحرف خارج f3i بعد.</p>
              <button
                type="button"
                className="btn btn--ink"
                onClick={() => goBack('/prepositions')}
              >
                العودة إلى حروف الجر
              </button>
            </div>
          </main>
        )}

        {route.name === 'adverb' && !foundAdverb && (
          <main className="screen screen--missing">
            <div className="missing">
              <span className="empty-mark" aria-hidden="true">
                ؟
              </span>
              <h1>لم نجد هذا الظرف</h1>
              <p>ربما تغيّر الرابط، أو أن الظرف خارج f3i بعد.</p>
              <button
                type="button"
                className="btn btn--ink"
                onClick={() => goBack('/adverbs')}
              >
                العودة إلى الظروف
              </button>
            </div>
          </main>
        )}

        {route.name === 'conjunction' && !foundConjunction && (
          <main className="screen screen--missing">
            <div className="missing">
              <span className="empty-mark" aria-hidden="true">
                ؟
              </span>
              <h1>لم نجد هذه الأداة</h1>
              <p>ربما تغيّر الرابط، أو أن الأداة خارج المرجع بعد.</p>
              <button
                type="button"
                className="btn btn--ink"
                onClick={() => goBack('/conjunctions')}
              >
                العودة إلى أدوات الربط
              </button>
            </div>
          </main>
        )}

        {route.name === 'noun' && !foundNoun && (
          <main className="screen screen--missing">
            <div className="missing">
              <span className="empty-mark" aria-hidden="true">
                ؟
              </span>
              <h1>لم نجد هذا الاسم</h1>
              <p>ربما تغيّر الرابط، أو أن الاسم خارج f3i بعد.</p>
              <button
                type="button"
                className="btn btn--ink"
                onClick={() => goBack('/nouns')}
              >
                العودة إلى الأسماء
              </button>
            </div>
          </main>
        )}

        {route.name === 'adjective' && !foundAdjective && (
          <main className="screen screen--missing">
            <div className="missing">
              <span className="empty-mark" aria-hidden="true">
                ؟
              </span>
              <h1>لم نجد هذه الصفة</h1>
              <p>ربما تغيّر الرابط، أو أن الصفة خارج f3i بعد.</p>
              <button
                type="button"
                className="btn btn--ink"
                onClick={() => goBack('/adjectives')}
              >
                العودة إلى الصفات
              </button>
            </div>
          </main>
        )}

        {route.name === 'verb' && found && (
          <VerbDetail
            key={found.inf}
            verb={found}
            saved={saved.includes(found.inf)}
            onToggleSaved={() => toggleSaved(found.inf)}
            onBack={() => goBack('/')}
          />
        )}

        {route.name === 'verb' && !found && (
          <main className="screen screen--missing">
            <div className="missing">
              <span className="empty-mark" aria-hidden="true">
                ؟
              </span>
              <h1>لم نجد هذا الفعل</h1>
              <p>ربما تغيّر الرابط، أو أن الفعل خارج f3i بعد.</p>
              <button
                type="button"
                className="btn btn--ink"
                onClick={() => goBack('/')}
              >
                العودة إلى الأفعال
              </button>
            </div>
          </main>
        )}

        {currentTab && (
          <ArcDial current={currentTab} savedCount={saved.length} />
        )}
      </div>

      <p className="stage-caption" aria-hidden="true">
        f3i · تجربة مصممة للهاتف
      </p>

      {introRequested() && (
        <Suspense fallback={null}>
          <StartupExperience appFrameRef={appFrameRef} />
        </Suspense>
      )}
    </div>
  )
}
