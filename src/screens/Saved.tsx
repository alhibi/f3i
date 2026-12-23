import { BrandLockup } from '../components/BrandLockup'
import { BrandMark } from '../components/BrandMark'
import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
} from 'react'
import { haptic } from '../lib/speech'
import { go } from '../lib/route'
import {
  exportSavedJson,
  importSavedJson,
  useSaved,
  type SavedItem,
  type SavedKind,
} from '../lib/storage'
import {
  resolveSavedRows,
  resolveSavedRowsCached,
  type SavedRow,
} from '../lib/savedResolve'
import { num } from '../lib/text'
import { BookmarkFilledIcon, CloseIcon } from '../components/Icons'

const GROUP_ORDER: SavedKind[] = [
  'verb',
  'noun',
  'adjective',
  'article',
  'pronoun',
  'preposition',
  'adverb',
  'conjunction',
  'encyclopedia',
  'scenario',
]

const GROUP_LABEL: Record<SavedKind, string> = {
  verb: 'الأفعال',
  noun: 'الأسماء',
  adjective: 'الصفات',
  article: 'الأدوات',
  pronoun: 'الضمائر',
  preposition: 'حروف الجر',
  adverb: 'الظروف',
  conjunction: 'أدوات الربط',
  encyclopedia: 'الموسوعة',
  scenario: 'المواقف',
}

const NO_ROWS: SavedRow[] = []
const NO_ITEMS: SavedItem[] = []

function countLabel(count: number) {
  if (count === 1) return 'عنصر واحد'
  if (count === 2) return 'عنصران'
  if (count <= 10) return `${num(count)} عناصر`
  return `${num(count)} عنصرًا`
}

function addedCountLabel(count: number) {
  if (count === 1) return 'عنصر واحد'
  if (count === 2) return 'عنصرين'
  return countLabel(count)
}

function savedTotalLabel(count: number) {
  if (count === 1) return 'عنصر واحد محفوظ'
  if (count === 2) return 'عنصران محفوظان'
  if (count <= 10) return `${num(count)} عناصر محفوظة`
  return `${num(count)} عنصرًا محفوظًا`
}

function sectionCountLabel(count: number) {
  if (count === 1) return 'قسم واحد'
  if (count === 2) return 'قسمين'
  return `${num(count)} أقسام`
}

function unresolvedLabel(count: number) {
  if (count === 1) return 'عنصر واحد يحتاج إلى مراجعة'
  if (count === 2) return 'عنصران يحتاجان إلى مراجعة'
  if (count <= 10) return `${num(count)} عناصر تحتاج إلى مراجعة`
  return `${num(count)} عنصرًا يحتاج إلى مراجعة`
}

