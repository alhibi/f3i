import type { WorldTopicData } from '../../lib/worldTypes'
import { entry } from './entry'

export const architectureTopic: WorldTopicData = {
  id: 'architecture',
  name: 'العمارة والمباني والأماكن',
  german: 'Architektur & Bauwerke',
  preview: 'مبانٍ ومعالم وأنماط',
  lede: 'أنواع المباني وأجزاء البناء ومخططاته وموادّه وطرزه المعمارية وتخطيط المدن والمعالم.',
  categories: [
    {
      id: 'architecture-buildings',
      name: 'أنواع المباني',
      german: 'Gebäudetypen',
      blurb: 'من المسكن إلى البرج والبناء الديني والتاريخي.',
      types: [
        {
          id: 'architecture-urban',
          name: 'المساكن والأبراج',
          german: 'Wohnen & Türme',
          intro: 'المباني التي يسكنها الناس أو ترتفع عاليًا.',
          entries: [
            entry('Haus', 'منزل', 'هَاوْس', 'das', 'Häuser', 'مبنى للسكن'),
            entry('Wohnung', 'شقة', 'فُونُونْغ', 'die', 'Wohnungen', 'وحدة سكنية داخل مبنى'),
            entry('Hochhaus', 'برج سكني', 'هُوخْهَاوْس', 'das', 'Hochhäuser', 'مبنى شاهق متعدد الطوابق'),
            entry('Turm', 'برج', 'تُورْم', 'der', 'Türme', 'بناء طويل وضيق'),
          ],
        },
        {
          id: 'architecture-public',
          name: 'مبانٍ دينية وتاريخية',
          german: 'Sakral- & Prachtbauten',
          intro: 'دور العبادة والقلاع والقصور.',
          entries: [
            entry('Kirche', 'كنيسة', 'كِيرْشِه', 'die', 'Kirchen', 'دار عبادة مسيحية'),
            entry('Moschee', 'مسجد', 'مُوشِيه', 'die', 'Moscheen', 'دار عبادة إسلامية'),
            entry('Burg', 'قلعة', 'بُورْغ', 'die', 'Burgen', 'حصن قديم منيع'),
            entry('Palast', 'قصر', 'بَالَاسْت', 'der', 'Paläste', 'مقر فخم لحاكم'),
          ],
        },
      ],
    },
    {
      id: 'architecture-parts',
      name: 'أجزاء البناء',
      german: 'Bauteile',
      blurb: 'الهيكل والجدران والمداخل والدرج والأقواس.',
      types: [
        {
          id: 'architecture-structure',
          name: 'الهيكل والواجهة',
          german: 'Struktur & Fassade',
          intro: 'ما يحمل البناء ويظهر من خارجه.',
          entries: [
            entry('Fundament', 'أساس', 'فُونْدَامِنْت', 'das', 'Fundamente', 'قاعدة تحمل البناء'),
            entry('Mauer', 'جدار حجري', 'مَاوَر', 'die', 'Mauern', 'بناء من الحجر أو الآجر'),
            entry('Fassade', 'واجهة', 'فَاسَادِه', 'die', 'Fassaden', 'الوجه الخارجي للبناء'),
            entry('Kuppel', 'قبة', 'كُوبِل', 'die', 'Kuppeln', 'سقف منحنٍ نصف كري'),
          ],
        },
        {
          id: 'architecture-interior',
          name: 'الداخل والمداخل',
          german: 'Innen & Zugang',
          intro: 'الدرج والشرفات والممرات والأقواس.',
          entries: [
            entry('Treppe', 'درج', 'تْرِيبِه', 'die', 'Treppen', 'سلّم ثابت في البناء'),
            entry('Balkon', 'شرفة', 'بَالْكُون', 'der', 'Balkone', 'منصة بارزة من الطابق'),
            entry('Flur', 'ممر', 'فْلُور', 'der', 'Flure', 'ممر داخل المبنى'),
            entry('Bogen', 'قوس', 'بُوغِن', 'der', 'Bögen', 'فتحة أو سقف منحنٍ'),
          ],
        },
      ],
    },
    {
      id: 'architecture-planning',
      name: 'التصميم والبناء',
      german: 'Planung & Baustelle',
      blurb: 'المخططات والرسم الهندسي ومواد البناء وورشة العمل.',
      types: [
        {
          id: 'architecture-drawings',
          name: 'المخططات',
          german: 'Pläne & Zeichnungen',
          intro: 'ما يرسمه المهندس قبل البناء.',
          entries: [
            entry('Grundriss', 'مخطط أرضي', 'غْرُونْتْرِيس', 'der', 'Grundrisse', 'رسم يبيّن توزيع الغرف'),
            entry('Bauplan', 'مخطط بناء', 'بَاوْبْلَان', 'der', 'Baupläne', 'تصميم هندسي للبناء'),
            entry('Skizze', 'رسم أولي', 'سْكِيتْسِه', 'die', 'Skizzen', 'رسم سريع تقريبي'),
            entry('Maßstab', 'مقياس رسم', 'مَاسْشْتَاب', 'der', 'Maßstäbe', 'نسبة الرسم إلى الواقع'),
          ],
        },
        {
          id: 'architecture-site',
          name: 'الموقع والمواد',
          german: 'Baustelle & Material',
          intro: 'ورشة البناء والرافعة ومواد البناء.',
          entries: [
            entry('Baustelle', 'ورشة بناء', 'بَاوْشْتِيلِه', 'die', 'Baustellen', 'مكان إقامة البناء'),
            entry('Kran', 'رافعة', 'كْرَان', 'der', 'Kräne', 'آلة لرفع الأثقال'),
            entry('Ziegel', 'قرميد', 'تْسِيغِل', 'der', null, 'طوبة بناء'),
            entry('Beton', 'خرسانة', 'بِيتُون', 'der', null, 'مادة بناء من الإسمنت والحصى'),
          ],
        },
      ],
    },
    {
      id: 'architecture-styles',
      name: 'الطرز والعمران',
      german: 'Baustile & Städtebau',
      blurb: 'الطرز المعمارية وتخطيط المدن والساحات والجسور والمعالم.',
      types: [
        {
          id: 'architecture-styles-list',
          name: 'الطرز المعمارية',
          german: 'Baustile',
          intro: 'أساليب تاريخية وحديثة في العمارة.',
          entries: [
            entry('Stil', 'أسلوب معماري', 'شْتِيل', 'der', 'Stile', 'طابع مميّز للبناء'),
            entry('Gotik', 'قوطية', 'غُوتِيك', 'die', null, 'طراز معماري أوروبي وسيط'),
            entry('Barock', 'باروك', 'بَارُوك', 'das', null, 'طراز فخم مزخرف'),
            entry('Moderne', 'حداثة', 'مُودِرْنِه', 'die', null, 'اتجاه معماري حديث'),
          ],
        },
        {
          id: 'architecture-urban-design',
          name: 'العمران والمعالم',
          german: 'Städtebau & Wahrzeichen',
          intro: 'تخطيط المدينة وساحاتها وجسورها ومعالمها.',
          entries: [
            entry('Stadtplanung', 'تخطيط مدن', 'شْتَاتْبْلَانُونْغ', 'die', null, 'تنظيم عمراني للمدينة'),
            entry('Platz', 'ساحة', 'بْلَاتْس', 'der', 'Plätze', 'مساحة مفتوحة بين المباني'),
            entry('Brücke', 'جسر', 'بْرُوكِه', 'die', 'Brücken', 'منشأة للعبور فوق عائق'),
            entry('Denkmal', 'نصب تذكاري', 'دِينْكْمَال', 'das', 'Denkmäler', 'بناء يخلّد ذكرى'),
          ],
        },
      ],
    },
  ],
}
