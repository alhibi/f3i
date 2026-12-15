import { Encyclopedia } from '../screens/Encyclopedia'
import { EncyclopediaGuide } from '../screens/EncyclopediaGuide'
import {
  openEncyclopediaEntry,
  openEncyclopediaScenario,
} from '../lib/navigate'

export default function EncyclopediaRoute({
  guide = false,
}: {
  guide?: boolean
}) {
  if (guide) return <EncyclopediaGuide />
  return (
    <Encyclopedia
      onOpenEntry={openEncyclopediaEntry}
      onOpenScenario={openEncyclopediaScenario}
    />
  )
}
