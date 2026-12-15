import { Konjunktionen } from '../screens/Konjunktionen'
import { KonjunktionGuide } from '../screens/KonjunktionGuide'
import { openConjunction } from '../lib/navigate'
import { goBack } from '../lib/route'

export default function ConjunctionsRoute({
  guide = false,
}: {
  guide?: boolean
}) {
  if (guide) {
    return (
      <KonjunktionGuide
        onBack={() => goBack('/conjunctions')}
        onOpen={openConjunction}
      />
    )
  }
  return <Konjunktionen onOpen={openConjunction} />
}
