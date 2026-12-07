import { CloseIcon, MenuDotsIcon, ShareIcon } from './Icons'
import { Sheet } from './Sheet'

type Props = {
  open: boolean
  onClose: () => void
  ios: boolean
}

export function InstallHelp({ open, onClose, ios }: Props) {
  return (
    <Sheet open={open} onClose={onClose} label="تثبيت f3i">
      <header className="sheet-head">
        <div className="sheet-heading">
          <p className="sheet-eyebrow" dir="ltr">
            Install
          </p>
          <h2 className="sheet-title">أضف f3i إلى شاشتك</h2>
        </div>
        <button
          type="button"
          className="icon-btn sheet-close"
          onClick={onClose}
          aria-label="إغلاق"
        >
          <CloseIcon size={20} />
        </button>
      </header>

      <div className="sheet-body">
        <p className="install-intro">
          يعمل f3i كتطبيق أصلي: بملء الشاشة، ومن دون شريط عنوان، وحتى دون
          إنترنت.
        </p>

        {ios ? (
          <ol className="install-steps">
            <li>
              <span className="step-num">١</span>
              <div>
                <strong>افتحها في Safari</strong>
                <p>أضف الصفحة إلى الشاشة الرئيسية من متصفح Safari على iPhone أو iPad.</p>
              </div>
            </li>
            <li>
              <span className="step-num">٢</span>
              <div>
                <strong>
                  اضغط زر المشاركة <ShareIcon size={15} />
                </strong>
                <p>ستجده في شريط Safari السفلي: مربعٌ يخرج منه سهم إلى الأعلى.</p>
              </div>
            </li>
            <li>
              <span className="step-num">٣</span>
              <div>
                <strong>اختر «إضافة إلى الشاشة الرئيسية»</strong>
                <p>ثم اضغط «إضافة». ستظهر أيقونة f3i مع تطبيقاتك.</p>
              </div>
            </li>
          </ol>
        ) : (
          <>
            <ol className="install-steps">
            <li>
              <span className="step-num">١</span>
              <div>
                <strong>
                  افتح قائمة المتصفح <MenuDotsIcon size={15} />
                </strong>
                <p>القائمة في أعلى المتصفح أو أسفله، حسب هاتفك.</p>
              </div>
            </li>
            <li>
              <span className="step-num">٢</span>
              <div>
                <strong>اختر «تثبيت التطبيق»</strong>
                <p>قد تظهر العبارة باسم «إضافة إلى الشاشة الرئيسية».</p>
              </div>
            </li>
            <li>
              <span className="step-num">٣</span>
              <div>
                <strong>أكّد التثبيت</strong>
                <p>ستجد f3i بعدها بين تطبيقات هاتفك، جاهزًا للفتح.</p>
              </div>
            </li>
            </ol>
            <p className="install-platform-note">
              في Chrome على أندرويد قد يظهر زر «تثبيت» في شريط العنوان، أو تجد
              الخيار في قائمة <bdi>⋮</bdi> باسم «تثبيت التطبيق» أو «إضافة إلى
              الشاشة الرئيسية».
            </p>
          </>
        )}

        <div className="install-benefits">
          <p>تفتح بملء الشاشة دون شريط المتصفح.</p>
          <p>تعمل دون إنترنت بعد أول زيارة.</p>
          <p>تبقى على شاشتك مثل أي تطبيق أصلي.</p>
        </div>
      </div>
    </Sheet>
  )
}
