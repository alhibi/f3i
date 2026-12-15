import { Home } from '../screens/Home'
import { openVerb } from '../lib/navigate'

export default function HomeRoute() {
  return <Home onOpen={openVerb} />
}
