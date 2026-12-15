import { Adjectives } from '../screens/Adjectives'
import { openAdjective } from '../lib/navigate'

export default function AdjectivesRoute() {
  return <Adjectives onOpen={openAdjective} />
}
