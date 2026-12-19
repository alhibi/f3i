import type { WorldTopicData } from '../../lib/worldTypes'
import { entry } from './entry'

export const professionsTopic: WorldTopicData = {
  id: 'professions',
  name: 'المهن والحرف والأدوات المهنية',
  german: 'Berufe, Handwerk & Werkzeuge',
  preview: 'مهن وحرف وأدوات عمل',
  lede: 'مجالات العمل والمهن وأماكنها وكلمات التوظيف والعقد، ثم الأدوات المهنية في الورشة والعيادة.',
  categories: [
    {
      id: 'professions-fields',
      name: 'مجالات العمل',
      german: 'Berufsfelder',
      blurb: 'مهن الحرف والبناء والرعاية الصحية.',
      types: [
        {
          id: 'professions-crafts',
          name: 'حرف وبناء',
          german: 'Handwerk & Bau',
          intro: 'مهن تصنع وتبني وتصلح.',
          entries: [
            entry('Tischler', 'نجار', 'تِشْلَر', 'der', null, 'حرفي يصنع الأثاث'),
            entry('Maurer', 'بنّاء', 'مَاوْرَر', 'der', null, 'حرفي يبني الجدران'),
            entry('Elektriker', 'كهربائي', 'إِلِكْتْرِيكَر', 'der', null, 'حرفي يمدّ الكهرباء'),
            entry('Bäcker', 'خبّاز', 'بِيكَر', 'der', null, 'حرفي يخبز الخبز'),
          ],
        },
        {
          id: 'professions-health',
          name: 'الصحة',
          german: 'Gesundheit',
          intro: 'مهن تعتني بصحة الناس.',
          entries: [
            entry('Arzt', 'طبيب', 'أَرْتْسْت', 'der', 'Ärzte', 'من يعالج المرضى'),
            entry('Zahnarzt', 'طبيب أسنان', 'تْسَانْأَرْتْسْت', 'der', 'Zahnärzte', 'من يعالج الأسنان'),
            entry('Pflegekraft', 'ممرض رعاية', 'بْفْلِيغِه كْرَافْت', 'die', 'Pflegekräfte', 'من يرعى المرضى'),
          ],
        },
      ],
    },
    {
      id: 'professions-jobs',
      name: 'المهن وأماكن العمل',
      german: 'Berufe & Arbeitsorte',
      blurb: 'مهن الخدمات والمكتب والتعليم والتجارة.',
      types: [
        {
          id: 'professions-services',
          name: 'مهن خدمية',
          german: 'Dienstleistungen',
          intro: 'مهن يومية نتعامل معها في السوق والمطعم والشارع.',
          entries: [
            entry('Friseur', 'حلّاق', 'فْرِيزُور', 'der', 'Friseure', 'من يقصّ الشعر'),
            entry('Koch', 'طبّاخ', 'كُوخ', 'der', 'Köche', 'من يعدّ الطعام في المطعم'),
            entry('Kellner', 'نادل', 'كِيلْنَر', 'der', null, 'من يخدم في المطعم'),
            entry('Polizist', 'شرطي', 'بُولِيتْسِيسْت', 'der', 'Polizisten', 'رجل أمن'),
          ],
        },
        {
          id: 'professions-office',
          name: 'مكتب وتعليم وتجارة',
          german: 'Büro, Bildung & Handel',
          intro: 'مهن علمية وإدارية وتجارية.',
          entries: [
            entry('Lehrer', 'معلّم', 'لِيرَر', 'der', null, 'من يعلّم في المدرسة'),
            entry('Ingenieur', 'مهندس', 'إِنْجِينْيُور', 'der', 'Ingenieure', 'من يصمّم المنشآت والتقنيات'),
            entry('Anwalt', 'محامي', 'أَنْفَالْت', 'der', 'Anwälte', 'من يدافع عن حقوق موكّله'),
            entry('Verkäufer', 'بائع', 'فِيرْكُويْفَر', 'der', null, 'من يبيع في المتجر'),
          ],
        },
      ],
    },
    {
      id: 'professions-work',
      name: 'عالم العمل',
      german: 'Arbeitswelt',
      blurb: 'كلمات التوظيف والعقد والراتب وساعات العمل.',
      types: [
        {
          id: 'professions-application',
          name: 'التوظيف والعقد',
          german: 'Bewerbung & Vertrag',
          intro: 'ما تحتاجه للحصول على عمل.',
          entries: [
            entry('Bewerbung', 'طلب توظيف', 'بِفِيرْبُونْغ', 'die', 'Bewerbungen', 'طلب الحصول على عمل'),
            entry('Lebenslauf', 'سيرة ذاتية', 'لِيبِنْزْلَاوْف', 'der', 'Lebensläufe', 'ملخّص الخبرة والتعليم'),
            entry('Vertrag', 'عقد', 'فِيرْتْرَاغ', 'der', 'Verträge', 'اتفاق ملزم بين طرفين'),
            entry('Gehalt', 'راتب', 'غِهَالْت', 'das', 'Gehälter', 'أجر شهري ثابت'),
          ],
        },
        {
          id: 'professions-hours',
          name: 'المهنة وساعات العمل',
          german: 'Beruf & Arbeitszeit',
          intro: 'مفردات عن العمل والدوام والراحة.',
          entries: [
            entry('Beruf', 'مهنة', 'بِيرُوف', 'der', 'Berufe', 'عمل يدوم ويعطي دخلًا'),
            entry('Feierabend', 'انتهاء يوم العمل', 'فَايْرَه آبِنْت', 'der', null, 'وقت الراحة بعد العمل'),
            entry('Überstunde', 'ساعة عمل إضافية', 'أُوبَرْشْتُونْدِه', 'die', 'Überstunden', 'ساعة عمل فوق الدوام'),
            entry('Teilzeit', 'عمل جزئي', 'تَايْلْتْسَايْت', 'die', null, 'عمل بعدد ساعات أقل'),
          ],
        },
      ],
    },
    {
      id: 'professions-tools',
      name: 'الأدوات المهنية',
      german: 'Berufswerkzeuge',
      blurb: 'أدوات الحماية واللحام والفحص الطبي في مواقع العمل.',
      types: [
        {
          id: 'professions-workshop-tools',
          name: 'أدوات الورشة والسلامة',
          german: 'Werkstatt & Sicherheit',
          intro: 'تجهيزات تحمي العامل وتُستخدم في التصنيع.',
          entries: [
            entry('Schutzhelm', 'خوذة سلامة', 'شُوتْسْهِيلْم', 'der', 'Schutzhelme', 'خوذة تحمي الرأس'),
            entry('Schweißgerät', 'جهاز لحام', 'شْفَايْسْغِرِيت', 'das', 'Schweißgeräte', 'جهاز يلحم المعادن'),
            entry('Schutzbrille', 'نظارة واقية', 'شُوتْسْبْرِيلِه', 'die', 'Schutzbrillen', 'نظارة تحمي العينين'),
          ],
        },
        {
          id: 'professions-medical-tools',
          name: 'أدوات طبية وتقنية',
          german: 'Medizin & Technik',
          intro: 'أدوات تُستخدم في الفحص والعلاج.',
          entries: [
            entry('Stethoskop', 'سمّاعة طبية', 'شْتِيتُوسْكُوب', 'das', 'Stethoskope', 'أداة الاستماع إلى القلب والرئتين'),
            entry('Spritze', 'حقنة', 'شْبْرِيتْسِه', 'die', 'Spritzen', 'أداة للحقن'),
            entry('Werkbank', 'طاولة عمل', 'فِيرْكْبَانْك', 'die', 'Werkbänke', 'طاولة تثبيت العمل'),
          ],
        },
      ],
    },
  ],
}
