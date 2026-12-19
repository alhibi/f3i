import type { WorldTopicData } from '../../lib/worldTypes'
import { entry } from './entry'

export const scienceTechTopic: WorldTopicData = {
  id: 'scienceTech',
  name: 'العلوم والتكنولوجيا',
  german: 'Wissenschaft & Technik',
  preview: 'فيزياء وحاسوب وابتكار',
  lede: 'فروع العلم وطرق البحث والطاقة والمادة والبرمجيات والآلات والاختراعات وأخلاقيات التقنية.',
  categories: [
    {
      id: 'science-disciplines',
      name: 'العلوم وطرق البحث',
      german: 'Wissenschaften & Forschung',
      blurb: 'فروع المعرفة الأساسية وخطوات البحث العلمي.',
      types: [
        {
          id: 'science-fields',
          name: 'فروع العلم',
          german: 'Disziplinen',
          intro: 'أسماء العلوم الأساسية في المدرسة والجامعة.',
          entries: [
            entry('Physik', 'فيزياء', 'فُوزِيك', 'die', null, 'علم الطاقة والمادة والحركة'),
            entry('Chemie', 'كيمياء', 'شِيمِي', 'die', null, 'علم المواد وتفاعلاتها'),
            entry('Biologie', 'أحياء', 'بِيُّولُوغِي', 'die', null, 'علم الكائنات الحية'),
            entry('Mathematik', 'رياضيات', 'مَاتِمَاتِيك', 'die', null, 'علم الأعداد والأشكال'),
          ],
        },
        {
          id: 'science-method',
          name: 'البحث العلمي',
          german: 'Wissenschaftliches Arbeiten',
          intro: 'كيف نختبر الفكرة ونقيس النتيجة.',
          entries: [
            entry('Experiment', 'تجربة', 'إِكْسْبِيرِمِنْت', 'das', 'Experimente', 'اختبار علمي منظم'),
            entry('Hypothese', 'فرضية', 'هُوبُوتِيزِه', 'die', 'Hypothesen', 'تفسير مبدئي قابل للاختبار'),
            entry('Messung', 'قياس', 'مِيسُونْغ', 'die', 'Messungen', 'تحديد مقدار شيء'),
            entry('Labor', 'مختبر', 'لَابُور', 'das', 'Labore', 'مكان إجراء التجارب'),
          ],
        },
      ],
    },
    {
      id: 'science-matter-energy',
      name: 'الطاقة والمادة',
      german: 'Energie & Materie',
      blurb: 'الكهرباء والطاقة وبنية المادة وحالاتها.',
      types: [
        {
          id: 'science-energy',
          name: 'الطاقة والكهرباء',
          german: 'Energie & Strom',
          intro: 'أشكال الطاقة وتخزينها.',
          entries: [
            entry('Energie', 'طاقة', 'إِنِرْغِي', 'die', 'Energien', 'قدرة على إنجاز عمل'),
            entry('Strom', 'تيار كهربائي', 'شْتْرُوم', 'der', 'Ströme', 'حركة الشحنات الكهربائية'),
            entry('Batterie', 'بطارية', 'بَاتَرِي', 'die', 'Batterien', 'مخزن للطاقة الكهربائية'),
          ],
        },
        {
          id: 'science-atoms',
          name: 'المادة',
          german: 'Materie',
          intro: 'مكوّنات المادة وحالاتها.',
          entries: [
            entry('Atom', 'ذرة', 'أَتُوم', 'das', 'Atome', 'أصغر وحدة لعنصر كيميائي'),
            entry('Molekül', 'جزيء', 'مُولِيكُول', 'das', 'Moleküle', 'تجمّع ذرّات مترابطة'),
            entry('Gas', 'غاز', 'غَاس', 'das', 'Gase', 'حالة للمادة بلا شكل ثابت'),
          ],
        },
      ],
    },
    {
      id: 'science-technology',
      name: 'التقنية',
      german: 'Technik',
      blurb: 'الحواسيب والإنترنت والآلات والابتكارات.',
      types: [
        {
          id: 'science-digital',
          name: 'الحاسوب والرقميات',
          german: 'Computer & Digitales',
          intro: 'أجهزة الحوسبة والبرامج والإنترنت.',
          entries: [
            entry('Computer', 'حاسوب', 'كُومْبْيُوتَر', 'der', null, 'جهاز لمعالجة البيانات'),
            entry('Internet', 'إنترنت', 'إِنْتَرْنِيت', 'das', null, 'شبكة عالمية للحواسيب'),
            entry('Roboter', 'إنسان آلي', 'رُوبُوتَر', 'der', null, 'آلة تنفّذ مهامًا تلقائيًا'),
            entry('Programm', 'برنامج', 'بْرُوغْرَام', 'das', 'Programme', 'تعليمات تشغيل الحاسوب'),
          ],
        },
        {
          id: 'science-devices',
          name: 'آلات وأجهزة',
          german: 'Maschinen & Geräte',
          intro: 'آلات وابتكارات تقنية حديثة.',
          entries: [
            entry('Maschine', 'آلة', 'مَاشِينِه', 'die', 'Maschinen', 'جهاز ينفّذ عملًا ميكانيكيًا'),
            entry('Generator', 'مولّد', 'غِينِرَاتُور', 'der', 'Generatoren', 'جهاز يحوّل الحركة إلى كهرباء'),
            entry('Laser', 'ليزر', 'لَايْزَر', 'der', null, 'شعاع ضوئي مركّز'),
            entry('Chip', 'شريحة إلكترونية', 'تْشِيب', 'der', 'Chips', 'قطعة إلكترونية صغيرة'),
          ],
        },
      ],
    },
    {
      id: 'science-innovation',
      name: 'الابتكار والمجتمع',
      german: 'Innovation & Gesellschaft',
      blurb: 'كيف يتقدّم العلم وتأثيره في المجتمع.',
      types: [
        {
          id: 'science-research-words',
          name: 'الاكتشاف والابتكار',
          german: 'Forschung & Erfindung',
          intro: 'كلمات تقدّم المعرفة وإنتاج الجديد.',
          entries: [
            entry('Forschung', 'بحث علمي', 'فُورْشُونْغ', 'die', null, 'دراسة منظمة لظاهرة'),
            entry('Erfindung', 'اختراع', 'إِيرْفِينْدُونْغ', 'die', 'Erfindungen', 'شيء جديد يُصنع أول مرة'),
            entry('Entdeckung', 'اكتشاف', 'إِنْتْدِيكُونْغ', 'die', 'Entdeckungen', 'كشف شيء كان مجهولًا'),
            entry('Modell', 'نموذج', 'مُودِيل', 'das', 'Modelle', 'تمثيل مبسّط لظاهرة'),
          ],
        },
        {
          id: 'science-society',
          name: 'التقنية والمجتمع',
          german: 'Technik & Gesellschaft',
          intro: 'مفاهيم التقنية وأمانها وحماية البيانات.',
          entries: [
            entry('Technik', 'تقنية', 'تِشْنِيك', 'die', 'Techniken', 'تطبيق المعرفة العلمية'),
            entry('Sicherheit', 'أمان', 'زِيشَرْهَايْت', 'die', null, 'الحماية من الخطر'),
            entry('Datenschutz', 'حماية البيانات', 'دَاتِنْشُوتْس', 'der', null, 'حفظ خصوصية المعلومات'),
          ],
        },
      ],
    },
  ],
}
