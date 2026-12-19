import type { WorldTopicData } from '../../lib/worldTypes'
import { entry } from './entry'

export const bodyTopic: WorldTopicData = {
  id: 'body',
  name: 'جسم الإنسان والحواس',
  german: 'Menschlicher Körper & Sinne',
  preview: 'أعضاء وحواس ووظائف',
  lede: 'أجهزة الجسم وأعضاؤه الظاهرة والداخلية ووظائفه الخمس الحواس، مع المصطلح الطبي حيث يختلف عن الاسم الشائع.',
  categories: [
    {
      id: 'body-systems',
      name: 'أجهزة الجسم',
      german: 'Organsysteme',
      blurb: 'الدورة والتنفس والهضم وأعضاء الجسم الكبرى.',
      types: [
        {
          id: 'body-circulation-breath',
          name: 'الدورة والتنفس',
          german: 'Kreislauf & Atmung',
          intro: 'القلب والأوعية والرئتان.',
          entries: [
            entry('Herz', 'قلب', 'هِرْتْس', 'das', 'Herzen', 'عضلة تضخّ الدم'),
            entry('Blut', 'دم', 'بْلُوت', 'das', null, 'سائل ينقل الأكسجين والغذاء'),
            entry('Lunge', 'رئة', 'لُونْغِه', 'die', 'Lungen', 'عضو التنفس'),
            entry('Ader', 'وعاء دموي', 'آدَر', 'die', 'Adern', 'أنبوب ينقل الدم'),
          ],
        },
        {
          id: 'body-digestion',
          name: 'الهضم',
          german: 'Verdauung',
          intro: 'الأعضاء التي تفكّك الطعام وتمتصّه.',
          entries: [
            entry('Magen', 'معدة', 'مَاغِن', 'der', 'Mägen', 'عضو هضم الطعام'),
            entry('Darm', 'أمعاء', 'دَارْم', 'der', 'Därme', 'عضو يمتص الغذاء'),
            entry('Leber', 'كبد', 'لِيبَر', 'die', 'Lebern', 'عضو ينقّي الدم'),
          ],
        },
      ],
    },
    {
      id: 'body-parts',
      name: 'أعضاء الجسم',
      german: 'Körperteile',
      blurb: 'الرأس والحواس والأطراف التي نراها ونلمسها.',
      types: [
        {
          id: 'body-head',
          name: 'الرأس والحواس',
          german: 'Kopf & Sinnesorgane',
          intro: 'أعضاء الرأس التي نأكل بها ونسمع ونرى.',
          entries: [
            entry('Kopf', 'رأس', 'كُوبْف', 'der', 'Köpfe', 'أعلى الجسم'),
            entry('Auge', 'عين', 'أُوغِه', 'das', 'Augen', 'عضو البصر'),
            entry('Ohr', 'أذن', 'أُور', 'das', 'Ohren', 'عضو السمع'),
            entry('Nase', 'أنف', 'نَازِه', 'die', 'Nasen', 'عضو الشم'),
            entry('Zahn', 'سن', 'تْسَان', 'der', 'Zähne', 'عضو المضغ'),
          ],
        },
        {
          id: 'body-limbs',
          name: 'الأطراف',
          german: 'Arme & Beine',
          intro: 'الأطراف العلوية والسفلية والأصابع.',
          entries: [
            entry('Arm', 'ذراع', 'أَرْم', 'der', 'Arme', 'الطرف العلوي'),
            entry('Hand', 'يد', 'هَانْد', 'die', 'Hände', 'كفّ اليد وأصابعها'),
            entry('Bein', 'ساق', 'بَايْن', 'das', 'Beine', 'الطرف السفلي'),
            entry('Fuß', 'قدم', 'فُوس', 'der', 'Füße', 'نهاية الساق'),
            entry('Finger', 'إصبع', 'فِينْغَر', 'der', null, 'عضو اللمس والإمساك'),
          ],
        },
      ],
    },
    {
      id: 'body-organs',
      name: 'أعضاء ووظائف',
      german: 'Innere Organe & Funktionen',
      blurb: 'الأعضاء الداخلية والعمليات الحيوية المستمرة.',
      types: [
        {
          id: 'body-inner-organs',
          name: 'أعضاء داخلية',
          german: 'Innere Organe',
          intro: 'أعضاء داخلية مهمة مع مصطلحاتها الطبية.',
          entries: [
            entry('Gehirn', 'دماغ', 'غِهِيرْن', 'das', 'Gehirne', 'مركز الجهاز العصبي'),
            entry('Kehlkopf', 'حنجرة', 'كِيلْكُوبْف', 'der', 'Kehlköpfe', 'عضو الصوت', {
              scientific: 'Larynx',
            }),
            entry('Speiseröhre', 'مريء', 'شْبَايْزِه رُورِه', 'die', 'Speiseröhren', 'أنبوب الطعام', {
              scientific: 'Ösophagus',
            }),
            entry('Haut', 'جلد', 'هَاوْت', 'die', 'Häute', 'أكبر عضو في الجسم'),
          ],
        },
        {
          id: 'body-functions',
          name: 'وظائف الجسم',
          german: 'Körperfunktionen',
          intro: 'أسماء العمليات الحيوية في الجسم.',
          entries: [
            entry('Atmung', 'تنفس', 'أَتْمُونْغ', 'die', null, 'إدخال الهواء إلى الرئتين'),
            entry('Verdauung', 'هضم', 'فِيرْدَاوُونْغ', 'die', null, 'تفكيك الطعام في الجسم'),
            entry('Blutkreislauf', 'دورة دموية', 'بْلُوتْكْرَايْزْلَاوْف', 'der', null, 'حركة الدم في الجسم'),
            entry('Puls', 'نبض', 'بُولْس', 'der', 'Pulse', 'خفقان الشرايين'),
          ],
        },
      ],
    },
    {
      id: 'body-senses-health',
      name: 'الحواس والصحة',
      german: 'Sinne & Gesundheit',
      blurb: 'الحواس الخمس وكلمات الصحة والمرض.',
      types: [
        {
          id: 'body-five-senses',
          name: 'الحواس الخمس',
          german: 'Die fünf Sinne',
          intro: 'أسماء الحواس الخمس في الألمانية.',
          entries: [
            entry('Sehen', 'بصر', 'زِيهِن', 'das', null, 'حاسة العين'),
            entry('Hören', 'سمع', 'هُورِن', 'das', null, 'حاسة الأذن'),
            entry('Riechen', 'شمّ', 'رِيشِن', 'das', null, 'حاسة الأنف'),
            entry('Schmecken', 'تذوّق', 'شْمِكِن', 'das', null, 'حاسة اللسان'),
            entry('Fühlen', 'لمس', 'فُولِن', 'das', null, 'حاسة الجلد'),
          ],
        },
        {
          id: 'body-health',
          name: 'الصحة والمرض',
          german: 'Gesundheit & Krankheit',
          intro: 'كلمات أساسية عن حال الجسم.',
          entries: [
            entry('Gesundheit', 'صحة', 'غِزُونْتْهَايْت', 'die', null, 'سلامة الجسم'),
            entry('Krankheit', 'مرض', 'كْرَانْكْهَايْت', 'die', 'Krankheiten', 'خلل في صحة الجسم'),
            entry('Fieber', 'حمّى', 'فِيبَر', 'das', null, 'ارتفاع حرارة الجسم'),
          ],
        },
      ],
    },
  ],
}
