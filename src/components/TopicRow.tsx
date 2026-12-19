import type { CSSProperties } from 'react'
import type { TopicTermRef } from '../lib/worldTypes'
import { spokenTopicEntry, topicArticleForm } from '../data/worldTopics'
import { SpeakerIcon } from './Icons'

type Props = {
  termRef: TopicTermRef
  speaking: boolean
  canSpeak: boolean
  onSpeak: (ref: TopicTermRef) => void
  /** Show the owning section and category (or only the category) in search results. */
  path?: 'section' | 'category'
}

/**
 * One line of an exploratory section, in the same ledger style as the
 * country, plant and animal rows: the German noun with its coloured article,
 * the Arabic meaning and pronunciation, then the kind, plural, scientific
 * term, note and owning path where needed. Nothing hides behind a click.
 */
export function TopicRow({
  termRef,
  speaking,
  canSpeak,
  onSpeak,
  path,
}: Props) {
  const { entry, section, category } = termRef
  const { theme } = section
  const style = {
    '--t-accent': theme.accent,
    '--t-deep': theme.deep,
    '--t-ink': theme.ink,
    '--t-cream': theme.cream,
    '--t-soft': theme.soft,
  } as CSSProperties

  return (
    <li className={`topic-row${speaking ? ' is-speaking' : ''}`} style={style}>
      <span className="topic-main">
        <span className="topic-de" dir="ltr" lang="de">
          <span className={`topic-art topic-art--${entry.article}`}>
            {entry.article}
          </span>{' '}
          {topicArticleForm(entry)}
        </span>
        <span className="topic-sub">
          <span className="topic-ar">{entry.ar}</span>
          <span className="topic-sep" aria-hidden="true">
            ·
          </span>
          <span className="topic-say">{entry.say}</span>
        </span>
        <span className="topic-meta">
          <span className="topic-kind">{entry.kind}</span>
          {entry.plural && (
            <>
              <span className="topic-dot" aria-hidden="true">
                ·
              </span>
              <span className="topic-plural">
                الجمع: <bdi lang="de" dir="ltr">{entry.plural}</bdi>
              </span>
            </>
          )}
          {path && (
            <>
              <span className="topic-dot" aria-hidden="true">
                ·
              </span>
              <span className="topic-section">
                {path === 'section'
                  ? `${section.name} › ${category.name}`
                  : category.name}
              </span>
            </>
          )}
        </span>
        {entry.scientific && (
          <span className="topic-sci">
            <span className="topic-sci-badge">مصطلح علمي</span>{' '}
            <bdi lang="de" dir="ltr">{entry.scientific}</bdi>
          </span>
        )}
        {entry.note && <span className="topic-note">{entry.note}</span>}
      </span>
      {canSpeak && (
        <button
          type="button"
          className={`topic-speak${speaking ? ' is-speaking' : ''}`}
          onClick={() => onSpeak(termRef)}
          aria-label={`انطق ${spokenTopicEntry(entry)}`}
        >
          <SpeakerIcon size={16} />
        </button>
      )}
    </li>
  )
}
