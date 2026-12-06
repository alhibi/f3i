import type { Verb } from '../lib/types'
import { haptic } from '../lib/speech'
import { go } from '../lib/route'
import { num } from '../lib/text'
import { BookmarkFilledIcon } from '../components/Icons'
import { TabBar } from '../components/TabBar'
import { VerbRow } from '../components/VerbRow'

type Props = {
  verbs: Verb[]
  savedCount: number
  onOpen: (inf: string) => void
  onToggle: (inf: string) => void
}

export function Saved({ verbs, savedCount, onOpen, onToggle }: Props) {
  return (
    <main className="screen screen--saved">
      <div className="top-scrim" aria-hidden="true" />
      <div className="saved-scroll">
        <header className="saved-head">
          <span className="eyebrow">الجعبة</span>
          <h1>محفوظاتي</h1>
          <p>
            {verbs.length > 0
              ? `${num(verbs.length)} فعلًا في جعبتك.`
              : 'أفعالك المحفوظة، في مكان واحد.'}
          </p>
        </header>

        {verbs.length > 0 ? (
          <div className="saved-body">
            <p className="saved-hint">
              اضغط على الفعل لتصريفه، أو على العلامة لإزالته.
            </p>
            <div className="saved-list">
              {verbs.map((verb) => (
                <VerbRow
                  key={verb.inf}
                  verb={verb}
                  onOpen={() => onOpen(verb.inf)}
                  trailing={
                    <button
                      type="button"
                      className="verb-row-save"
                      onClick={() => {
                        haptic(6)
                        onToggle(verb.inf)
                      }}
                      aria-label={`إزالة ${verb.inf} من المحفوظات`}
                    >
                      <BookmarkFilledIcon size={19} />
                    </button>
                  }
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="saved-empty">
            <div className="empty-watermark" aria-hidden="true">
              جُعبة
            </div>
            <h2>جعبتك فارغة</h2>
            <p>
              احفظ الأفعال التي تعود إليها كثيرًا. ستجدها هنا دائمًا، حتى من دون
              إنترنت.
            </p>
            <button
              type="button"
              className="btn btn--ink"
              onClick={() => go('/')}
            >
              تصفّح الأفعال
            </button>
          </div>
        )}
      </div>

      <TabBar current="saved" savedCount={savedCount} />
    </main>
  )
}
