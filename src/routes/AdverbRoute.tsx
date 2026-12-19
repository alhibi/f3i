import { getAdverb } from '../data/adverbs'
import { goBack } from '../lib/route'
import { useDocumentTitle } from '../lib/title'
import { MissingScreen } from '../components/MissingScreen'
import { AdverbDetail } from '../screens/AdverbDetail'

export default function AdverbRoute({ id }: { id: string }) {
  const adverb = getAdverb(id)
  useDocumentTitle(adverb ? `${adverb.lemma} — K3` : 'لم نجد هذا الظرف — K3')
  if (!adverb) {
    return (
      <MissingScreen
        title="لم نجد هذا الظرف"
        text="ربما تغيّر الرابط، أو أن الظرف خارج المرجع بعد."
        cta="العودة إلى الظروف"
        fallback="/adverbs"
      />
    )
  }
  return (
    <AdverbDetail
      key={adverb.id}
      adverb={adverb}
      onBack={() => goBack('/adverbs')}
    />
  )
}
