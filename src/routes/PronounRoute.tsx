import { getPronounCategory } from '../data/pronouns'
import { goBack } from '../lib/route'
import { useDocumentTitle } from '../lib/title'
import { MissingScreen } from '../components/MissingScreen'
import { PronomenDetail } from '../screens/PronomenDetail'

export default function PronounRoute({ id }: { id: string }) {
  const category = getPronounCategory(id)
  useDocumentTitle(
    category ? `${category.ar} — f3i` : 'لم نجد هذه العائلة — f3i',
  )
  if (!category) {
    return (
      <MissingScreen
        title="لم نجد هذه العائلة"
        text="ربما تغيّر الرابط، أو أن العائلة خارج المرجع بعد."
        cta="العودة إلى الضمائر"
        fallback="/pronouns"
      />
    )
  }
  return (
    <PronomenDetail
      key={category.id}
      category={category}
      onBack={() => goBack('/pronouns')}
    />
  )
}
