import { getVerb } from '../data/verbs'
import { goBack } from '../lib/route'
import { useSaved } from '../lib/storage'
import { useDocumentTitle } from '../lib/title'
import { MissingScreen } from '../components/MissingScreen'
import { VerbDetail } from '../screens/VerbDetail'

export default function VerbRoute({ id }: { id: string }) {
  const verb = getVerb(id)
  const { saved, toggleSaved } = useSaved()
  useDocumentTitle(verb ? `${verb.inf} — f3i` : 'لم نجد هذا الفعل — f3i')
  if (!verb) {
    return (
      <MissingScreen
        title="لم نجد هذا الفعل"
        text="ربما تغيّر الرابط، أو أن الفعل خارج f3i بعد."
        cta="العودة إلى الأفعال"
        fallback="/"
      />
    )
  }
  return (
    <VerbDetail
      key={verb.inf}
      verb={verb}
      saved={saved.some((item) => item.kind === 'verb' && item.id === verb.inf)}
      onToggleSaved={() => toggleSaved('verb', verb.inf)}
      onBack={() => goBack('/')}
    />
  )
}
