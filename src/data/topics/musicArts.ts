import type { WorldTopicData } from '../../lib/worldTypes'
import { entry } from './entry'

export const musicArtsTopic: WorldTopicData = {
  id: 'musicArts',
  name: 'الموسيقى والفنون',
  german: 'Musik & Kunst',
  preview: 'آلات وموسيقى وفنون',
  lede: 'الآلات الموسيقية ومفردات الموسيقى والفنون البصرية والمسرح والرقص والأدب والصحافة.',
  categories: [
    {
      id: 'music-sound',
      name: 'الموسيقى',
      german: 'Musik',
      blurb: 'الآلات ومفردات الأداء الموسيقي.',
      types: [
        {
          id: 'music-instruments',
          name: 'الآلات الموسيقية',
          german: 'Musikinstrumente',
          intro: 'آلات وترية ونفخ وإيقاع شائعة.',
          entries: [
            entry('Klavier', 'بيانو', 'كْلَافِير', 'das', 'Klaviere', 'آلة مفاتيح'),
            entry('Gitarre', 'قيثارة', 'غِيتَارِه', 'die', 'Gitarren', 'آلة وترية'),
            entry('Geige', 'كمان', 'غَايْغِه', 'die', 'Geigen', 'آلة وترية بالقوس'),
            entry('Trommel', 'طبل', 'تْرُومِل', 'die', 'Trommeln', 'آلة إيقاع'),
            entry('Flöte', 'ناي', 'فْلُوتِه', 'die', 'Flöten', 'آلة نفخ خشبية'),
            entry('Trompete', 'بوق', 'تْرُومْبِيتِه', 'die', 'Trompeten', 'آلة نفخ نحاسية'),
          ],
        },
        {
          id: 'music-terms',
          name: 'مفردات الموسيقى',
          german: 'Musikbegriffe',
          intro: 'النغمات والفرق الموسيقية والأغاني.',
          entries: [
            entry('Note', 'نغمة', 'نُوتِه', 'die', 'Noten', 'صوت له ارتفاع محدّد'),
            entry('Orchester', 'أوركسترا', 'أُورْكِسْتِر', 'das', null, 'فرقة موسيقية كبيرة'),
            entry('Lied', 'أغنية', 'لِيد', 'das', 'Lieder', 'قطعة غنائية قصيرة'),
            entry('Melodie', 'لحن', 'مِيلُودِي', 'die', 'Melodien', 'تسلسل نغمي'),
          ],
        },
      ],
    },
    {
      id: 'music-visual',
      name: 'الفنون البصرية',
      german: 'Bildende Kunst',
      blurb: 'الرسم والنحت والمتاحف وصالات العرض والمسرح.',
      types: [
        {
          id: 'music-painting',
          name: 'الرسم والنحت',
          german: 'Malerei & Bildhauerei',
          intro: 'أعمال فنية تُصنع باليد وتُعرض.',
          entries: [
            entry('Malerei', 'فن التصوير', 'مَالَرَاي', 'die', 'Malereien', 'فن الرسم بالألوان'),
            entry('Gemälde', 'لوحة', 'غِمِيلْدِه', 'das', null, 'لوحة مرسومة'),
            entry('Skulptur', 'منحوتة', 'سْكُولْبْتُور', 'die', 'Skulpturen', 'عمل فني مجسّم'),
            entry('Zeichnung', 'رسمة', 'تْسَايْشْنُونْغ', 'die', 'Zeichnungen', 'رسم بالقلم أو الرصاص'),
          ],
        },
        {
          id: 'music-venues',
          name: 'أماكن الفن',
          german: 'Kunstorte',
          intro: 'المؤسسات التي تحفظ الفن وتعرضه.',
          entries: [
            entry('Museum', 'متحف', 'مُوزِيُوم', 'das', 'Museen', 'مكان عرض الآثار والفنون'),
            entry('Galerie', 'صالة عرض', 'غَالَرِي', 'die', 'Galerien', 'مكان بيع اللوحات وعرضها'),
            entry('Ausstellung', 'معرض', 'أُوسْشْتِيلُونْغ', 'die', 'Ausstellungen', 'عرض منظم لأعمال فنية'),
            entry('Bühne', 'خشبة مسرح', 'بُونِه', 'die', 'Bühnen', 'مكان الوقوف أمام الجمهور'),
          ],
        },
      ],
    },
    {
      id: 'music-performing',
      name: 'فنون الأداء',
      german: 'Darstellende Kunst',
      blurb: 'المسرح والسينما والرقص.',
      types: [
        {
          id: 'music-theatre-film',
          name: 'المسرح والسينما',
          german: 'Theater & Film',
          intro: 'العرض الحي والفيلم وصنّاعهما.',
          entries: [
            entry('Theater', 'مسرح', 'تِيَاتَر', 'das', null, 'فن التمثيل على الخشبة'),
            entry('Schauspieler', 'ممثل', 'شَاوْشْبِيلَر', 'der', null, 'من يمثّل دورًا'),
            entry('Film', 'فيلم', 'فِيلْم', 'der', 'Filme', 'عمل سينمائي'),
            entry('Regisseur', 'مخرج', 'رِيجِيسُور', 'der', 'Regisseure', 'من يخرج العمل الفني'),
          ],
        },
        {
          id: 'music-dance',
          name: 'الرقص',
          german: 'Tanz',
          intro: 'الرقص وفنّانه والباليه.',
          entries: [
            entry('Tanz', 'رقص', 'تَانْتْس', 'der', 'Tänze', 'حركة موزونة للجسم'),
            entry('Tänzer', 'راقص', 'تِنْتْسَر', 'der', null, 'من يمتهن الرقص'),
            entry('Ballett', 'باليه', 'بَالِيت', 'das', 'Ballette', 'رقص مسرحي كلاسيكي'),
          ],
        },
      ],
    },
    {
      id: 'music-literature',
      name: 'الأدب والصحافة',
      german: 'Literatur & Presse',
      blurb: 'الكتب والقصائد والصحف والكتّاب.',
      types: [
        {
          id: 'music-books-press',
          name: 'الكتب والصحافة',
          german: 'Bücher & Presse',
          intro: 'أشكال النشر المطبوعة.',
          entries: [
            entry('Buch', 'كتاب', 'بُوخ', 'das', 'Bücher', 'عمل مطبوع طويل'),
            entry('Roman', 'رواية', 'رُومَان', 'der', 'Romane', 'قصة طويلة'),
            entry('Gedicht', 'قصيدة', 'غِدِيشْت', 'das', 'Gedichte', 'نص شعري'),
            entry('Zeitung', 'صحيفة', 'تْسَايْتُونْغ', 'die', 'Zeitungen', 'نشرة إخبارية يومية'),
            entry('Zeitschrift', 'مجلة', 'تْسَايْتْشْرِيفْت', 'die', 'Zeitschriften', 'دورية مطبوعة'),
          ],
        },
        {
          id: 'music-reading-writing',
          name: 'الكتابة والقراءة',
          german: 'Schreiben & Lesen',
          intro: 'مؤلف النص وقارئه وشكل الحكاية.',
          entries: [
            entry('Autor', 'مؤلف', 'أُوتُور', 'der', 'Autoren', 'من يكتب نصًا'),
            entry('Leser', 'قارئ', 'لِيزَر', 'der', null, 'من يقرأ نصًا'),
            entry('Erzählung', 'حكاية', 'إِيرْتْسِيلُونْغ', 'die', 'Erzählungen', 'نص قصصي قصير'),
          ],
        },
      ],
    },
  ],
}
