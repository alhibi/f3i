import type { WorldTopicData } from '../../lib/worldTypes'
import { entry } from './entry'

export const timeMeasureTopic: WorldTopicData = {
  id: 'timeMeasure',
  name: 'الزمن والتقويم والقياسات',
  german: 'Zeit, Kalender & Maße',
  preview: 'أيام وشهور ووحدات قياس',
  lede: 'أوقات اليوم والساعة وأيام الأسبوع والأشهر والوحدات الأساسية للقياس وتنظيم المواعيد.',
  categories: [
    {
      id: 'time-day',
      name: 'اليوم والساعة',
      german: 'Tag & Uhrzeit',
      blurb: 'أوقات اليوم ووحدات الوقت.',
      types: [
        {
          id: 'time-daytimes',
          name: 'أوقات اليوم',
          german: 'Tageszeiten',
          intro: 'أسماء فترات اليوم من الصباح إلى الليل.',
          entries: [
            entry('Morgen', 'صباح', 'مُورْغِن', 'der', null, 'بداية اليوم'),
            entry('Vormittag', 'قبل الظهر', 'فُورْمِيتَاغ', 'der', 'Vormittage', 'الفترة قبل منتصف النهار'),
            entry('Mittag', 'ظهيرة', 'مِيتَاغ', 'der', 'Mittage', 'منتصف النهار'),
            entry('Nachmittag', 'بعد الظهر', 'نَاخْمِيتَاغ', 'der', 'Nachmittage', 'الفترة بعد الظهر'),
            entry('Abend', 'مساء', 'آبِنْت', 'der', 'Abende', 'آخر النهار'),
            entry('Nacht', 'ليل', 'نَاخْت', 'die', 'Nächte', 'فترة الظلام'),
          ],
        },
        {
          id: 'time-units',
          name: 'الساعة ووحدات الوقت',
          german: 'Uhr & Zeiteinheiten',
          intro: 'أسماء آلة الوقت ووحداته.',
          entries: [
            entry('Uhr', 'ساعة', 'أُور', 'die', 'Uhren', 'أداة قياس الوقت'),
            entry('Stunde', 'ساعة زمنية', 'شْتُونْدِه', 'die', 'Stunden', 'ستون دقيقة'),
            entry('Minute', 'دقيقة', 'مِينُوتِه', 'die', 'Minuten', 'ستون ثانية'),
            entry('Sekunde', 'ثانية', 'زِيكُونْدِه', 'die', 'Sekunden', 'وحدة زمن صغرى'),
            entry('Moment', 'لحظة', 'مُومِنْت', 'der', 'Momente', 'زمن قصير جدًا'),
          ],
        },
      ],
    },
    {
      id: 'time-calendar',
      name: 'التقويم',
      german: 'Kalender',
      blurb: 'أيام الأسبوع وشهور السنة.',
      types: [
        {
          id: 'time-weekdays',
          name: 'أيام الأسبوع',
          german: 'Wochentage',
          intro: 'أيام الأسبوع السبعة بالترتيب الألماني.',
          entries: [
            entry('Montag', 'الاثنين', 'مُونْتَاغ', 'der', 'Montage', 'أول أيام العمل'),
            entry('Dienstag', 'الثلاثاء', 'دِينْسْتَاغ', 'der', 'Dienstage', 'اليوم الثاني'),
            entry('Mittwoch', 'الأربعاء', 'مِيتْفُوخ', 'der', 'Mittwoche', 'منتصف الأسبوع'),
            entry('Donnerstag', 'الخميس', 'دُونَرْسْتَاغ', 'der', 'Donnerstage', 'اليوم الرابع'),
            entry('Freitag', 'الجمعة', 'فْرَايْتَاغ', 'der', 'Freitage', 'آخر أيام العمل'),
            entry('Samstag', 'السبت', 'زَامْسْتَاغ', 'der', 'Samstage', 'اليوم السادس'),
            entry('Sonntag', 'الأحد', 'زُونْتَاغ', 'der', 'Sonntage', 'يوم الراحة الأسبوعي'),
          ],
        },
        {
          id: 'time-months',
          name: 'شهور السنة',
          german: 'Monate',
          intro: 'أشهر السنة الاثنا عشر بالترتيب.',
          entries: [
            entry('Januar', 'يناير', 'يَانُوَار', 'der', null, 'الشهر الأول', {
              note: 'اسم شهر بلا جمع.',
            }),
            entry('Februar', 'فبراير', 'فِيبْرُوَار', 'der', null, 'الشهر الثاني', {
              note: 'اسم شهر بلا جمع.',
            }),
            entry('März', 'مارس', 'مِيرْتْس', 'der', null, 'الشهر الثالث', {
              note: 'اسم شهر بلا جمع.',
            }),
            entry('April', 'أبريل', 'أَبْرِيل', 'der', null, 'الشهر الرابع', {
              note: 'اسم شهر بلا جمع.',
            }),
            entry('Mai', 'مايو', 'مَاي', 'der', null, 'الشهر الخامس', {
              note: 'اسم شهر بلا جمع.',
            }),
            entry('Juni', 'يونيو', 'يُونِي', 'der', null, 'الشهر السادس', {
              note: 'اسم شهر بلا جمع.',
            }),
            entry('Juli', 'يوليو', 'يُولِي', 'der', null, 'الشهر السابع', {
              note: 'اسم شهر بلا جمع.',
            }),
            entry('August', 'أغسطس', 'أَوْغُوسْت', 'der', null, 'الشهر الثامن', {
              note: 'اسم شهر بلا جمع.',
            }),
            entry('September', 'سبتمبر', 'زِيبْتِيمْبَر', 'der', null, 'الشهر التاسع', {
              note: 'اسم شهر بلا جمع.',
            }),
            entry('Oktober', 'أكتوبر', 'أُوكْتُوبَر', 'der', null, 'الشهر العاشر', {
              note: 'اسم شهر بلا جمع.',
            }),
            entry('November', 'نوفمبر', 'نُوفِيمْبَر', 'der', null, 'الشهر الحادي عشر', {
              note: 'اسم شهر بلا جمع.',
            }),
            entry('Dezember', 'ديسمبر', 'دِيتْسِيمْبَر', 'der', null, 'الشهر الثاني عشر', {
              note: 'اسم شهر بلا جمع.',
            }),
          ],
        },
      ],
    },
    {
      id: 'time-measuring',
      name: 'الزمن والقياس',
      german: 'Zeit & Maße',
      blurb: 'مفاهيم الزمن والوحدات الأساسية للطول والوزن والحجم.',
      types: [
        {
          id: 'time-concepts',
          name: 'مفاهيم الزمن',
          german: 'Zeitbegriffe',
          intro: 'كلمات الوقت والتاريخ والسنة والشهر والأسبوع.',
          entries: [
            entry('Zeit', 'وقت', 'تْسَايْت', 'die', 'Zeiten', 'مجرى اللحظات'),
            entry('Datum', 'تاريخ', 'دَاتُوم', 'das', 'Daten', 'يوم الشهر والسنة'),
            entry('Jahr', 'سنة', 'يَار', 'das', 'Jahre', 'اثنا عشر شهرًا'),
            entry('Monat', 'شهر', 'مُونَات', 'der', 'Monate', 'جزء من السنة'),
            entry('Woche', 'أسبوع', 'فُوخِه', 'die', 'Wochen', 'سبعة أيام'),
          ],
        },
        {
          id: 'time-units-measure',
          name: 'المقادير ووحدات القياس',
          german: 'Maße & Einheiten',
          intro: 'وحدات الطول والوزن والحجم والزاوية.',
          entries: [
            entry('Länge', 'طول', 'لِيْنْغِه', 'die', 'Längen', 'امتداد الشيء'),
            entry('Gewicht', 'وزن', 'غِفِيشْت', 'das', 'Gewichte', 'ثقل الجسم'),
            entry('Meter', 'متر', 'مِيتَر', 'der', null, 'وحدة قياس الطول'),
            entry('Liter', 'لتر', 'لِيتَر', 'der', null, 'وحدة قياس الحجم'),
            entry('Grad', 'درجة', 'غْرَاد', 'der', 'Grade', 'وحدة قياس الحرارة أو الزاوية'),
          ],
        },
      ],
    },
    {
      id: 'time-organisation',
      name: 'تنظيم الوقت',
      german: 'Zeit & Organisation',
      blurb: 'المواعيد والتقويم وفترات الزمن.',
      types: [
        {
          id: 'time-appointments',
          name: 'المواعيد والمهل',
          german: 'Termine & Fristen',
          intro: 'كلمات تنظيم اللقاءات واحترام الوقت.',
          entries: [
            entry('Termin', 'موعد', 'تِرْمِين', 'der', 'Termine', 'لقاء محدّد بوقت'),
            entry('Kalender', 'تقويم', 'كَالِنْدَر', 'der', null, 'جدول الأيام والشهور'),
            entry('Pünktlichkeit', 'دقّة المواعيد', 'بُونْتْلِيشْكَايْت', 'die', null, 'الالتزام بالوقت المحدّد'),
            entry('Frist', 'مهلة', 'فْرِيسْت', 'die', 'Fristen', 'مدة محدّدة لإنجاز شيء'),
          ],
        },
        {
          id: 'time-spans',
          name: 'فترات الزمن',
          german: 'Zeitspannen',
          intro: 'الماضي والحاضر والمستقبل ومدد طويلة.',
          entries: [
            entry('Vergangenheit', 'الماضي', 'فِيرْغَانْغِنْهَايْت', 'die', null, 'الزمن الذي مضى'),
            entry('Gegenwart', 'حاضر', 'غِيعِنْفَارْت', 'die', null, 'الزمن الحالي'),
            entry('Zukunft', 'مستقبل', 'تْسُوكُونْفْت', 'die', null, 'الزمن القادم'),
            entry('Jahrzehnt', 'عقد من الزمن', 'يَارْتْسِيهْنْت', 'das', 'Jahrzehnte', 'مدة عشر سنوات'),
            entry('Jahrhundert', 'قرن', 'يَارْهُونْدَرْت', 'das', 'Jahrhunderte', 'مدة مئة سنة'),
          ],
        },
      ],
    },
  ],
}
