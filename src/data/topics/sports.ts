import type { WorldTopicData } from '../../lib/worldTypes'
import { entry } from './entry'

export const sportsTopic: WorldTopicData = {
  id: 'sports',
  name: 'الرياضة والحركة',
  german: 'Sport & Bewegung',
  preview: 'رياضات ومنافسات ولياقة',
  lede: 'أنواع الرياضة والمنافسات والفرق والملاعب والتدريب واللياقة البدنية والصحة.',
  categories: [
    {
      id: 'sports-kinds',
      name: 'أنواع الرياضة',
      german: 'Sportarten',
      blurb: 'رياضات الكرة والماء والجري والقفز.',
      types: [
        {
          id: 'sports-ball',
          name: 'رياضات الكرة',
          german: 'Ballsport',
          intro: 'أشهر الألعاب التي تُلعب بالكرة.',
          entries: [
            entry('Fußball', 'كرة القدم', 'فُوسْبَال', 'der', null, 'لعبة جماعية بالكرة والقدمين', {
              note: 'يُستعمل غالبًا بلا جمع بمعنى اللعبة.',
            }),
            entry('Handball', 'كرة اليد', 'هَانْتْبَال', 'der', null, 'لعبة جماعية باليدين', {
              note: 'يُستعمل غالبًا بلا جمع بمعنى اللعبة.',
            }),
            entry('Basketball', 'كرة السلة', 'بَاسْكِتْبَال', 'der', null, 'لعبة تسديد الكرة في السلة', {
              note: 'يُستعمل غالبًا بلا جمع بمعنى اللعبة.',
            }),
            entry('Tennis', 'تنس', 'تِينِس', 'das', null, 'لعبة مضرب بلا حواجز'),
          ],
        },
        {
          id: 'sports-athletics-water',
          name: 'ألعاب القوى والماء والدراجات',
          german: 'Leichtathletik, Wasser & Radsport',
          intro: 'الجري والقفز والسباحة وركوب الدراجة.',
          entries: [
            entry('Schwimmen', 'سباحة', 'شْفِيمِن', 'das', null, 'رياضة الماء'),
            entry('Laufen', 'جري', 'لَاوْفِن', 'das', null, 'رياضة الجري'),
            entry('Sprung', 'قفزة', 'شْبْرُونْغ', 'der', 'Sprünge', 'اندفاع الجسم في الهواء'),
            entry('Radfahren', 'ركوب الدراجة', 'رَاتْفَارِن', 'das', null, 'رياضة الدراجة'),
          ],
        },
      ],
    },
    {
      id: 'sports-competition',
      name: 'المنافسة',
      german: 'Wettkampf',
      blurb: 'المباريات والفرق والحكام والبطولات.',
      types: [
        {
          id: 'sports-play-rules',
          name: 'المباراة والفريق',
          german: 'Spiel & Team',
          intro: 'عناصر المباراة من فريق وحكم وأهداف.',
          entries: [
            entry('Spiel', 'مباراة', 'شْبِيل', 'das', 'Spiele', 'لقاء رياضي بين فريقين'),
            entry('Mannschaft', 'فريق', 'مَانْشَافْت', 'die', 'Mannschaften', 'مجموعة لاعبين'),
            entry('Schiedsrichter', 'حكم', 'شِيدْسْرِشْتَر', 'der', null, 'من يطبّق قواعد اللعبة'),
            entry('Tor', 'هدف', 'تُور', 'das', 'Tore', 'تسجيل النقطة في المرمى'),
          ],
        },
        {
          id: 'sports-tournaments',
          name: 'المنافسات والنتائج',
          german: 'Wettbewerb & Ergebnis',
          intro: 'كلمات الفوز والخسارة والبطولة.',
          entries: [
            entry('Wettkampf', 'منافسة', 'فِتْكَامْبْف', 'der', 'Wettkämpfe', 'لقاء تنافسي'),
            entry('Meisterschaft', 'بطولة', 'مَايْسْتَرْشَافْت', 'die', 'Meisterschaften', 'منافسة لتحديد البطل'),
            entry('Sieg', 'فوز', 'زِيغ', 'der', 'Siege', 'غلبة على المنافس'),
            entry('Niederlage', 'خسارة', 'نِيدَرْلَاغِه', 'die', 'Niederlagen', 'عدم الفوز في المنافسة'),
          ],
        },
      ],
    },
    {
      id: 'sports-fitness',
      name: 'اللياقة والتدريب',
      german: 'Training & Orte',
      blurb: 'التمارين والعضلات وأماكن ممارسة الرياضة.',
      types: [
        {
          id: 'sports-training',
          name: 'التدريب واللياقة',
          german: 'Training & Kondition',
          intro: 'مفردات التمرين وقوة الجسم وتحملّه.',
          entries: [
            entry('Training', 'تدريب', 'تْرِينِينْغ', 'das', 'Trainings', 'تمارين منتظمة لتطوير الأداء'),
            entry('Übung', 'تمرين', 'أُوبُونْغ', 'die', 'Übungen', 'حركة متكررة للتدريب'),
            entry('Muskel', 'عضلة', 'مُوسْكِل', 'der', 'Muskeln', 'نسيج يحرّك الجسم'),
            entry('Ausdauer', 'تحمّل', 'أَوْسْدَاوَر', 'die', null, 'قدرة على الجهد الطويل'),
          ],
        },
        {
          id: 'sports-places',
          name: 'أماكن الرياضة',
          german: 'Sportorte',
          intro: 'الملاعب والصالات والمسبح.',
          entries: [
            entry('Stadion', 'ملعب', 'شْتَادْيُون', 'das', 'Stadien', 'ملعب كبير بمدرجات'),
            entry('Turnhalle', 'صالة رياضية', 'تُورْنْهَالِه', 'die', 'Turnhallen', 'قاعة للتمارين الداخلية'),
            entry('Schwimmbad', 'مسبح', 'شْفِيمْبَاد', 'das', 'Schwimmbäder', 'حوض سباحة'),
            entry('Sportplatz', 'ملعب رياضي', 'شْبُورْتْبْلَاتْس', 'der', 'Sportplätze', 'ساحة مفتوحة للرياضة'),
          ],
        },
      ],
    },
    {
      id: 'sports-body',
      name: 'الحركة والصحة',
      german: 'Bewegung & Gesundheit',
      blurb: 'الحركة والتوازن واللياقة والإصابات.',
      types: [
        {
          id: 'sports-movement',
          name: 'علم الحركة',
          german: 'Bewegung',
          intro: 'مفاهيم الحركة والتوازن والتمدد.',
          entries: [
            entry('Bewegung', 'حركة', 'بِفِيغُونْغ', 'die', 'Bewegungen', 'تغيّر موضع الجسم'),
            entry('Dehnung', 'تمدد', 'دِينُونْغ', 'die', 'Dehnungen', 'إطالة العضلة'),
            entry('Gleichgewicht', 'توازن', 'غْلَايْشْغِيفِيشْت', 'das', null, 'ثبات الجسم دون سقوط'),
          ],
        },
        {
          id: 'sports-health',
          name: 'اللياقة والصحة',
          german: 'Fitness & Verletzungen',
          intro: 'كلمات اللياقة الرياضية والإصابة.',
          entries: [
            entry('Fitness', 'لياقة بدنية', 'فِيتْنِس', 'die', null, 'قدرة الجسم على الأداء'),
            entry('Sport', 'رياضة', 'شْبُورْت', 'der', null, 'نشاط بدني منظم'),
            entry('Verletzung', 'إصابة', 'فِيرْلِيتْسُونْغ', 'die', 'Verletzungen', 'ضرر في الجسم'),
          ],
        },
      ],
    },
  ],
}
