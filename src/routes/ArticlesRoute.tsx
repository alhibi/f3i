import { Artikel } from '../screens/Artikel'
import { ArtikelGuide } from '../screens/ArtikelGuide'
import { openArticle } from '../lib/navigate'

export default function ArticlesRoute({ guide = false }: { guide?: boolean }) {
  if (guide) return <ArtikelGuide />
  return <Artikel onOpen={openArticle} />
}
