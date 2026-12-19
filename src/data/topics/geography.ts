import type { WorldTopicData } from '../../lib/worldTypes'
import { entry } from './entry'

export const geographyTopic: WorldTopicData = {
  id: 'geography',
  name: 'الجغرافيا والتضاريس',
  german: 'Geografie & Landschaft',
  preview: 'جبال وأنهار وقارات',
  lede: 'أشكال اليابسة والمياه والبيئات الطبيعية وقوى الأرض، مرتّبة من التضاريس إلى الخرائط وأدوات القياس.',
  categories: [
    {
      id: 'geo-landforms',
      name: 'أشكال اليابسة',
      german: 'Landformen',
      blurb: 'ما تشكّله الأرض من مرتفعات ومنخفضات وسواحل وجزر.',
      types: [
        {
          id: 'geo-relief',
          name: 'المرتفعات والمنخفضات',
          german: 'Höhenformen',
          intro: 'المفردات الأساسية لوصف علوّ الأرض وانخفاضها.',
          entries: [
            entry('Berg', 'جبل', 'بِيرْغ', 'der', 'Berge', 'مرتفع صخري'),
            entry('Gipfel', 'قمة', 'غِيبْفِل', 'der', null, 'أعلى نقطة في الجبل'),
            entry('Tal', 'وادي', 'تَال', 'das', 'Täler', 'منخفض بين جبلين'),
          ],
        },
        {
          id: 'geo-coasts',
          name: 'السواحل والجزر',
          german: 'Küsten & Inseln',
          intro: 'حدود البر مع الماء والأرض المحاطة به.',
          entries: [
            entry('Küste', 'ساحل', 'كُوسْتِه', 'die', 'Küsten', 'حدّ البر مع الماء'),
            entry('Insel', 'جزيرة', 'إِنْزِل', 'die', 'Inseln', 'أرض تحيط بها المياه'),
            entry('Halbinsel', 'شبه جزيرة', 'هَالْبْإِنْزِل', 'die', 'Halbinseln', 'أرض تمتد في الماء من جهة واحدة'),
          ],
        },
      ],
    },
    {
      id: 'geo-waters',
      name: 'المياه',
      german: 'Gewässer',
      blurb: 'المياه العذبة والبحار والمحيطات وحركتها.',
      types: [
        {
          id: 'geo-freshwater',
          name: 'المياه العذبة',
          german: 'Binnengewässer',
          intro: 'الأنهار والبحيرات والجداول والشلالات.',
          entries: [
            entry('Fluss', 'نهر', 'فْلُوس', 'der', 'Flüsse', 'مجرى ماء دائم'),
            entry('See', 'بحيرة', 'زِيه', 'der', 'Seen', 'مسطح ماء محاط بالبر', {
              note: 'der See بحيرة، أما die See فتعني البحر.',
            }),
            entry('Bach', 'جدول', 'بَاخ', 'der', 'Bäche', 'مجرى ماء صغير'),
            entry('Wasserfall', 'شلال', 'فَاسَرْفَال', 'der', 'Wasserfälle', 'ماء يهوي من ارتفاع'),
          ],
        },
        {
          id: 'geo-seas',
          name: 'البحار والمحيطات',
          german: 'Meere & Ozeane',
          intro: 'المياه المالحة الواسعة وحركة سطحها.',
          entries: [
            entry('Meer', 'بحر', 'مِير', 'das', 'Meere', 'مسطح مائي مالح واسع'),
            entry('Ozean', 'محيط', 'أُوتْسِيَان', 'der', 'Ozeane', 'أكبر مسطح مائي مالح'),
            entry('Gezeiten', 'مدّ وجزر', 'غِتْسَايْتِن', 'die', null, 'تعاقب ارتفاع الماء وانخفاضه', {
              note: 'اسم جمع يُستعمل غالبًا بصيغة الجمع.',
            }),
          ],
        },
      ],
    },
    {
      id: 'geo-regions',
      name: 'البيئات الطبيعية',
      german: 'Naturräume',
      blurb: 'الغابات والصحارى والأراضي الرطبة والبيئات الباردة.',
      types: [
        {
          id: 'geo-forest-desert',
          name: 'الغابات والجفاف',
          german: 'Wald & Wüste',
          intro: 'بيئات يحدّدها المطر والنبات.',
          entries: [
            entry('Wald', 'غابة', 'فَالْت', 'der', 'Wälder', 'أرض كثيرة الأشجار'),
            entry('Wüste', 'صحراء', 'فُوسْتِه', 'die', 'Wüsten', 'أرض جافة قليلة النبات'),
            entry('Sumpf', 'مستنقع', 'زُومْبْف', 'der', 'Sümpfe', 'أرض دائمة الرطوبة'),
          ],
        },
        {
          id: 'geo-ice-volcano',
          name: 'الجليد والبراكين',
          german: 'Eis & Vulkane',
          intro: 'كتل الجليد وتجاويف الأرض والنشاط البركاني.',
          entries: [
            entry('Gletscher', 'نهر جليدي', 'غْلِيتْشَر', 'der', null, 'كتلة جليد متحركة'),
            entry('Vulkan', 'بركان', 'فُولْكَان', 'der', 'Vulkane', 'فتحة تخرج منها الصهارة'),
            entry('Höhle', 'كهف', 'هُولِه', 'die', 'Höhlen', 'تجويف في الأرض'),
          ],
        },
      ],
    },
    {
      id: 'geo-earth-science',
      name: 'علوم الأرض',
      german: 'Geowissenschaften',
      blurb: 'قوى الأرض الداخلية وتمثيل سطحها بالخرائط.',
      types: [
        {
          id: 'geo-forces',
          name: 'قوى الأرض',
          german: 'Kräfte der Erde',
          intro: 'بنية الأرض وحركتها.',
          entries: [
            entry('Erdbeben', 'زلزال', 'إِيرْتْبِيبِن', 'das', null, 'اهتزاز قشرة الأرض'),
            entry('Kontinent', 'قارة', 'كُونْتِينِنْت', 'der', 'Kontinente', 'كتلة يابسة كبرى'),
          ],
        },
        {
          id: 'geo-maps',
          name: 'الخرائط والقياس',
          german: 'Karten & Messung',
          intro: 'أدوات تمثيل الأرض وتحديد الاتجاه.',
          entries: [
            entry('Karte', 'خريطة', 'كَارْتِه', 'die', 'Karten', 'تمثيل مصغّر للأرض'),
            entry('Atlas', 'أطلس', 'أَتْلَاس', 'der', 'Atlanten', 'كتاب خرائط'),
            entry('Kompass', 'بوصلة', 'كُومْبَاس', 'der', 'Kompasse', 'أداة تحديد الاتجاه'),
          ],
        },
      ],
    },
  ],
}
