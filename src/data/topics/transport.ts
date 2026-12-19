import type { WorldTopicData } from '../../lib/worldTypes'
import { entry } from './entry'

export const transportTopic: WorldTopicData = {
  id: 'transport',
  name: 'وسائل النقل والمركبات',
  german: 'Verkehr & Fahrzeuge',
  preview: 'سيارات وقطارات وطائرات',
  lede: 'المركبات البرية والبحرية والجوية والطرق والسكك وقواعد السير وكلمات السفر والحركة.',
  categories: [
    {
      id: 'transport-road-rail',
      name: 'النقل البري',
      german: 'Landverkehr',
      blurb: 'المركبات على الطريق والسكة وما يوجّه حركتها.',
      types: [
        {
          id: 'transport-vehicles',
          name: 'المركبات',
          german: 'Fahrzeuge',
          intro: 'أشهر وسائل التنقل على الأرض.',
          entries: [
            entry('Auto', 'سيارة', 'أَوْتُو', 'das', 'Autos', 'مركبة بأربع عجلات'),
            entry('Fahrrad', 'دراجة', 'فَارْرَات', 'das', 'Fahrräder', 'مركبة بعجلتين وبدواسة'),
            entry('Bus', 'حافلة', 'بُوس', 'der', 'Busse', 'مركبة لنقل الركاب'),
            entry('Zug', 'قطار', 'تْسُوغ', 'der', 'Züge', 'مركبة تسير على سكة'),
            entry('Motorrad', 'دراجة نارية', 'مُوتُورْرَات', 'das', 'Motorräder', 'دراجة بمحرّك'),
          ],
        },
        {
          id: 'transport-road-rail-way',
          name: 'الطريق والسكة',
          german: 'Straße & Schiene',
          intro: 'ما يسير عليه الناس والمركبات والقطارات.',
          entries: [
            entry('Straße', 'شارع', 'شْتْرَاسِه', 'die', 'Straßen', 'طريق معبّد'),
            entry('Gehweg', 'رصيف', 'غِيهْفِيغ', 'der', 'Gehwege', 'ممر للمشاة'),
            entry('Schiene', 'قضيب سكة', 'شِينِه', 'die', 'Schienen', 'قضيب تسير عليه القطارات'),
            entry('Ampel', 'إشارة مرور', 'أَمْبِل', 'die', 'Ampeln', 'إشارة ضوئية تنظم السير'),
          ],
        },
      ],
    },
    {
      id: 'transport-water-air',
      name: 'النقل المائي والجوي',
      german: 'Schifffahrt & Luftfahrt',
      blurb: 'السفن والقوارب والطائرات والموانئ والمطارات.',
      types: [
        {
          id: 'transport-ships',
          name: 'السفن',
          german: 'Schifffahrt',
          intro: 'وسائل النقل في الماء وموانئها.',
          entries: [
            entry('Schiff', 'سفينة', 'شِيف', 'das', 'Schiffe', 'مركبة كبيرة تسير في الماء'),
            entry('Boot', 'قارب', 'بُوت', 'das', 'Boote', 'مركبة صغيرة في الماء'),
            entry('Hafen', 'ميناء', 'هَافِن', 'der', 'Häfen', 'مكان رسوّ السفن'),
            entry('Fähre', 'عبّارة', 'فِيرِه', 'die', 'Fähren', 'سفينة تنقل عبر الماء'),
          ],
        },
        {
          id: 'transport-planes',
          name: 'الطائرات',
          german: 'Luftfahrt',
          intro: 'الطيران والمطارات.',
          entries: [
            entry('Flugzeug', 'طائرة', 'فْلُوغْتْسُويْغ', 'das', 'Flugzeuge', 'مركبة تطير في الجو'),
            entry('Flughafen', 'مطار', 'فْلُوغْهَافِن', 'der', 'Flughäfen', 'مكان إقلاع الطائرات وهبوطها'),
            entry('Hubschrauber', 'مروحية', 'هُوبْشْرَاوْبَر', 'der', null, 'طائرة بمراوح دوّارة'),
          ],
        },
      ],
    },
    {
      id: 'transport-traffic',
      name: 'السير والسفر',
      german: 'Verkehr & Reisen',
      blurb: 'قواعد الطريق وتذاكر السفر ومحطات القطارات.',
      types: [
        {
          id: 'transport-traffic-rules',
          name: 'قواعد السير',
          german: 'Verkehrsregeln',
          intro: 'كلمات القيادة والسرعة والازدحام.',
          entries: [
            entry('Führerschein', 'رخصة قيادة', 'فُورَرْشَايْن', 'der', 'Führerscheine', 'وثيقة تسمح بالقيادة'),
            entry('Geschwindigkeit', 'سرعة', 'غِشْفِينْدِيشْكَايْت', 'die', 'Geschwindigkeiten', 'مقدار الحركة في زمن'),
            entry('Vorfahrt', 'أولوية مرور', 'فُورْفَارْت', 'die', 'Vorfahrten', 'حق العبور أولًا'),
            entry('Stau', 'ازدحام مروري', 'شْتَاو', 'der', 'Staus', 'توقف السير بسبب الزحام'),
          ],
        },
        {
          id: 'transport-travel',
          name: 'السفر والمواصلات',
          german: 'Reisen & Bahn',
          intro: 'التذاكر والأرصفة والمحطات.',
          entries: [
            entry('Fahrkarte', 'تذكرة سفر', 'فَارْكَارْتِه', 'die', 'Fahrkarten', 'وثيقة تسمح بالركوب'),
            entry('Gleis', 'مسار السكة', 'غْلَايْس', 'das', 'Gleise', 'خط سكة حديد'),
            entry('Haltestelle', 'موقف', 'هَالْتِشْتِيلِه', 'die', 'Haltestellen', 'مكان توقف الباص'),
            entry('Bahnhof', 'محطة قطار', 'بَانْهُوف', 'der', 'Bahnhöfe', 'مكان توقف القطارات'),
          ],
        },
      ],
    },
    {
      id: 'transport-movement',
      name: 'الحركة والتجهيز',
      german: 'Bewegung & Antrieb',
      blurb: 'كلمات الرحلة والطريق والمحرّك والوقود.',
      types: [
        {
          id: 'transport-movement-words',
          name: 'كلمات الحركة',
          german: 'Bewegung',
          intro: 'مفردات الرحلة والطريق.',
          entries: [
            entry('Reise', 'رحلة', 'رَايْزِه', 'die', 'Reisen', 'سفر إلى مكان بعيد'),
            entry('Fahrt', 'جولة أو رحلة', 'فَارْت', 'die', 'Fahrten', 'انتقال بمركبة'),
            entry('Umweg', 'طريق غير مباشر', 'أُومْفِيغ', 'der', 'Umwege', 'طريق أطول من المباشر'),
          ],
        },
        {
          id: 'transport-drive',
          name: 'المحرّك والطاقة',
          german: 'Antrieb & Umwelt',
          intro: 'ما يحرّك المركبة وما يؤثر في البيئة.',
          entries: [
            entry('Motor', 'محرّك', 'مُوتُور', 'der', 'Motoren', 'جهاز يحوّل الطاقة إلى حركة'),
            entry('Kraftstoff', 'وقود', 'كْرَافْتْشْتُوف', 'der', 'Kraftstoffe', 'مادة تمدّ المحرّك بالطاقة'),
            entry('Elektroauto', 'سيارة كهربائية', 'إِلِكْتُرُو أَوْتُو', 'das', 'Elektroautos', 'سيارة بمحرّك كهربائي'),
          ],
        },
      ],
    },
  ],
}
