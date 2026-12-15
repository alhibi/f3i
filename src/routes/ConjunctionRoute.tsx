import { getConjunction } from '../data/conjunctions'
import { goBack } from '../lib/route'
import { useDocumentTitle } from '../lib/title'
import { MissingScreen } from '../components/MissingScreen'
import { KonjunktionDetail } from '../screens/KonjunktionDetail'

export default function ConjunctionRoute({ id }: { id: string }) {
  const conjunction = getConjunction(id)
  useDocumentTitle(
    conjunction ? `${conjunction.lemma} — f3i` : 'لم نجد هذه الأداة — f3i',
  )
  if (!conjunction) {
    return (
      <MissingScreen
        title="لم نجد هذه الأداة"
        text="ربما تغيّر الرابط، أو أن الأداة خارج المرجع بعد."
        cta="العودة إلى أدوات الربط"
        fallback="/conjunctions"
      />
    )
  }
  return (
    <KonjunktionDetail
      key={conjunction.id}
      conjunction={conjunction}
      onBack={() => goBack('/conjunctions')}
    />
  )
}
