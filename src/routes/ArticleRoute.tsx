import { getArticleCategory } from '../data/articles'
import { goBack } from '../lib/route'
import { useDocumentTitle } from '../lib/title'
import { MissingScreen } from '../components/MissingScreen'
import { ArtikelDetail } from '../screens/ArtikelDetail'

export default function ArticleRoute({ id }: { id: string }) {
  const category = getArticleCategory(id)
  useDocumentTitle(
    category ? `${category.de} — f3i` : 'لم نجد هذه العائلة — f3i',
  )
  if (!category) {
    return (
      <MissingScreen
        title="لم نجد هذه العائلة"
        text="ربما تغيّر الرابط، أو أن العائلة خارج المرجع بعد."
        cta="العودة إلى الأدوات"
        fallback="/articles"
      />
    )
  }
  return (
    <ArtikelDetail
      key={category.id}
      category={category}
      onBack={() => goBack('/articles')}
    />
  )
}
