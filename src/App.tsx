import { Suspense, lazy, useEffect, useLayoutEffect, useRef } from 'react'
import {
  focusKeyForRoute,
  useRoute,
  type Route,
} from './lib/route'
import { useSaved } from './lib/storage'
import { sectionTitle } from './lib/title'
import { ArcDial, type TabId } from './components/ArcDial'

// Every section ships as its own chunk with its own data. A first visit to
// Today downloads only that screen and the shell; the verb shelf, the
// encyclopedia, the startup scene and the remaining shelves arrive on demand.
const TodayRoute = lazy(() => import('./routes/TodayRoute'))
const PolyglotRoute = lazy(() => import('./routes/PolyglotRoute'))
const HomeRoute = lazy(() => import('./routes/HomeRoute'))
const SavedRoute = lazy(() => import('./routes/SavedRoute'))
const SourcesRoute = lazy(() => import('./routes/SourcesRoute'))
const AdjectivesRoute = lazy(() => import('./routes/AdjectivesRoute'))
const AdjectiveRoute = lazy(() => import('./routes/AdjectiveRoute'))
const NounsRoute = lazy(() => import('./routes/NounsRoute'))
const NounRoute = lazy(() => import('./routes/NounRoute'))
const PronounsRoute = lazy(() => import('./routes/PronounsRoute'))
const PronounRoute = lazy(() => import('./routes/PronounRoute'))
const ArticlesRoute = lazy(() => import('./routes/ArticlesRoute'))
const ArticleRoute = lazy(() => import('./routes/ArticleRoute'))
const PrepositionsRoute = lazy(() => import('./routes/PrepositionsRoute'))
const PrepositionRoute = lazy(() => import('./routes/PrepositionRoute'))
const AdverbsRoute = lazy(() => import('./routes/AdverbsRoute'))
const AdverbRoute = lazy(() => import('./routes/AdverbRoute'))
const ConjunctionsRoute = lazy(() => import('./routes/ConjunctionsRoute'))
const ConjunctionRoute = lazy(() => import('./routes/ConjunctionRoute'))
const VerbRoute = lazy(() => import('./routes/VerbRoute'))
const EncyclopediaRoute = lazy(() => import('./routes/EncyclopediaRoute'))
const EncyclopediaEntryRoute = lazy(
  () => import('./routes/EncyclopediaEntryRoute'),
)
const EncyclopediaScenarioRoute = lazy(
  () => import('./routes/EncyclopediaScenarioRoute'),
)
const WorldRoute = lazy(() => import('./routes/WorldRoute'))

// The entrance scene (GSAP + the inline vector signature) is loaded on
// demand, so a returning visit never downloads a scene it will not see.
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
  today: 'today',
  polyglot: 'polyglot',
  verbs: 'verbs',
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
  world: 'world',
  verb: 'verbs',
  saved: 'saved',
}

function routeScreen(route: Route) {
  switch (route.name) {
    case 'today':
      return <TodayRoute />
    case 'polyglot':
      return <PolyglotRoute />
    case 'verbs':
      return <HomeRoute />
    case 'saved':
      return <SavedRoute />
    case 'sources':
      return <SourcesRoute />
    case 'adjectives':
      return <AdjectivesRoute />
    case 'adjective':
      return <AdjectiveRoute id={route.adj} />
    case 'nouns':
      return <NounsRoute />
    case 'noun':
      return <NounRoute id={route.noun} />
    case 'pronouns':
      return <PronounsRoute />
    case 'pronounsGuide':
      return <PronounsRoute guide />
    case 'pronoun':
      return <PronounRoute id={route.pronoun} />
    case 'articles':
      return <ArticlesRoute />
    case 'articlesGuide':
      return <ArticlesRoute guide />
    case 'article':
      return <ArticleRoute id={route.article} />
    case 'prepositions':
      return <PrepositionsRoute />
    case 'prepositionsGuide':
      return <PrepositionsRoute guide />
    case 'preposition':
      return <PrepositionRoute id={route.prep} />
    case 'adverbs':
      return <AdverbsRoute />
    case 'adverbsGuide':
      return <AdverbsRoute guide />
    case 'adverb':
      return <AdverbRoute id={route.adv} />
    case 'conjunctions':
      return <ConjunctionsRoute />
    case 'conjunctionsGuide':
      return <ConjunctionsRoute guide />
    case 'conjunction':
      return <ConjunctionRoute id={route.konj} />
    case 'verb':
      return <VerbRoute id={route.inf} />
    case 'encyclopedia':
      return <EncyclopediaRoute />
    case 'encyclopediaGuide':
      return <EncyclopediaRoute guide />
    case 'encyclopediaEntry':
      return <EncyclopediaEntryRoute id={route.entry} />
    case 'encyclopediaScenario':
      return <EncyclopediaScenarioRoute id={route.scene} />
    case 'world':
      return <WorldRoute />
  }
}

/**
 * Runs inside the Suspense boundary, after the route screen has mounted. A
 * lazy chunk that is still loading therefore cannot leave focus on <body>:
 * the effect waits for the real screen and then restores the card or heading.
 */
function RouteFocus({
  route,
  lastRouteRef,
  previousRouteRef,
}: {
  route: Route
  lastRouteRef: { current: string | null }
  previousRouteRef: { current: Route | null }
}) {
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
  }, [route, lastRouteRef, previousRouteRef])

  return null
}

export default function App() {
  const route = useRoute()
  const appFrameRef = useRef<HTMLDivElement>(null)
  const lastRouteRef = useRef<string | null>(null)
  const previousRouteRef = useRef<Route | null>(null)
  const { saved } = useSaved()
  const currentTab = TAB_BY_ROUTE[route.name] ?? null

  useEffect(() => {
    const title = sectionTitle(route)
    if (title) document.title = title
  }, [route])

  return (
    <div className="stage">
      <div className="app-frame" id="app-frame" ref={appFrameRef}>
        <div className="grain" aria-hidden="true" />

        <Suspense
          fallback={
            <main className="screen screen--loading" aria-busy="true">
              <span className="sr-only">جارٍ التحميل…</span>
            </main>
          }
        >
          {routeScreen(route)}
          <RouteFocus
            route={route}
            lastRouteRef={lastRouteRef}
            previousRouteRef={previousRouteRef}
          />
        </Suspense>

        {currentTab && (
          <ArcDial current={currentTab} savedCount={saved.length} />
        )}
      </div>

      <p className="stage-caption" aria-hidden="true">
        K3 · تجربة مصممة للهاتف
      </p>

      {introRequested() && (
        <Suspense fallback={null}>
          <StartupExperience appFrameRef={appFrameRef} />
        </Suspense>
      )}
    </div>
  )
}
