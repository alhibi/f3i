import { getEncyclopediaEntry } from '../data/encyclopedia'
import { goBack } from '../lib/route'
import { useDocumentTitle } from '../lib/title'
import { MissingScreen } from '../components/MissingScreen'
import { EncyclopediaDetail } from '../screens/EncyclopediaDetail'

export default function EncyclopediaEntryRoute({ id }: { id: string }) {
  const entry = getEncyclopediaEntry(id)
  useDocumentTitle(entry ? `${entry.de} — f3i` : 'لم نجد هذا المدخل — f3i')
  if (!entry) {
    return (
      <MissingScreen
        title="لم نجد هذا المدخل"
        text="ربما تغيّر الرابط، أو أن المدخل خارج الموسوعة بعد."
        cta="العودة إلى الموسوعة"
        fallback="/encyclopedia"
      />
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
