import { useId, useState, type CSSProperties } from 'react'
import type { TopicTermRef } from '../lib/worldTypes'
import { spokenTopicEntry, topicArticleForm } from '../data/worldTopics'
import { ChevronDownIcon, SpeakerIcon } from './Icons'

type Props = {
  termRef: TopicTermRef
  speaking: boolean
  canSpeak: boolean
  onSpeak: (ref: TopicTermRef) => void
  /** Show the section name in the summary, for search across all sections. */
  showPath?: boolean
}

/**
 * One topic term: the German noun with its coloured article, the Arabic
 * meaning and respelling, and an expandable panel with plural, scientific
 * term, note and the full section → category → type path.
 */
export function TopicTermCard({
  termRef,
  speaking,
  canSpeak,
  onSpeak,
  showPath = false,
}: Props) {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const { entry, section, category, type } = termRef
  const { theme } = section
  const style = {
    '--t-accent': theme.accent,
    '--t-deep': theme.deep,
    '--t-ink': theme.ink,
    '--t-cream': theme.cream,
    '--t-soft': theme.soft,
  } as CSSProperties

  return (
    <li
      className={`topic-term${speaking ? ' is-speaking' : ''}${open ? ' is-open' : ''}`}
      style={style}
    >
      <div className="topic-term-head">
        <button
          type="button"
          className="topic-term-toggle"
          aria-expanded={open}
          aria-controls={open ? panelId : undefined}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="topic-term-de" dir="ltr" lang="de">
            <span className={`topic-term-art topic-term-art--${entry.article}`}>
              {entry.article}
            </span>{' '}
            {topicArticleForm(entry)}
          </span>
          <span className="topic-term-sub">
            <span className="topic-term-ar">{entry.ar}</span>
            <span className="topic-term-sep" aria-hidden="true">
              ·
            </span>
            <span className="topic-term-say">{entry.say}</span>
          </span>
          <span className="topic-term-meta">
            {entry.scientific && <span className="topic-term-badge">مصطلح علمي</span>}
            <span className="topic-term-kind">{entry.kind}</span>
            {entry.plural && (
              <>
                <span className="topic-term-sep" aria-hidden="true">
                  ·
                </span>
                <span className="topic-term-plural">
                  الجمع: <bdi lang="de" dir="ltr">{entry.plural}</bdi>
                </span>
              </>
            )}
            {showPath && (
              <>
                <span className="topic-term-sep" aria-hidden="true">
                  ·
                </span>
                <span className="topic-term-section">{section.name}</span>
              </>
            )}
          </span>
          <ChevronDownIcon size={14} className="topic-term-chevron" />
        </button>
        {canSpeak && (
          <button
            type="button"
            className={`topic-term-speak${speaking ? ' is-speaking' : ''}`}
            onClick={() => onSpeak(termRef)}
            aria-label={`انطق ${spokenTopicEntry(entry)}`}
          >
            <SpeakerIcon size={16} />
          </button>
        )}
      </div>

      {open && (
        <div className="topic-term-details" id={panelId}>
          <dl className="topic-term-grid">
            <div>
              <dt>النطق</dt>
              <dd className="topic-term-say-full">{entry.say}</dd>
            </div>
            <div>
              <dt>الجمع</dt>
              <dd>
                {entry.plural ? (
                  <bdi lang="de" dir="ltr">
                    {entry.plural}
                  </bdi>
                ) : (
                  'لا جمع شائع'
                )}
              </dd>
            </div>
            {entry.scientific && (
              <div>
                <dt>المصطلح العلمي</dt>
                <dd>
                  <bdi lang="de" dir="ltr">
                    {entry.scientific}
                  </bdi>
                </dd>
              </div>
            )}
            <div>
              <dt>النوع</dt>
              <dd>{entry.kind}</dd>
            </div>
          </dl>
          {entry.note && <p className="topic-term-note">{entry.note}</p>}
          <p className="topic-term-path">
            <span>{section.name}</span>
            <span aria-hidden="true"> › </span>
            <span>{category.name}</span>
            <span aria-hidden="true"> › </span>
            <span>{type.name}</span>
          </p>
        </div>
      )}
    </li>
  )
}
