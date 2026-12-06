import {
  CONTRACTIONS,
  PREPOSITIONS,
  REKTION_TEASER,
} from '../data/prepositions'
import type { PrepGovernment } from '../lib/prepTypes'
import { exampleCount } from '../lib/prepositions'
import { num } from '../lib/text'
import { ChevronLeftIcon, ChevronRightIcon } from '../components/Icons'
import { TabBar } from '../components/TabBar'

const KIND_CLASS: Record<PrepGovernment['kind'], string> = {
  فعل: 'verb',
  اسم: 'noun',
  صفة: 'adj',
  تركيب: 'pattern',
}

const TOTAL_EXAMPLES = PREPOSITIONS.reduce(
  (total, prep) => total + exampleCount(prep),
  0,
)
const TOTAL_SENSES = PREPOSITIONS.reduce(
  (total, prep) => total + prep.senses.length,
  0,
)
const TOTAL_GOVERNMENT = PREPOSITIONS.reduce(
  (total, prep) => total + prep.government.length,
  0,
)

type Props = {
  savedCount: number
  onBack: () => void
  onOpen: (id: string) => void
}

export function PrepositionGuide({ savedCount, onBack, onOpen }: Props) {
  return (
    <main className="screen screen--detail screen--guide">
      <div className="detail-scroll">
        <header className="appbar">
          <button
            type="button"
            className="icon-btn appbar-back"
            onClick={onBack}
            aria-label="رجوع إلى حروف الجر"
          >
            <ChevronRightIcon size={21} />
          </button>
          <span className="appbar-title">دليل الحروف</span>
          <div className="appbar-actions" />
        </header>

        <section className="guide-hero">
          <span className="eyebrow">دليل القسم</span>
          <h1 className="guide-title">الحروف: الحالة أولًا</h1>
          <p className="guide-lede">
            الحروف مرتّبة بحسب ما تحكمه، لا بحسب ترجمة عربية. هنا الشرح الكامل:
            السؤال الذي يغيّر الحالة، وما يفرضه الفعل أو الاسم أو الصفة،
            والاختصارات التي تحمل الحالة معها.
          </p>
        </section>

        <div className="guide-body">
          <section className="prep-question" aria-labelledby="prep-question-title">
            <span className="prep-q-eyebrow">Wechselpräpositionen</span>
            <h2 className="prep-q-title" id="prep-question-title">
              أين؟ أم إلى أين؟
            </h2>
            <p className="prep-q-lede">
              لا تسأل عن ترجمة الحرف، بل عن العلاقة: موقع ثابت أم حركة إلى هدف؟
              السؤال هو الذي يغيّر الحالة.
            </p>
            <div className="prep-q-pair">
              <div className="prep-q-side is-wo">
                <span className="prep-q-tag">Wo؟</span>
                <b>Dativ</b>
                <p className="prep-q-de" dir="ltr" lang="de">
                  Ich bin <em>im</em> Kino.
                </p>
                <p className="prep-q-ar">أنا داخل السينما.</p>
              </div>
              <div className="prep-q-side is-wohin">
                <span className="prep-q-tag">Wohin؟</span>
                <b>Akkusativ</b>
                <p className="prep-q-de" dir="ltr" lang="de">
                  Ich gehe <em>ins</em> Kino.
                </p>
                <p className="prep-q-ar">أدخل إلى السينما.</p>
              </div>
            </div>
            <p className="prep-q-note">
              <bdi dir="ltr" lang="de">
                im = in + dem
              </bdi>{' '}
              ·{' '}
              <bdi dir="ltr" lang="de">
                ins = in + das
              </bdi>{' '}
              — الحالة محمولة داخل الاختصار.
            </p>
          </section>

          <section
            className="prep-side-card"
            aria-labelledby="prep-rektion-title"
          >
            <span className="eyebrow" lang="de">
              Rektion
            </span>
            <h2 id="prep-rektion-title">ما يفرض الحرف</h2>
            <p className="prep-side-lede">
              لا تختار الحرف بالمعنى وحده. الفعل أو الاسم أو الصفة أو الصيغة
              الثابتة يحدد الحرف والحالة معًا.
            </p>
            <ul className="prep-rektion-list">
              {REKTION_TEASER.map((item) => (
                <li key={item.pattern}>
                  <button type="button" onClick={() => onOpen(item.prepId)}>
                    <span
                      className={`prep-kind prep-kind--${
                        KIND_CLASS[item.kind]
                      }`}
                    >
                      {item.kind}
                    </span>
                    <span className="prep-rektion-text">
                      <bdi dir="ltr" lang="de">
                        {item.pattern}
                      </bdi>
                      <span>{item.ar}</span>
                    </span>
                    <ChevronLeftIcon size={15} />
                  </button>
                </li>
              ))}
            </ul>
          </section>

          <section
            className="prep-side-card"
            aria-labelledby="prep-contractions-title"
          >
            <span className="eyebrow" lang="de">
              Kurzformen
            </span>
            <h2 id="prep-contractions-title">اختصارات شائعة</h2>
            <p className="prep-side-lede">
              ليست كلمات جديدة، بل حرف + أداة. الاختصار يحمل الحالة معه.
            </p>
            <div className="prep-contraction-grid">
              {CONTRACTIONS.map((item) => (
                <button
                  type="button"
                  key={item.short}
                  onClick={() => onOpen(item.prepId)}
                  aria-label={`${item.short} = ${item.full}`}
                >
                  <span
                    className="prep-contraction-short"
                    dir="ltr"
                    lang="de"
                  >
                    {item.short}
                  </span>
                  <span
                    className="prep-contraction-full"
                    dir="ltr"
                    lang="de"
                  >
                    {item.full}
                  </span>
                </button>
              ))}
            </div>
            <p className="prep-side-note">
              الداتيف: im، am، zum، zur، beim، vom. والنصب: ins، ans، aufs،
              durchs، fürs، ums. الاختصار لا يغيّر الحالة.
            </p>
          </section>

          <footer className="home-footer">
            <div className="footer-mark" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
            <p className="footer-stat">
              {num(PREPOSITIONS.length)} حرفًا · {num(TOTAL_SENSES)} معنى ·{' '}
              {num(TOTAL_EXAMPLES)} مثالًا
            </p>
            <p className="footer-note">
              {num(TOTAL_GOVERNMENT)} تركيبة: حكم فعل أو اسم أو صفة، وصيغ ثابتة.
            </p>
            <p className="footer-credit">
              الخط{' '}
              <a
                href="https://font.thmanyah.com"
                target="_blank"
                rel="noreferrer"
              >
                ثمانية
              </a>
            </p>
          </footer>
        </div>
      </div>

      <TabBar current="prepositions" savedCount={savedCount} />
    </main>
  )
}
