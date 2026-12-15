import { Nouns } from '../screens/Nouns'
import { openNoun } from '../lib/navigate'

export default function NounsRoute() {
  return <Nouns onOpen={openNoun} />
}
