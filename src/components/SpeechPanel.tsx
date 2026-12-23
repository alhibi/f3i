import { useSpeaker } from '../lib/speech'

/**
 * Voice settings: shows whether a German voice is actually installed, and
 * offers a test, a slow rate and a repeat-twice mode. Preferences persist on
 * the device and are read by every speaker button.
 */
export function SpeechPanel() {
  const {
    supported,
    speaking,
    testVoice,
    stop,
    voiceStatus,
    voiceName,
    speechError,
    rate,
    repeat,
    setRate,
    setRepeat,
  } = useSpeaker()

  return (
    <details className="speech-panel">
      <summary>النطق: الصوت والسرعة والتكرار</summary>
      <div className="speech-panel-body">
        {!supported ? (
          <p className="speech-voice" data-voice="unsupported">
            هذا المتصفح لا يدعم النطق.
          </p>
        ) : (
          <>
            <p className="speech-voice" data-voice={voiceStatus}>
              {voiceStatus === 'german' &&
                `الصوت الألماني متاح${voiceName ? `: ${voiceName}` : ''}.`}
              {voiceStatus === 'no-german' &&
                'لا يوجد صوت ألماني مثبت على هذا الجهاز؛ قد يقرأ المتصفح النص بصوت آخر.'}
              {voiceStatus === 'unknown' &&
                'سيتحدد الصوت الألماني عند أول تشغيل.'}{' '}
              بعض الأصوات تحتاج اتصالًا بالإنترنت.
            </p>
            {speechError && (
              <p className="speech-error" role="status">
                {speechError === 'not-allowed'
                  ? 'منع المتصفح تشغيل الصوت؛ اضغط «تجربة الصوت» مرة أخرى.'
                  : 'تعذّر تشغيل الصوت الألماني على هذا الجهاز.'}
              </p>
            )}
            <div className="speech-row" role="group" aria-label="سرعة النطق">
              <span>السرعة</span>
              <button
                type="button"
                aria-pressed={rate === 'normal'}
                onClick={() => setRate('normal')}
              >
                عادية
              </button>
              <button
                type="button"
                aria-pressed={rate === 'slow'}
                onClick={() => setRate('slow')}
              >
                بطيئة
              </button>
            </div>
            <div className="speech-row" role="group" aria-label="تكرار النطق">
              <span>التكرار</span>
              <button
                type="button"
                aria-pressed={repeat === 1}
                onClick={() => setRepeat(1)}
              >
                مرة
              </button>
              <button
                type="button"
                aria-pressed={repeat === 2}
                onClick={() => setRepeat(2)}
              >
                مرتان
              </button>
            </div>
            <div className="speech-row">
              <button
                type="button"
                className="speech-test"
                onClick={() => {
                  if (speaking) stop()
                  else testVoice()
                }}
              >
                {speaking ? 'إيقاف' : 'تجربة الصوت'}
              </button>
            </div>
          </>
        )}
      </div>
    </details>
  )
}
