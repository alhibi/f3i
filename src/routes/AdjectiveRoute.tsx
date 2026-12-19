import { getAdjective } from '../data/adjectives'
import { goBack } from '../lib/route'
import { useDocumentTitle } from '../lib/title'
import { MissingScreen } from '../components/MissingScreen'
import { AdjectiveDetail } from '../screens/AdjectiveDetail'

export default function AdjectiveRoute({ id }: { id: string }) {
  const adjective = getAdjective(id)
  useDocumentTitle(
    adjective ? `${adjective.id} — K3` : 'لم نجد هذه الصفة — K3',
  )
  if (!adjective) {
    return (
      <MissingScreen
        title="لم نجد هذه الصفة"
        text="ربما تغيّر الرابط، أو أن الصفة خارج المرجع بعد."
        cta="العودة إلى الصفات"
        fallback="/adjectives"
      />
    )
  }
  return (
    <AdjectiveDetail
      key={adjective.id}
      adjective={adjective}
      onBack={() => goBack('/adjectives')}
    />
  )
}
