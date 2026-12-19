import type { WorldTopicData } from '../../lib/worldTypes'
import { entry } from './entry'

export const emotionsTopic: WorldTopicData = {
  id: 'emotions',
  name: 'المشاعر والصفات الإنسانية',
  german: 'Gefühle & Charakter',
  preview: 'مشاعر وطباع وتعبيرات',
  lede: 'المشاعر الأساسية والاجتماعية والصفات الإيجابية والسلبية وتعبيرات الوجه وردود الفعل.',
  categories: [
    {
      id: 'emotions-basic',
      name: 'المشاعر الأساسية',
      german: 'Grundgefühle',
      blurb: 'أقوى المشاعر الإيجابية والسلبية.',
      types: [
        {
          id: 'emotions-positive',
          name: 'مشاعر إيجابية',
          german: 'Positive Gefühle',
          intro: 'ما نشعر به عند الفرح والرضا.',
          entries: [
            entry('Freude', 'فرح', 'فْرُويْدِه', 'die', 'Freuden', 'شعور بالسرور'),
            entry('Glück', 'سعادة', 'غْلُوك', 'das', null, 'شعور بالرضا التام'),
            entry('Liebe', 'حب', 'لِيبِه', 'die', null, 'ميل قلبي قوي'),
            entry('Zufriedenheit', 'رضا', 'تْسُوفْرِيدِنْهَايْت', 'die', null, 'قبول بالواقع واطمئنان'),
          ],
        },
        {
          id: 'emotions-negative',
          name: 'مشاعر سلبية',
          german: 'Negative Gefühle',
          intro: 'ما نشعر به عند الخطر أو الخسارة أو الظلم.',
          entries: [
            entry('Trauer', 'حزن', 'تْرَاوَر', 'die', null, 'ألم نفسي لفقدان'),
            entry('Angst', 'خوف', 'أَنْغْسْت', 'die', 'Ängste', 'شعور بالتهديد'),
            entry('Wut', 'غضب', 'فُوت', 'die', null, 'انفعال شديد'),
            entry('Eifersucht', 'غيرة', 'أَيْفَرْزُوخْت', 'die', null, 'خوف من فقدان محبوب'),
          ],
        },
      ],
    },
    {
      id: 'emotions-social',
      name: 'مشاعر اجتماعية',
      german: 'Soziale Gefühle',
      blurb: 'المشاعر التي تربطنا بالآخرين وتفاجئنا.',
      types: [
        {
          id: 'emotions-towards-others',
          name: 'نحو الآخرين',
          german: 'Gefühle für andere',
          intro: 'الامتنان والتعاطف والخجل والوحدة.',
          entries: [
            entry('Dankbarkeit', 'امتنان', 'دَانْكْبَارْكَايْت', 'die', null, 'شعور بالعرفان'),
            entry('Mitgefühl', 'تعاطف', 'مِيتْغِفُول', 'das', null, 'مشاركة الآخر في ألمه'),
            entry('Scham', 'خجل', 'شَام', 'die', null, 'حياء من خطأ أو عيب'),
            entry('Einsamkeit', 'وحدة', 'أَيْنْزَامْكَايْت', 'die', null, 'شعور بانعدام الرفيق'),
          ],
        },
        {
          id: 'emotions-surprise',
          name: 'المفاجأة والأمل',
          german: 'Überraschung & Hoffnung',
          intro: 'ردّ الفعل على الجديد ورجاء المستقبل.',
          entries: [
            entry('Überraschung', 'مفاجأة', 'أُوبَرْرَاشُونْغ', 'die', 'Überraschungen', 'حدث غير متوقع'),
            entry('Hoffnung', 'أمل', 'هُوفْنُونْغ', 'die', 'Hoffnungen', 'توقّع الخير'),
            entry('Neugier', 'فضول', 'نُويْغِير', 'die', null, 'رغبة في المعرفة'),
            entry('Begeisterung', 'حماس', 'بِغَايْسْتِرُونْغ', 'die', null, 'اندفاع شديد للشيء'),
          ],
        },
      ],
    },
    {
      id: 'emotions-character',
      name: 'الطباع والسلوك',
      german: 'Charakter & Verhalten',
      blurb: 'صفات الإنسان الإيجابية والسلبية.',
      types: [
        {
          id: 'emotions-good-traits',
          name: 'صفات إيجابية',
          german: 'Positive Eigenschaften',
          intro: 'طباع تُحمد في الإنسان.',
          entries: [
            entry('Mut', 'شجاعة', 'مُوت', 'der', null, 'قوة في مواجهة الخطر'),
            entry('Ehrlichkeit', 'صدق', 'إِيرْلِيشْكَايْت', 'die', null, 'قول الحق'),
            entry('Freundlichkeit', 'لطف', 'فْرُويْنْتْلِيشْكَايْت', 'die', null, 'معاملة الناس بلين'),
            entry('Geduld', 'صبر', 'غِدُولْت', 'die', null, 'تحمّل الانتظار والمشقة'),
          ],
        },
        {
          id: 'emotions-bad-traits',
          name: 'صفات سلبية',
          german: 'Negative Eigenschaften',
          intro: 'طباع تُذمّ في الإنسان.',
          entries: [
            entry('Egoismus', 'أنانية', 'إِيغُوإِسْمُوس', 'der', null, 'تفضيل النفس على الآخرين'),
            entry('Sturheit', 'عناد', 'شْتُورْهَايْت', 'die', null, 'تمسّك بالرأي رغم الخطأ'),
            entry('Faulheit', 'كسل', 'فَاوْلْهَايْت', 'die', null, 'تجنّب العمل والجهد'),
            entry('Ungeduld', 'نفاد صبر', 'أُونْغِدُولْت', 'die', null, 'عدم القدرة على الانتظار'),
          ],
        },
      ],
    },
    {
      id: 'emotions-expression',
      name: 'التعبير',
      german: 'Ausdruck & Stimmung',
      blurb: 'تعبيرات الوجه والدموع والمزاج وردود الفعل.',
      types: [
        {
          id: 'emotions-facial',
          name: 'تعبيرات الوجه',
          german: 'Gesichtsausdruck',
          intro: 'الضحك والبكاء والابتسامة والدموع.',
          entries: [
            entry('Lachen', 'ضحك', 'لَاخِن', 'das', null, 'تعبير صوتي عن الفرح'),
            entry('Weinen', 'بكاء', 'فَايْنِن', 'das', null, 'ذرف الدموع'),
            entry('Lächeln', 'ابتسامة', 'لِيشِلْن', 'das', null, 'رفع زوايا الفم برضا'),
            entry('Träne', 'دمعة', 'تْرِينِه', 'die', 'Tränen', 'قطرة ماء من العين'),
          ],
        },
        {
          id: 'emotions-reactions',
          name: 'ردود الفعل والمزاج',
          german: 'Reaktionen & Stimmung',
          intro: 'كلمات الارتياح والانفعال والثقة والمزاج.',
          entries: [
            entry('Erleichterung', 'ارتياح', 'إِيرْلَايْشِتِرُونْغ', 'die', null, 'زوال همّ أو خوف'),
            entry('Aufregung', 'انفعال', 'أَوْفْرِيغُونْغ', 'die', 'Aufregungen', 'اضطراب وتهيّج'),
            entry('Vertrauen', 'ثقة', 'فِيرْتْرَاوِن', 'das', null, 'اطمئنان إلى شخص'),
            entry('Stimmung', 'مزاج', 'شْتِيمُونْغ', 'die', 'Stimmungen', 'حالة نفسية مؤقتة'),
          ],
        },
      ],
    },
  ],
}
