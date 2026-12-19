import type { WorldTopicData } from '../../lib/worldTypes'
import { entry } from './entry'

export const clothingTopic: WorldTopicData = {
  id: 'clothing',
  name: 'الملابس والأقمشة والإكسسوارات',
  german: 'Kleidung, Stoffe & Accessoires',
  preview: 'ملابس وأقمشة وزينة',
  lede: 'الملابس العلوية والسفلية والأحذية والإكسسوارات والأقمشة وأدوات الخياطة، من اللبس اليومي إلى الحلي.',
  categories: [
    {
      id: 'clothing-garments',
      name: 'الملابس',
      german: 'Kleidungsstücke',
      blurb: 'ما نلبسه فوق الجسم وتحت الملابس الخارجية.',
      types: [
        {
          id: 'clothing-outer',
          name: 'ملابس خارجية',
          german: 'Oberbekleidung',
          intro: 'أشهر قطع الملابس اليومية.',
          entries: [
            entry('Hemd', 'قميص', 'هِيمْد', 'das', 'Hemden', 'لباس علوي بأزرار'),
            entry('Bluse', 'بلوزة', 'بْلُوزِه', 'die', 'Blusen', 'قميص نسائي'),
            entry('Hose', 'بنطال', 'هُوزِه', 'die', 'Hosen', 'لباس للساقين'),
            entry('Mantel', 'معطف', 'مَانْتِل', 'der', 'Mäntel', 'لباس خارجي للبرد'),
            entry('Kleid', 'فستان', 'كْلَايْد', 'das', 'Kleider', 'لباس من قطعة واحدة'),
          ],
        },
        {
          id: 'clothing-underwear',
          name: 'ملابس داخلية',
          german: 'Unterwäsche & Strümpfe',
          intro: 'ما يُلبس تحت الملابس وفي القدمين.',
          entries: [
            entry('Unterhemd', 'قميص داخلي', 'أُونْتِرْهِيمْد', 'das', 'Unterhemden', 'قميص يُلبس تحت الثياب'),
            entry('Unterhose', 'سروال داخلي', 'أُونْتِرْهُوزِه', 'die', 'Unterhosen', 'لباس داخلي سفلي'),
            entry('Socke', 'جورب', 'زُوكِه', 'die', 'Socken', 'لباس للقدم'),
          ],
        },
      ],
    },
    {
      id: 'clothing-shoes-accessories',
      name: 'الأحذية والإكسسوارات',
      german: 'Schuhe & Accessoires',
      blurb: 'ما نلبسه في القدمين وما يزيّن المظهر.',
      types: [
        {
          id: 'clothing-shoes',
          name: 'الأحذية',
          german: 'Schuhe',
          intro: 'أنواع الأحذية الأساسية.',
          entries: [
            entry('Schuh', 'حذاء', 'شُوه', 'der', 'Schuhe', 'لباس للقدم'),
            entry('Stiefel', 'حذاء طويل', 'شْتِيفِل', 'der', null, 'حذاء يغطي الكاحل'),
            entry('Sandale', 'صندل', 'زَانْدَالِه', 'die', 'Sandalen', 'حذاء صيفي مفتوح'),
          ],
        },
        {
          id: 'clothing-accessories',
          name: 'الإكسسوارات',
          german: 'Accessoires',
          intro: 'قطع صغيرة تكمل اللباس وتحمي من الجو.',
          entries: [
            entry('Hut', 'قبعة', 'هُوت', 'der', 'Hüte', 'غطاء للرأس'),
            entry('Schal', 'وشاح', 'شَال', 'der', 'Schals', 'قطعة قماش حول الرقبة'),
            entry('Handschuh', 'قفاز', 'هَانْتْشُوه', 'der', 'Handschuhe', 'غطاء لليد'),
            entry('Brille', 'نظارة', 'بْرِيلِه', 'die', 'Brillen', 'عدستان لتصحيح النظر'),
          ],
        },
      ],
    },
    {
      id: 'clothing-fabrics-care',
      name: 'الأقمشة ومستلزمات الخياطة',
      german: 'Stoffe & Nähzubehör',
      blurb: 'أقمشة الخياطة وقطع تثبيت الملابس ومستلزماتها.',
      types: [
        {
          id: 'clothing-fabrics',
          name: 'الأقمشة',
          german: 'Stoffe',
          intro: 'أقمشة طبيعية تُصنع منها الملابس.',
          entries: [
            entry('Baumwolle', 'قطن', 'بَاوْمْفُولِه', 'die', null, 'نسيج نباتي ناعم'),
            entry('Wolle', 'صوف', 'فُولِه', 'die', null, 'نسيج من شعر الخراف'),
            entry('Seide', 'حرير', 'زَايْدِه', 'die', 'Seiden', 'نسيج ناعم لامع'),
            entry('Leder', 'جلد مدبوغ', 'لِيدَر', 'das', null, 'مادة من جلد الحيوان'),
          ],
        },
        {
          id: 'clothing-fasteners',
          name: 'أدوات الخياطة والتثبيت',
          german: 'Knöpfe & Nähzubehör',
          intro: 'ما يثبّت الملابس ويُستخدم في الخياطة.',
          entries: [
            entry('Knopf', 'زر', 'كْنُوبْف', 'der', 'Knöpfe', 'قرص صغير لتثبيت الملابس'),
            entry('Reißverschluss', 'سحّاب', 'رَايْسْفِيرْشْلُوس', 'der', 'Reißverschlüsse', 'إغلاق معدني مسنّن'),
            entry('Nadel', 'إبرة خياطة', 'نَادِل', 'die', 'Nadeln', 'أداة خياطة رفيعة'),
            entry('Faden', 'خيط', 'فَادِن', 'der', 'Fäden', 'خيط رفيع للخياطة'),
          ],
        },
      ],
    },
    {
      id: 'clothing-craft-jewelry',
      name: 'الخياطة والحلي',
      german: 'Schneiderei & Schmuck',
      blurb: 'أدوات صناعة الملابس وما نلبسه من زينة.',
      types: [
        {
          id: 'clothing-sewing',
          name: 'أدوات الخيّاط',
          german: 'Nähwerkzeug',
          intro: 'أدوات قص وخياطة الملابس.',
          entries: [
            entry('Nähmaschine', 'ماكينة خياطة', 'نِيهْمَاشِينِه', 'die', 'Nähmaschinen', 'آلة خياطة'),
            entry('Schere', 'مقص', 'شِيرِه', 'die', 'Scheren', 'أداة قصّ'),
            entry('Maßband', 'شريط قياس', 'مَاسْبَانْد', 'das', 'Maßbänder', 'شريط مرن للقياس'),
          ],
        },
        {
          id: 'clothing-jewelry',
          name: 'الحلي',
          german: 'Schmuck',
          intro: 'زينة تُلبس في الأصابع والمعصم والرقبة والأذن.',
          entries: [
            entry('Ring', 'خاتم', 'رِينْغ', 'der', 'Ringe', 'حلقة زينة للإصبع'),
            entry('Halskette', 'قلادة', 'هَالْسْكِتَّه', 'die', 'Halsketten', 'حلية حول الرقبة'),
            entry('Armband', 'سوار', 'أَرْمْبَانْد', 'das', 'Armbänder', 'حلية للمعصم'),
            entry('Ohrring', 'قرط', 'أُورْرِينْغ', 'der', 'Ohrringe', 'حلية للأذن'),
          ],
        },
      ],
    },
  ],
}
