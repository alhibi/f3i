import { Pronomen } from '../screens/Pronomen'
import { PronomenGuide } from '../screens/PronomenGuide'
import { openPronoun } from '../lib/navigate'
import { goBack } from '../lib/route'

export default function PronounsRoute({ guide = false }: { guide?: boolean }) {
  if (guide) {
    return (
      <PronomenGuide
        onBack={() => goBack('/pronouns')}
        onOpen={openPronoun}
      />
    )
  }
  return <Pronomen onOpen={openPronoun} />
}
