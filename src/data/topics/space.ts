import type { WorldTopicData } from '../../lib/worldTypes'
import { entry } from './entry'

export const spaceTopic: WorldTopicData = {
  id: 'space',
  name: 'الفضاء وعلم الفلك',
  german: 'Weltraum & Astronomie',
  preview: 'كواكب ونجوم ومركبات',
  lede: 'النظام الشمسي والنجوم والمجرات وظواهر الكون، ثم مركبات استكشاف الفضاء ومفاهيم علم الفلك.',
  categories: [
    {
      id: 'space-solar',
      name: 'النظام الشمسي',
      german: 'Sonnensystem',
      blurb: 'الشمس وكواكبها والقمر والكسوف والخسوف.',
      types: [
        {
          id: 'space-planets',
          name: 'الكواكب',
          german: 'Planeten',
          intro: 'كواكب النظام الشمسي وأسماؤها العربية والألمانية.',
          entries: [
            entry('Merkur', 'عطارد', 'مِيرْكُور', 'der', null, 'أقرب كوكب إلى الشمس', {
              note: 'اسم علم بلا جمع.',
            }),
            entry('Venus', 'الزهرة', 'فِينُوس', 'die', null, 'الكوكب الثاني من الشمس', {
              note: 'اسم علم بلا جمع.',
            }),
            entry('Erde', 'الأرض', 'إِيرْدِه', 'die', null, 'الكوكب الثالث من الشمس'),
            entry('Mars', 'المريخ', 'مَارْس', 'der', null, 'الكوكب الرابع من الشمس', {
              note: 'اسم علم بلا جمع.',
            }),
            entry('Jupiter', 'المشتري', 'يُوبِتِر', 'der', null, 'أكبر كواكب النظام الشمسي', {
              note: 'اسم علم بلا جمع.',
            }),
            entry('Saturn', 'زحل', 'زَاتُورْن', 'der', null, 'كوكب تشتهر به الحلقات', {
              note: 'اسم علم بلا جمع.',
            }),
          ],
        },
        {
          id: 'space-sun-moon',
          name: 'الشمس والقمر',
          german: 'Sonne & Mond',
          intro: 'مركز النظام الشمسي والقمر والظواهر الناتجة عن حركتهما.',
          entries: [
            entry('Sonnensystem', 'النظام الشمسي', 'زُونِنْزِيسْتِيم', 'das', 'Sonnensysteme', 'الشمس وكواكبها'),
            entry('Mond', 'القمر', 'مُونْد', 'der', 'Monde', 'تابع الأرض الطبيعي'),
            entry('Sonnenfinsternis', 'كسوف الشمس', 'زُونِنْفِينْسْتَرْنِس', 'die', 'Sonnenfinsternisse', 'حجب القمر لضوء الشمس'),
            entry('Mondfinsternis', 'خسوف القمر', 'مُونْدْفِينْسْتَرْنِس', 'die', 'Mondfinsternisse', 'حجب ظل الأرض لضوء القمر'),
          ],
        },
      ],
    },
    {
      id: 'space-deep',
      name: 'الفضاء العميق',
      german: 'Tiefraum',
      blurb: 'النجوم والمجرات والأجسام التي تعبر السماء.',
      types: [
        {
          id: 'space-stars',
          name: 'النجوم والمجرات',
          german: 'Sterne & Galaxien',
          intro: 'الأجسام المضيئة وتجمّعاتها الواسعة.',
          entries: [
            entry('Stern', 'نجم', 'شْتِرْن', 'der', 'Sterne', 'جسم مضيء في السماء'),
            entry('Galaxie', 'مجرة', 'غَالَاكْسِي', 'die', 'Galaxien', 'تجمّع ضخم من النجوم'),
            entry('Milchstraße', 'درب التبانة', 'مِيلْشْشْتْرَاسِه', 'die', null, 'المجرة التي تضم الأرض'),
            entry('Sternbild', 'كوكبة', 'شْتِرْنْبِيلْت', 'das', 'Sternbilder', 'مجموعة نجوم معروفة'),
          ],
        },
        {
          id: 'space-phenomena',
          name: 'ظواهر كونية',
          german: 'Kosmische Phänomene',
          intro: 'أجسام صغيرة تعبر النظام الشمسي وثقب أسود.',
          entries: [
            entry('Komet', 'مذنّب', 'كُومِيت', 'der', 'Kometen', 'جسم جليدي يدور حول الشمس'),
            entry('Asteroid', 'كويكب', 'أَسْتِرُوِيد', 'der', 'Asteroiden', 'جسم صخري صغير في الفضاء'),
            entry('Meteor', 'شهاب', 'مِتِيُور', 'der', 'Meteore', 'ضوء جسم يحترق في الغلاف الجوي'),
            entry('Schwarzes Loch', 'ثقب أسود', 'شْفَارْتْسِس لُوخ', 'das', 'Schwarze Löcher', 'منطقة جذب شديد جدًا', {
              articleForm: 'Schwarze Loch',
              note: 'المعجم يذكر Schwarzes Loch، وبعد الأداة: das Schwarze Loch.',
            }),
          ],
        },
      ],
    },
    {
      id: 'space-exploration',
      name: 'استكشاف الفضاء',
      german: 'Raumfahrt',
      blurb: 'المركبات والرواد والأدوات التي تصل إلى الفضاء.',
      types: [
        {
          id: 'space-vehicles',
          name: 'مركبات الفضاء',
          german: 'Raumfahrzeuge',
          intro: 'ما يرسله الإنسان إلى المدار أو أبعد.',
          entries: [
            entry('Rakete', 'صاروخ', 'رَاكِيتِه', 'die', 'Raketen', 'مركبة تندفع بالوقود'),
            entry('Satellit', 'قمر صناعي', 'زَاتِلِيت', 'der', 'Satelliten', 'جسم يدور حول الأرض للاتصالات'),
            entry('Raumschiff', 'مركبة فضائية', 'رَاوْمْشِيف', 'das', 'Raumschiffe', 'مركبة تسافر في الفضاء'),
            entry('Raumstation', 'محطة فضائية', 'رَاوْمْشْتَاتْسْيُون', 'die', 'Raumstationen', 'مختبر يسكنه رواد الفضاء'),
          ],
        },
        {
          id: 'space-people-tools',
          name: 'الرواد والأدوات',
          german: 'Menschen & Geräte',
          intro: 'من يذهب إلى الفضاء وبماذا يرصد.',
          entries: [
            entry('Astronaut', 'رائد فضاء', 'أَسْتْرُونَاوْت', 'der', 'Astronauten', 'مسافر إلى الفضاء'),
            entry('Teleskop', 'تلسكوب', 'تِلِسْكُوب', 'das', 'Teleskope', 'جهاز لتكبير الأجرام البعيدة'),
            entry('Sternwarte', 'مرصد فلكي', 'شْتِرْنْفَارْتِه', 'die', 'Sternwarten', 'مبنى لرصد النجوم'),
            entry('Umlaufbahn', 'مدار', 'أُومْلَاوْفْبَان', 'die', 'Umlaufbahnen', 'مسار جسم حول جسم آخر'),
          ],
        },
      ],
    },
    {
      id: 'space-astronomy',
      name: 'علم الفلك',
      german: 'Astronomie',
      blurb: 'مفاهيم ومسافات ومحطات رصد تكشف الكون.',
      types: [
        {
          id: 'space-measures',
          name: 'مفاهيم ومقاييس',
          german: 'Begriffe & Maße',
          intro: 'المسافات والقوى ووصف الكون.',
          entries: [
            entry('Lichtjahr', 'سنة ضوئية', 'لِيشْتْيَار', 'das', 'Lichtjahre', 'المسافة التي يقطعها الضوء في سنة'),
            entry('Schwerkraft', 'جاذبية', 'شْفِيرْكْرَافْت', 'die', null, 'قوة جذب الأجسام'),
            entry('Finsternis', 'كسوف أو خسوف', 'فِينْسْتَرْنِس', 'die', 'Finsternisse', 'حجب ضوء جرم لجرم آخر'),
            entry('Weltall', 'الكون', 'فِيلْتَال', 'das', null, 'الفضاء وكل ما فيه'),
          ],
        },
        {
          id: 'space-missions',
          name: 'الرصد والاستكشاف',
          german: 'Beobachtung & Missionen',
          intro: 'مسابر وهبوط وظواهر تُرصد من الأرض والفضاء.',
          entries: [
            entry('Raumsonde', 'مسبار فضائي', 'رَاوْمْزُونْدِه', 'die', 'Raumsonden', 'مركبة بلا رائد تستكشف الفضاء'),
            entry('Mondlandung', 'هبوط على القمر', 'مُونْدْلَانْدُونْغ', 'die', 'Mondlandungen', 'هبوط مركبة على سطح القمر'),
            entry('Polarlicht', 'شفق قطبي', 'بُولَارْلِيشْت', 'das', 'Polarlichter', 'ضوء يظهر في السماء القطبية'),
          ],
        },
      ],
    },
  ],
}
