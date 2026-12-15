import { Prepositions } from '../screens/Prepositions'
import { PrepositionGuide } from '../screens/PrepositionGuide'
import { openPreposition } from '../lib/navigate'
import { goBack } from '../lib/route'

export default function PrepositionsRoute({
  guide = false,
}: {
  guide?: boolean
}) {
  if (guide) {
    return (
      <PrepositionGuide
        onBack={() => goBack('/prepositions')}
        onOpen={openPreposition}
      />
    )
  }
  return <Prepositions onOpen={openPreposition} />
}
