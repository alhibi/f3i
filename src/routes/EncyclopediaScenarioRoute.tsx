import { getEncyclopediaScenario } from '../data/encyclopedia'
import { goBack } from '../lib/route'
import { useDocumentTitle } from '../lib/title'
import { MissingScreen } from '../components/MissingScreen'
import { EncyclopediaScenarioDetail } from '../screens/EncyclopediaScenarioDetail'

export default function EncyclopediaScenarioRoute({ id }: { id: string }) {
  const scenario = getEncyclopediaScenario(id)
  useDocumentTitle(
    scenario ? `${scenario.title} — K3` : 'لم نجد هذا الموقف — K3',
  )
  if (!scenario) {
    return (
      <MissingScreen
        title="لم نجد هذا الموقف"
        text="ربما تغيّر الرابط، أو أن الموقف خارج الموسوعة بعد."
        cta="العودة إلى المواقف"
        fallback="/encyclopedia"
      />
    )
  }
  return (
    <EncyclopediaScenarioDetail
      key={scenario.id}
      scenario={scenario}
      onBack={() => goBack('/encyclopedia')}
    />
  )
}
