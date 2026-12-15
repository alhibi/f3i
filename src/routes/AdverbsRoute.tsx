import { Adverbs } from '../screens/Adverbs'
import { AdverbGuide } from '../screens/AdverbGuide'
import { openAdverb } from '../lib/navigate'
import { goBack } from '../lib/route'

export default function AdverbsRoute({ guide = false }: { guide?: boolean }) {
  if (guide) {
    return (
      <AdverbGuide onBack={() => goBack('/adverbs')} onOpen={openAdverb} />
    )
  }
  return <Adverbs onOpen={openAdverb} />
}
