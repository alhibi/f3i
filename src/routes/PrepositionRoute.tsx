import { getPreposition } from '../data/prepositions'
import { goBack } from '../lib/route'
import { useDocumentTitle } from '../lib/title'
import { MissingScreen } from '../components/MissingScreen'
import { PrepositionDetail } from '../screens/PrepositionDetail'

export default function PrepositionRoute({ id }: { id: string }) {
  const prep = getPreposition(id)
  useDocumentTitle(prep ? `${prep.lemma} — f3i` : 'لم نجد هذا الحرف — f3i')
  if (!prep) {
    return (
      <MissingScreen
        title="لم نجد هذا الحرف"
        text="ربما تغيّر الرابط، أو أن الحرف خارج f3i بعد."
        cta="العودة إلى حروف الجر"
        fallback="/prepositions"
      />
    )
  }
  return (
    <PrepositionDetail
      key={prep.id}
      prep={prep}
      onBack={() => goBack('/prepositions')}
    />
  )
}
