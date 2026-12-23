import { retryOffline, useOfflineReadiness } from '../lib/offline'
import { CheckIcon } from './Icons'

/**
 * A quiet readiness line in the home footer. It appears in production only;
 * development and browsers without service workers render nothing.
 */
export function OfflineStatus() {
  const { status, cached } = useOfflineReadiness()
  if (status === 'unsupported') return null

  if (status === 'ready') {
    return (
      <p className="offline-status is-ready" role="status">
        <CheckIcon size={13} />
        المرجع جاهز للاستخدام دون إنترنت
        {cached > 0 ? ` · ${cached} ملفًا مخزنًا` : ''}
      </p>
    )
  }

  if (status === 'failed') {
    return (
      <div className="offline-status is-failed" role="status">
        <span>لم يكتمل تجهيز العمل دون إنترنت.</span>
        <button type="button" onClick={() => void retryOffline()}>
          إعادة المحاولة
        </button>
      </div>
    )
  }

  return (
    <p className="offline-status is-preparing" role="status">
      جارٍ تجهيز المرجع للاستخدام دون إنترنت…
    </p>
  )
}
