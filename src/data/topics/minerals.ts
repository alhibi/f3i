import type { WorldTopicData } from '../../lib/worldTypes'
import { entry } from './entry'

export const mineralsTopic: WorldTopicData = {
  id: 'minerals',
  name: 'المعادن والصخور والأحجار الكريمة',
  german: 'Mineralien, Gesteine & Edelsteine',
  preview: 'صخور ومعادن وجواهر',
  lede: 'الصخور والمعادن الخام والفلزات والأحجار الكريمة، مع الاسم العلمي أو الصيغة الكيميائية حيث تختلف عن الاسم الشائع.',
  categories: [
    {
      id: 'minerals-rocks',
      name: 'الصخور',
      german: 'Gesteine',
      blurb: 'الصخور النارية والرسوبية والمتحوّلة التي تبني القشرة.',
      types: [
        {
          id: 'minerals-igneous',
          name: 'صخور نارية',
          german: 'Magmagesteine',
          intro: 'صخور تبلورت من الصهارة أو الحمم.',
          entries: [
            entry('Granit', 'غرانيت', 'غْرَانِيت', 'der', 'Granite', 'صخر ناري صلب'),
            entry('Basalt', 'بازلت', 'بَازَالْت', 'der', 'Basalte', 'صخر بركاني داكن'),
            entry('Bimsstein', 'حجر خفاف', 'بِيمْسْشْتَايْن', 'der', 'Bimssteine', 'صخر بركاني مسامي خفيف'),
          ],
        },
        {
          id: 'minerals-sedimentary',
          name: 'صخور رسوبية ومتحوّلة',
          german: 'Sediment- & Umwandlungsgestein',
          intro: 'صخور ترسّبت أو تغيّرت بالحرارة والضغط.',
          entries: [
            entry('Sandstein', 'حجر رملي', 'زَانْتْشْتَايْن', 'der', 'Sandsteine', 'صخر رسوبي من الرمل'),
            entry('Kalkstein', 'حجر جيري', 'كَالْكْشْتَايْن', 'der', 'Kalksteine', 'صخر رسوبي من الكلس', {
              scientific: 'Calciumcarbonat (CaCO₃)',
            }),
            entry('Schiefer', 'حجر أردوازي', 'شِيفَر', 'der', null, 'صخر متحوّل صفائحي'),
          ],
        },
      ],
    },
    {
      id: 'minerals-mineralien',
      name: 'المعادن',
      german: 'Mineralien',
      blurb: 'معادن شائعة وخامات وفلزات ثمينة.',
      types: [
        {
          id: 'minerals-ores',
          name: 'خامات ومعادن شائعة',
          german: 'Erze & häufige Mineralien',
          intro: 'المكوّنات المعدنية الأساسية للصخور.',
          entries: [
            entry('Quarz', 'كوارتز', 'كْفَارْتْس', 'der', 'Quarze', 'معدن شفاف صلب', {
              scientific: 'Siliziumdioxid (SiO₂)',
            }),
            entry('Feldspat', 'فلسبار', 'فِلْتْشْبَات', 'der', 'Feldspate', 'معدن شائع في الصخور'),
            entry('Glimmer', 'ميكا', 'غْلِيمَر', 'der', null, 'معدن صفائحي لامع'),
            entry('Erz', 'خام', 'إِيرْتْس', 'das', 'Erze', 'صخر يحوي معدنًا نافعًا'),
          ],
        },
        {
          id: 'minerals-metals',
          name: 'فلزات ثمينة',
          german: 'Edelmetalle',
          intro: 'المعادن النفيسة التي نعرفها بأسمائها الشائعة.',
          entries: [
            entry('Gold', 'ذهب', 'غُولْت', 'das', null, 'معدن ثمين أصفر', { scientific: 'Au' }),
            entry('Silber', 'فضة', 'زِيلْبَر', 'das', null, 'معدن ثمين أبيض', { scientific: 'Ag' }),
            entry('Kupfer', 'نحاس', 'كُوبْفَر', 'das', null, 'معدن أحمر اللون', { scientific: 'Cu' }),
            entry('Eisen', 'حديد', 'أَيْزِن', 'das', null, 'معدن قوي شائع', { scientific: 'Fe' }),
          ],
        },
      ],
    },
    {
      id: 'minerals-gems',
      name: 'الأحجار الكريمة',
      german: 'Edelsteine',
      blurb: 'الجواهر الكريمة والأحجار الملوّنة التي تُصقل للحلي.',
      types: [
        {
          id: 'minerals-precious',
          name: 'أحجار ثمينة',
          german: 'Kostbare Steine',
          intro: 'أشهر الأحجار الكريمة في الحلي.',
          entries: [
            entry('Diamant', 'ماس', 'دِيَامَانْت', 'der', 'Diamanten', 'أصلب الأحجار الكريمة', {
              scientific: 'Kohlenstoff (C)',
            }),
            entry('Rubin', 'ياقوت أحمر', 'رُوبِين', 'der', 'Rubine', 'حجر كريم أحمر', {
              scientific: 'Korund',
            }),
            entry('Saphir', 'ياقوت أزرق', 'زَافِير', 'der', 'Saphire', 'حجر كريم أزرق', {
              scientific: 'Korund (Al₂O₃)',
            }),
            entry('Smaragd', 'زمرد', 'زْمَارَاكْت', 'der', 'Smaragde', 'حجر كريم أخضر', {
              scientific: 'Beryll',
            }),
          ],
        },
        {
          id: 'minerals-color',
          name: 'أحجار ملوّنة',
          german: 'Farbige Steine',
          intro: 'أحجار كريمة تشتهر بألوانها وتغيّر ألوانها.',
          entries: [
            entry('Amethyst', 'جمشت', 'أَمِتُوسْت', 'der', 'Amethyste', 'حجر كريم بنفسجي', {
              scientific: 'Quarzvarietät (SiO₂)',
            }),
            entry('Opal', 'أوبال', 'أُوبَال', 'der', 'Opale', 'حجر كريم متغيّر الألوان'),
            entry('Turmalin', 'تورمالين', 'تُورْمَالِين', 'der', 'Turmaline', 'حجر كريم متعدد الألوان'),
          ],
        },
      ],
    },
    {
      id: 'minerals-mining',
      name: 'التعدين والخصائص',
      german: 'Bergbau & Eigenschaften',
      blurb: 'استخراج المعادن من باطن الأرض ووصف خصائصها.',
      types: [
        {
          id: 'minerals-mining-site',
          name: 'التعدين',
          german: 'Bergbau',
          intro: 'أماكن استخراج الخام وأدوات العمل تحت الأرض.',
          entries: [
            entry('Bergwerk', 'منجم', 'بِيرْغْفِيرْك', 'das', 'Bergwerke', 'مكان استخراج الخام'),
            entry('Stollen', 'نفق منجم', 'شْتُولِن', 'der', null, 'ممر تحت الأرض'),
            entry('Grubenlampe', 'مصباح منجم', 'غْرُوبِنْلَامْبِه', 'die', 'Grubenlampen', 'مصباح للعمل تحت الأرض'),
          ],
        },
        {
          id: 'minerals-properties',
          name: 'الخصائص',
          german: 'Eigenschaften',
          intro: 'كيف نميّز المعادن ونصف سطحها.',
          entries: [
            entry('Härte', 'صلادة', 'هِيرْتِه', 'die', 'Härten', 'مقاومة الخدش'),
            entry('Glanz', 'لمعان', 'غْلَانْتْس', 'der', null, 'انعكاس الضوء عن السطح'),
            entry('Bruch', 'سطح الانكسار', 'بْرُوخ', 'der', 'Brüche', 'شكل السطح عند كسر المعدن'),
          ],
        },
      ],
    },
  ],
}
