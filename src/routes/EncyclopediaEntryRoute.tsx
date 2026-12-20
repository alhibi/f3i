import { useEffect, useState } from 'react'
import { canonicalEncyclopediaId } from '../data/encyclopediaAliases'
import { loadEncyclopediaEntry } from '../data/encyclopediaDetails'
import { getEntryCard } from '../lib/encyclopediaIndex'
import type { EncyclopediaEntry } from '../lib/encyclopediaTypes'
import { goBack } from '../lib/route'
import { useDocumentTitle } from '../lib/title'
import { LoadErrorScreen, MissingScreen } from '../components/MissingScreen'
import { EncyclopediaDetail } from '../screens/EncyclopediaDetail'

type LoadState = {
  id: string
  status: 'loading' | 'ready' | 'missing' | 'error'
  entry: EncyclopediaEntry | null
}

export default function EncyclopediaEntryRoute({ id }: { id: string }) {
  const canonicalId = canonicalEncyclopediaId(id)
  const card = getEntryCard(canonicalId)
  const [attempt, setAttempt] = useState(0)
  const [state, setState] = useState<LoadState>(() => ({
    id: canonicalId,
    status: card ? 'loading' : 'missing',
    entry: null,
  }))

  useEffect(() => {
    if (!card) return
    let cancelled = false
    loadEncyclopediaEntry(card.type, canonicalId)
      .then((loaded) => {
        if (cancelled) return
        setState({
          id: canonicalId,
          status: loaded ? 'ready' : 'missing',
          entry: loaded ?? null,
        })
      })
      .catch(() => {
        if (!cancelled) {
          setState({ id: canonicalId, status: 'error', entry: null })
        }
      })
    return () => {
      cancelled = true
    }
  }, [card, canonicalId, attempt])

  const current = state.id === canonicalId ? state : null
  const entry = current?.status === 'ready' ? current.entry : null
  const missing = !card || current?.status === 'missing'
  const failed = card && current?.status === 'error'

  function retry() {
    setState({ id: canonicalId, status: 'loading', entry: null })
    setAttempt((value) => value + 1)
  }

  useDocumentTitle(
    entry
      ? `${entry.de} — K3`
      : card
        ? `${card.de} — K3`
        : 'لم نجد هذا المدخل — K3',
  )

  if (failed) {
    return (
      <LoadErrorScreen
        title="تعذّر فتح هذا المدخل"
        text="لم يكتمل تحميل المدخل. تحقق من الاتصال ثم أعد المحاولة."
        retry={retry}
        cta="العودة إلى الموسوعة"
        fallback="/encyclopedia"
      />
    )
  }

  if (missing) {
    return (
      <MissingScreen
        title="لم نجد هذا المدخل"
        text="ربما تغيّر الرابط، أو أن المدخل خارج الموسوعة بعد."
        cta="العودة إلى الموسوعة"
        fallback="/encyclopedia"
      />
    )
  }

  if (!entry) {
    return (
      <main className="screen screen--detail">
        <div className="detail-scroll">
          <p className="detail-loading" role="status">
            جارٍ فتح المدخل…
          </p>
        </div>
      </main>
    )
  }

  return (
    <EncyclopediaDetail
      key={entry.id}
      entry={entry}
      onBack={() => goBack('/encyclopedia')}
    />
  )
}
