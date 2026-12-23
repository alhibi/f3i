import { getVerb } from '../data/verbs'
import { goBack } from '../lib/route'
import { useSaved } from '../lib/storage'
import { useDocumentTitle } from '../lib/title'
import { MissingScreen } from '../components/MissingScreen'
import { VerbDetail } from '../screens/VerbDetail'

export default function VerbRoute({ id }: { id: string }) {
  const verb = getVerb(id)
  const { saved, toggleSaved, persistence, retryPersist } = useSaved()
  useDocumentTitle(verb ? `${verb.inf} — K3` : 'لم نجد هذا الفعل — K3')
  if (!verb) {
    return (
      <MissingScreen
        title="لم نجد هذا الفعل"
        text="ربما تغيّر الرابط، أو أن الفعل خارج المرجع بعد."
        cta="العودة إلى الأفعال"
        fallback="/verbs"
      />
    )
  }
  return (
    <VerbDetail
      key={verb.inf}
      verb={verb}
      saved={saved.some((item) => item.kind === 'verb' && item.id === verb.inf)}
      savedPersistence={persistence}
      onToggleSaved={() => toggleSaved('verb', verb.inf)}
      onRetryPersist={retryPersist}
      onBack={() => goBack('/verbs')}
    />
  )
}
