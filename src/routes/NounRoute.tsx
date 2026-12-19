import { getNoun } from '../data/nouns'
import { goBack } from '../lib/route'
import { useDocumentTitle } from '../lib/title'
import { MissingScreen } from '../components/MissingScreen'
import { NounDetail } from '../screens/NounDetail'

export default function NounRoute({ id }: { id: string }) {
  const noun = getNoun(id)
  useDocumentTitle(noun ? `${noun.lemma} — K3` : 'لم نجد هذا الاسم — K3')
  if (!noun) {
    return (
      <MissingScreen
        title="لم نجد هذا الاسم"
        text="ربما تغيّر الرابط، أو أن الاسم خارج المرجع بعد."
        cta="العودة إلى الأسماء"
        fallback="/nouns"
      />
    )
  }
  return (
    <NounDetail
      key={noun.id}
      noun={noun}
      onBack={() => goBack('/nouns')}
    />
  )
}
