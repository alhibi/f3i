import { useEffect, useState } from 'react'
import { loadEncyclopediaScenario } from '../data/encyclopediaDetails'
import { getScenarioCard } from '../lib/encyclopediaIndex'
import type { EncyclopediaScenario } from '../lib/encyclopediaTypes'
import { goBack } from '../lib/route'
import { useDocumentTitle } from '../lib/title'
import { LoadErrorScreen, MissingScreen } from '../components/MissingScreen'
import { EncyclopediaScenarioDetail } from '../screens/EncyclopediaScenarioDetail'

type LoadState = {
  id: string
  status: 'loading' | 'ready' | 'missing' | 'error'
  scenario: EncyclopediaScenario | null
}

export default function EncyclopediaScenarioRoute({ id }: { id: string }) {
  const card = getScenarioCard(id)
  const [attempt, setAttempt] = useState(0)
  const [state, setState] = useState<LoadState>(() => ({
    id,
    status: card ? 'loading' : 'missing',
    scenario: null,
  }))

  useEffect(() => {
    if (!card) return
    let cancelled = false
    loadEncyclopediaScenario(id)
      .then((loaded) => {
        if (cancelled) return
        setState({
          id,
          status: loaded ? 'ready' : 'missing',
          scenario: loaded ?? null,
        })
      })
      .catch(() => {
        if (!cancelled) setState({ id, status: 'error', scenario: null })
      })
    return () => {
      cancelled = true
    }
  }, [card, id, attempt])

  const current = state.id === id ? state : null
  const scenario = current?.status === 'ready' ? current.scenario : null
  const missing = !card || current?.status === 'missing'
  const failed = card && current?.status === 'error'

  function retry() {
    setState({ id, status: 'loading', scenario: null })
    setAttempt((value) => value + 1)
  }

  useDocumentTitle(
    scenario
      ? `${scenario.title} — K3`
      : card
        ? `${card.title} — K3`
        : 'لم نجد هذا الموقف — K3',
  )

  if (failed) {
    return (
      <LoadErrorScreen
        title="تعذّر فتح هذا الموقف"
        text="لم يكتمل تحميل الموقف. تحقق من الاتصال ثم أعد المحاولة."
        retry={retry}
        cta="العودة إلى المواقف"
        fallback="/encyclopedia"
      />
    )
  }

  if (missing) {
    return (
      <MissingScreen
        title="لم نجد هذا الموقف"
        text="ربما تغيّر الرابط، أو أن الموقف خارج الموسوعة بعد."
        cta="العودة إلى المواقف"
        fallback="/encyclopedia"
      />
    )
  }

  if (!scenario) {
    return (
      <main className="screen screen--detail">
        <div className="detail-scroll">
          <p className="detail-loading" role="status">
            جارٍ فتح الموقف…
          </p>
        </div>
      </main>
    )
  }

  return (
    <EncyclopediaScenarioDetail
      key={scenario.id}
      scenario={scenario}
      onBack={() => goBack('/encyclopedia')}
    />
  )
}
