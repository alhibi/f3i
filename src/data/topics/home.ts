import type { WorldTopicData } from '../../lib/worldTypes'
import { entry } from './entry'

export const homeTopic: WorldTopicData = {
  id: 'home',
  name: 'المنزل والأثاث والأدوات',
  german: 'Zuhause, Möbel & Werkzeug',
  preview: 'غرف وأثاث وأدوات',
  lede: 'غرف البيت وأجزاؤه والأثاث والأجهزة المنزلية وأدوات اليد والقياس، مرتّبة من المسكن إلى الورشة.',
  categories: [
    {
      id: 'home-rooms',
      name: 'البيت والغرف',
      german: 'Haus & Räume',
      blurb: 'الغرف التي يسكنها الناس وأجزاء البيت الظاهرة.',
      types: [
        {
          id: 'home-rooms-list',
          name: 'غرف المنزل',
          german: 'Wohnräume',
          intro: 'أسماء الغرف الأساسية في البيت.',
          entries: [
            entry('Wohnzimmer', 'غرفة الجلوس', 'فُونْتْسِيمَر', 'das', null, 'غرفة المعيشة'),
            entry('Schlafzimmer', 'غرفة النوم', 'شْلَافْتْسِيمَر', 'das', null, 'غرفة مخصّصة للنوم'),
            entry('Küche', 'مطبخ', 'كُوشِه', 'die', 'Küchen', 'غرفة الطهي'),
            entry('Bad', 'حمّام', 'بَاد', 'das', 'Bäder', 'غرفة الاستحمام'),
          ],
        },
        {
          id: 'home-house-parts',
          name: 'أجزاء البيت',
          german: 'Hausteile',
          intro: 'ما يكوّن البناء من مداخل ونوافذ وأسطح.',
          entries: [
            entry('Tür', 'باب', 'تُور', 'die', 'Türen', 'مدخل الغرفة'),
            entry('Fenster', 'نافذة', 'فِنْسْتَر', 'das', null, 'فتحة للضوء والهواء'),
            entry('Wand', 'حائط', 'فَانْد', 'die', 'Wände', 'جدار الغرفة'),
            entry('Dach', 'سقف', 'دَاخ', 'das', 'Dächer', 'غطاء البيت'),
            entry('Schlüssel', 'مفتاح', 'شْلُوسِل', 'der', null, 'أداة فتح القفل'),
          ],
        },
      ],
    },
    {
      id: 'home-furniture',
      name: 'الأثاث',
      german: 'Möbel',
      blurb: 'ما نأكل عليه ونجلس وننام ونزيّن به الغرف.',
      types: [
        {
          id: 'home-seating-storage',
          name: 'الجلوس والتخزين',
          german: 'Sitzen & Aufbewahren',
          intro: 'الطاولات والكراسي والخزائن.',
          entries: [
            entry('Tisch', 'طاولة', 'تِش', 'der', 'Tische', 'سطح خشبي للطعام أو العمل'),
            entry('Stuhl', 'كرسي', 'شْتُول', 'der', 'Stühle', 'مقعد بظهر'),
            entry('Sofa', 'أريكة', 'زُوفَا', 'das', 'Sofas', 'مقعد واسع مريح'),
            entry('Schrank', 'خزانة', 'شْرَانْك', 'der', 'Schränke', 'أثاث للتخزين'),
          ],
        },
        {
          id: 'home-sleep-decor',
          name: 'النوم والديكور',
          german: 'Schlafen & Dekoration',
          intro: 'أثاث النوم والإضاءة والزينة.',
          entries: [
            entry('Bett', 'سرير', 'بِيت', 'das', 'Betten', 'أثاث النوم'),
            entry('Lampe', 'مصباح', 'لَامْبِه', 'die', 'Lampen', 'أداة إضاءة'),
            entry('Teppich', 'سجادة', 'تِيبِش', 'der', 'Teppiche', 'فراش أرضي منسوج'),
            entry('Spiegel', 'مرآة', 'شْبِيغِل', 'der', null, 'سطح عاكس'),
          ],
        },
      ],
    },
    {
      id: 'home-appliances',
      name: 'الأجهزة المنزلية',
      german: 'Haushaltsgeräte',
      blurb: 'أجهزة الطهي والحفظ والغسيل والتنظيف.',
      types: [
        {
          id: 'home-kitchen-appliances',
          name: 'أجهزة المطبخ',
          german: 'Küchengeräte',
          intro: 'أجهزة حفظ الطعام وطهيه.',
          entries: [
            entry('Kühlschrank', 'ثلاجة', 'كُولْشْرَانْك', 'der', 'Kühlschränke', 'جهاز يحفظ الطعام مبردًا'),
            entry('Herd', 'موقد', 'هِيرْت', 'der', 'Herde', 'جهاز طبخ'),
            entry('Ofen', 'فرن', 'أُوفِن', 'der', 'Öfen', 'جهاز خبز وتسخين'),
          ],
        },
        {
          id: 'home-cleaning',
          name: 'التنظيف والغسيل',
          german: 'Reinigung & Wäsche',
          intro: 'الأجهزة التي تساعد في غسل الملابس وتنظيف البيت.',
          entries: [
            entry('Waschmaschine', 'غسالة ملابس', 'فَاشْمَاشِينِه', 'die', 'Waschmaschinen', 'جهاز غسل الملابس'),
            entry('Staubsauger', 'مكنسة كهربائية', 'شْتَاوْبْزَاوْغَر', 'der', null, 'جهاز شفط الغبار'),
            entry('Bügeleisen', 'مكواة', 'بُوغِلْأَيْزِن', 'das', null, 'جهاز كي الملابس'),
          ],
        },
      ],
    },
    {
      id: 'home-tools',
      name: 'الأدوات والورشة',
      german: 'Werkzeug & Handarbeit',
      blurb: 'أدوات التثبيت والقياس في البيت والورشة.',
      types: [
        {
          id: 'home-hand-tools',
          name: 'أدوات اليد',
          german: 'Handwerkzeug',
          intro: 'أدوات أساسية للتثبيت والقطع.',
          entries: [
            entry('Hammer', 'مطرقة', 'هَامَّر', 'der', null, 'أداة طرق المسامير'),
            entry('Nagel', 'مسمار', 'نَاغِل', 'der', 'Nägel', 'قطعة معدنية للتثبيت'),
            entry('Schraube', 'برغي', 'شْرَاوْبِه', 'die', 'Schrauben', 'قطعة ملولبة للتثبيت'),
            entry('Zange', 'كماشة', 'تْسَانْغِه', 'die', 'Zangen', 'أداة قبض وقطع'),
          ],
        },
        {
          id: 'home-measuring-repair',
          name: 'الحفر والقياس',
          german: 'Bohren, Messen & Leitern',
          intro: 'أدوات الثقب وفحص الاستواء والصعود.',
          entries: [
            entry('Bohrer', 'مثقاب', 'بُورَر', 'der', null, 'أداة حفر الثقوب'),
            entry('Wasserwaage', 'ميزان تسوية', 'فَاسَرْفَاغِه', 'die', 'Wasserwaagen', 'أداة فحص الاستواء'),
            entry('Leiter', 'سلّم محمول', 'لَايْتَر', 'die', 'Leitern', 'سلّم للصعود عليه'),
          ],
        },
      ],
    },
  ],
}