export function Saved() {
  const {
    saved,
    toggleSaved,
    persistence,
    lastRemoved,
    undoRemove,
    dismissUndo,
    retryPersist,
  } = useSaved()
  const [resolution, setResolution] = useState<{
    saved: SavedItem[]
    token: number
    status: 'ready' | 'error'
    rows: SavedRow[]
    unresolved: SavedItem[]
  } | null>(null)
  const [reloadToken, setReloadToken] = useState(0)
  const [notice, setNotice] = useState<string | null>(null)
  const [noticeError, setNoticeError] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (saved.length === 0) return
    let cancelled = false
    resolveSavedRows(saved)
      .then(({ rows, unresolved }) => {
        if (cancelled) return
        setResolution({
          saved,
          token: reloadToken,
          status: 'ready',
          rows,
          unresolved,
        })
      })
      .catch(() => {
        if (cancelled) return
        setResolution({
          saved,
          token: reloadToken,
          status: 'error',
          rows: [],
          unresolved: [],
        })
      })
    return () => {
      cancelled = true
    }
  }, [saved, reloadToken])

  // Cached items resolve synchronously, so removing, undoing or importing an
  // item updates the list in one render without a loading placeholder.
  const syncResolution =
    saved.length > 0 ? resolveSavedRowsCached(saved) : null

  // A result only applies to the exact shelf and retry that requested it;
  // any other combination is still loading, derived during render.
  const current =
    saved.length > 0 &&
    resolution &&
    resolution.saved === saved &&
    resolution.token === reloadToken
      ? resolution
      : null
  const readyResolution =
    syncResolution ??
    (current?.status === 'ready'
      ? { rows: current.rows, unresolved: current.unresolved }
      : null)
  const status =
    saved.length === 0 ? 'ready' : readyResolution ? 'ready' : (current?.status ?? 'loading')
  const resolvedRows = readyResolution?.rows ?? NO_ROWS
  const unresolved =
    status === 'ready' ? (readyResolution?.unresolved ?? NO_ITEMS) : NO_ITEMS

  const groups = GROUP_ORDER.map((kind) => ({
    kind,
    rows: resolvedRows.filter((row) => row.item.kind === kind),
  })).filter((group) => group.rows.length > 0)

  const kinds = groups.length
  const resolvedCount = resolvedRows.length
  const unresolvedCount = unresolved.length

  const headerSub =
    saved.length === 0
      ? 'كل ما تحفظه من التبويبات العشرة، في مكان واحد.'
      : status === 'error'
        ? `${countLabel(saved.length)} محفوظة، لكن تعذّر تحميل بياناتها الآن.`
        : status !== 'ready' && resolvedCount === 0
          ? `جارٍ تجهيز ${countLabel(saved.length)}…`
          : [
              resolvedCount > 0
                ? `${countLabel(resolvedCount)} في ${sectionCountLabel(kinds)}`
                : '',
              unresolvedCount > 0 ? unresolvedLabel(unresolvedCount) : '',
            ]
              .filter(Boolean)
              .join(' · ')

  /** Focus a saved-row button by its key, or fall back to the heading. */
  function focusSavedRow(key: string) {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const target = Array.from(
          document.querySelectorAll<HTMLButtonElement>('[data-saved-key]'),
        ).find((element) => element.dataset.savedKey === key)
        ;(target ?? headingRef.current)?.focus()
      })
    })
  }

  /**
   * Removes one row and moves keyboard focus to the next remove button (or
   * the undo button when the shelf is now empty), never back to <body>.
   */
  function handleRemoveRow(
    item: SavedItem,
    button: HTMLButtonElement | null,
  ) {
    haptic(6)
    const buttons = button
      ? Array.from(
          document.querySelectorAll<HTMLButtonElement>('.saved-list .verb-row-save'),
        )
      : []
    const index = button ? buttons.indexOf(button) : -1
    toggleSaved(item.kind, item.id)
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const after = Array.from(
          document.querySelectorAll<HTMLButtonElement>('.saved-list .verb-row-save'),
        )
        if (after.length > 0) {
          after[Math.min(Math.max(index, 0), after.length - 1)]?.focus()
          return
        }
        const undo = document.querySelector<HTMLButtonElement>('.saved-undo-btn')
        ;(undo ?? headingRef.current)?.focus()
      })
    })
  }

  function handleExport() {
    haptic(6)
    const blob = new Blob([exportSavedJson()], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    const stamp = new Date().toISOString().slice(0, 10)
    link.href = url
    link.download = `k3-saved-${stamp}.json`
    document.body.appendChild(link)
    link.click()
    link.remove()
    setTimeout(() => URL.revokeObjectURL(url), 1500)
    setNotice('تم تجهيز ملف النسخة الاحتياطية للتنزيل.')
    setNoticeError(false)
  }

  async function handleImportFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    haptic(6)
    try {
      const result = importSavedJson(await file.text())
      if (!result.ok) {
        setNotice(result.error)
        setNoticeError(true)
        return
      }
      setNoticeError(false)
      setNotice(
        result.added > 0
          ? `تمت إضافة ${addedCountLabel(result.added)} من الملف.`
          : 'كل العناصر في الملف موجودة أصلًا في محفوظاتك.',
      )
    } catch {
      setNotice('تعذّر قراءة الملف.')
      setNoticeError(true)
    }
  }

  function handleRetryPersist() {
    const ok = retryPersist()
    setNotice(
      ok
        ? 'تم حفظ المحفوظات على هذا الجهاز.'
        : 'ما زال المتصفح يرفض الكتابة على هذا الجهاز.',
    )
    setNoticeError(!ok)
  }

  return (
    <main className="screen screen--saved">
      <div className="top-scrim" aria-hidden="true" />
      <div className="saved-scroll">
        <header className="saved-head">
          <BrandLockup as="span" className="saved-brand" />
          <h1 ref={headingRef} tabIndex={-1}>
            محفوظاتي
          </h1>
          <p aria-live="polite">{headerSub}</p>
        </header>

        <div className="saved-body">
          {saved.length > 0 && (
            <p
              className={`saved-persistence${
                persistence === 'session' ? ' is-session' : ''
              }`}
              data-persistence={persistence}
            >
              {persistence === 'device'
                ? '✓ محفوظ على هذا الجهاز'
                : '⚠️ محفوظ مؤقتًا لهذه الجلسة فقط'}
            </p>
          )}

          {persistence === 'session' && (
            <div className="saved-banner" role="status" aria-live="polite">
              <strong>لم يتمكن المتصفح من الكتابة على الجهاز</strong>
              <p>
                التغييرات الحالية مؤقتة لهذه الجلسة وستختفي عند إعادة تحميل
                الصفحة. أعد المحاولة أو صدّر نسخة احتياطية من الأسفل.
              </p>
              <button
                type="button"
                className="btn btn--ink"
                onClick={handleRetryPersist}
              >
                إعادة المحاولة
              </button>
            </div>
          )}

          {lastRemoved && (
            <div className="saved-undo" role="status" aria-live="polite">
              <span className="saved-undo-text">
                تمت إزالة {GROUP_LABEL[lastRemoved.kind]}:{' '}
                <bdi dir="ltr" lang="de">
                  {lastRemoved.id}
                </bdi>
              </span>
              <button
                type="button"
                className="saved-undo-btn"
                onClick={() => {
                  haptic(6)
                  const restored = lastRemoved
                    ? `${lastRemoved.kind}:${lastRemoved.id}`
                    : null
                  undoRemove()
                  if (restored) focusSavedRow(restored)
                }}
              >
                تراجع
              </button>
              <button
                type="button"
                className="saved-undo-close"
                onClick={dismissUndo}
                aria-label="إغلاق شريط التراجع"
              >
                <CloseIcon size={14} />
              </button>
            </div>
          )}

          <div className="saved-tools">
            <button
              type="button"
              className="btn btn--ghost saved-tool"
              onClick={handleExport}
              disabled={saved.length === 0}
            >
              تصدير نسخة
            </button>
            <button
              type="button"
              className="btn btn--ghost saved-tool"
              onClick={() => fileRef.current?.click()}
            >
              استيراد نسخة
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="application/json,.json"
              className="sr-only"
              aria-label="اختيار ملف نسخة احتياطية"
              onChange={(event) => void handleImportFile(event)}
            />
          </div>

          {notice && (
            <p
              className={`saved-notice${noticeError ? ' is-error' : ''}`}
              role="status"
              aria-live="polite"
            >
              {notice}
            </p>
          )}

          {saved.length > 0 ? (
            <>
              {status === 'error' ? (
                <div className="saved-error">
                  <p>تعذّر تحميل بيانات المحفوظات الآن.</p>
                  <button
                    type="button"
                    className="btn btn--ink"
                    onClick={() => setReloadToken((token) => token + 1)}
                  >
                    إعادة المحاولة
                  </button>
                </div>
              ) : status !== 'ready' ? (
                <p className="saved-loading" aria-live="polite">
                  جارٍ تجهيز المحفوظات…
                </p>
              ) : (
                <>
                  {groups.length > 0 && (
                    <p className="saved-hint">
                      اضغط على أي عنصر لفتحه، أو على العلامة لإزالته.
                    </p>
                  )}

                  {groups.map((group) => (
                    <section
                      className="saved-group"
                      key={group.kind}
                      aria-label={GROUP_LABEL[group.kind]}
                    >
                      <div className="saved-group-head">
                        <h2>{GROUP_LABEL[group.kind]}</h2>
                        <span>{num(group.rows.length)}</span>
                      </div>
                      <div className="saved-list">
                        {group.rows.map((row) => (
                          <div
                            className="saved-row"
                            key={`${row.item.kind}:${row.item.id}`}
                          >
                            <button
                              type="button"
                              className="saved-row-main"
                              data-saved-key={`${row.item.kind}:${row.item.id}`}
                              onClick={() => {
                                haptic(6)
                                go(row.path)
                              }}
                            >
                              <span className="saved-row-top">
                                <span
                                  className="saved-row-title"
                                  dir={row.ltr ? 'ltr' : 'rtl'}
                                  lang={row.ltr ? 'de' : 'ar'}
                                >
                                  {row.title}
                                </span>
                                <span className="saved-row-meta">
                                  {row.meta}
                                </span>
                              </span>
                              <span className="saved-row-gloss">
                                {row.gloss}
                              </span>
                            </button>
                            <button
                              type="button"
                              className="verb-row-save"
                              data-saved-key={`${row.item.kind}:${row.item.id}`}
                              onClick={(event) =>
                                handleRemoveRow(row.item, event.currentTarget)
                              }
                              aria-label={`إزالة ${row.title} من المحفوظات`}
                            >
                              <BookmarkFilledIcon size={19} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </section>
                  ))}

                  {unresolved.length > 0 && (
                    <section
                      className="saved-group saved-unresolved"
                      aria-label="عناصر تحتاج إلى مراجعة"
                    >
                      <div className="saved-group-head">
                        <h2>تحتاج إلى مراجعة</h2>
                        <span>{num(unresolved.length)}</span>
                      </div>
                      <p className="saved-unresolved-note">
                        لم نعثر على هذه العناصر في المرجع الحالي. يمكنك إعادة
                        المحاولة أو إزالتها؛ لن نحذف شيئًا دون طلبك.
                      </p>
                      <div className="saved-list">
                        {unresolved.map((item) => (
                          <div
                            className="saved-row"
                            key={`${item.kind}:${item.id}`}
                          >
                            <div className="saved-row-main saved-row-main--static">
                              <span className="saved-row-top">
                                <span
                                  className="saved-row-title"
                                  dir="ltr"
                                  lang="de"
                                >
                                  {item.id}
                                </span>
                                <span className="saved-row-meta">
                                  {GROUP_LABEL[item.kind]}
                                </span>
                              </span>
                              <span className="saved-row-gloss">
                                النوع: {item.kind}
                              </span>
                            </div>
                            <button
                              type="button"
                              className="saved-unresolved-retry"
                              onClick={() => {
                                haptic(5)
                                setReloadToken((token) => token + 1)
                              }}
                            >
                              استرداد
                            </button>
                            <button
                              type="button"
                              className="verb-row-save"
                              data-saved-key={`${item.kind}:${item.id}`}
                              onClick={(event) =>
                                handleRemoveRow(item, event.currentTarget)
                              }
                              aria-label={`إزالة ${item.id} من المحفوظات`}
                            >
                              <BookmarkFilledIcon size={19} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}

                  <p className="saved-hint saved-hint--foot">
                    {savedTotalLabel(saved.length)} من عشرة أنواع: الأفعال،
                    الأسماء، الصفات، الأدوات، الضمائر، حروف الجر، الظروف، أدوات
                    الربط، الموسوعة، والمواقف. البيانات محلية على جهازك ولا
                    تُرسل إلى أي خادم.
                  </p>
                </>
              )}
            </>
          ) : (
            <div className="saved-empty">
              <BrandMark className="empty-watermark" />
              <h2>جعبتك فارغة</h2>
              <p>
                احفظ فعلًا أو اسمًا أو صفة أو تعبيرًا من الموسوعة. العلامة نفسها
                في كل صفحة تفاصيل، وكل ما تحفظه يظهر هنا.
              </p>
              <button
                type="button"
                className="btn btn--ink"
                onClick={() => go('/verbs')}
              >
                تصفّح الأفعال
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
