import type { WorldTopicData } from '../../lib/worldTypes'
import { entry } from './entry'

export const weatherTopic: WorldTopicData = {
  id: 'weather',
  name: 'الطقس والظواهر الطبيعية',
  german: 'Wetter & Naturphänomene',
  preview: 'مطر ورياح وعواصف',
  lede: 'حالات السماء والهطول والرياح والظواهر الجوية وأدوات القياس والتنبؤ، مع الكوارث الطبيعية المرتبطة بالطقس.',
  categories: [
    {
      id: 'weather-sky',
      name: 'حالة السماء',
      german: 'Wetterlage',
      blurb: 'ما نراه في السماء من مطر وثلج ورياح وسحب.',
      types: [
        {
          id: 'weather-precipitation',
          name: 'الهطول',
          german: 'Niederschlag',
          intro: 'الماء والجليد اللذان يسقطان من السحاب.',
          entries: [
            entry('Regen', 'مطر', 'رِيغِن', 'der', null, 'ماء يسقط من السحاب', {
              note: 'يُستعمل غالبًا بلا جمع.',
            }),
            entry('Schnee', 'ثلج', 'شْنِيه', 'der', null, 'بلورات جليد تسقط من السماء', {
              note: 'يُستعمل غالبًا بلا جمع.',
            }),
            entry('Hagel', 'برد', 'هَاغِل', 'der', null, 'حبات جليد تسقط مع العاصفة'),
          ],
        },
        {
          id: 'weather-wind',
          name: 'الرياح والسماء',
          german: 'Wind & Himmel',
          intro: 'الرياح والسحب والعواصف الرعدية.',
          entries: [
            entry('Wind', 'ريح', 'فِينْد', 'der', 'Winde', 'هواء متحرك'),
            entry('Sturm', 'عاصفة', 'شْتُورْم', 'der', 'Stürme', 'ريح شديدة'),
            entry('Wolke', 'سحابة', 'فُولْكِه', 'die', 'Wolken', 'كتلة بخار ماء في السماء'),
            entry('Gewitter', 'عاصفة رعدية', 'غِفِتَّر', 'das', null, 'عاصفة مع برق ورعد ومطر'),
          ],
        },
      ],
    },
    {
      id: 'weather-phenomena',
      name: 'الظواهر الجوية',
      german: 'Wetterphänomene',
      blurb: 'الضوء في السماء ودرجات الحرارة والبرودة.',
      types: [
        {
          id: 'weather-light',
          name: 'البرق والضوء',
          german: 'Licht am Himmel',
          intro: 'البرق والرعد وقوس المطر والشمس.',
          entries: [
            entry('Blitz', 'برق', 'بْلِيتْس', 'der', 'Blitze', 'شرارة كهربائية في السماء'),
            entry('Donner', 'رعد', 'دُونَر', 'der', null, 'صوت البرق', {
              note: 'لا جمع شائع له.',
            }),
            entry('Regenbogen', 'قوس قزح', 'رِيغِنْبُوغِن', 'der', 'Regenbögen', 'قوس ألوان بعد المطر'),
            entry('Sonne', 'شمس', 'زُونِه', 'die', 'Sonnen', 'نجم الأرض المضيء'),
          ],
        },
        {
          id: 'weather-temperature',
          name: 'الحرارة والبرودة',
          german: 'Wärme & Kälte',
          intro: 'الشعور بحرارة الجو أو برودته.',
          entries: [
            entry('Hitze', 'حرارة شديدة', 'هِتْسِه', 'die', null, 'ارتفاع شديد في الحرارة'),
            entry('Kälte', 'برودة', 'كِيلْتِه', 'die', null, 'انخفاض في الحرارة'),
            entry('Frost', 'صقيع', 'فْرُوسْت', 'der', 'Fröste', 'تجمد الماء عند انخفاض الحرارة'),
          ],
        },
      ],
    },
    {
      id: 'weather-forecast',
      name: 'التنبؤ والقياس',
      german: 'Vorhersage & Messung',
      blurb: 'كيف نقيس الطقس ونتوقعه ونحذّر من خطره.',
      types: [
        {
          id: 'weather-instruments',
          name: 'أدوات القياس',
          german: 'Messgeräte',
          intro: 'الأجهزة التي ترصد حرارة الجو وضغطه.',
          entries: [
            entry('Thermometer', 'ميزان الحرارة', 'تِرْمُومِيتَر', 'das', null, 'جهاز قياس الحرارة'),
            entry('Barometer', 'مقياس الضغط الجوي', 'بَارُومِيتَر', 'das', null, 'جهاز قياس الضغط الجوي'),
            entry('Wetterstation', 'محطة طقس', 'فِتَّرْشْتَاتْسْيُون', 'die', 'Wetterstationen', 'مكان لقياس أحوال الجو'),
          ],
        },
        {
          id: 'weather-forecast-words',
          name: 'التنبؤ والتحذير',
          german: 'Vorhersage & Warnung',
          intro: 'كلمات الأخبار الجوية والتحذيرات.',
          entries: [
            entry('Wettervorhersage', 'توقعات الطقس', 'فِتَّرْفُورْهِيرْزَاغِه', 'die', 'Wettervorhersagen', 'خبر عن الطقس القادم'),
            entry('Unwetter', 'عاصفة خطرة', 'أُونْفِتَّر', 'das', null, 'طقس شديد الخطر'),
            entry('Warnung', 'تحذير', 'فَارْنُونْغ', 'die', 'Warnungen', 'إشعار بخطر قادم'),
          ],
        },
      ],
    },
    {
      id: 'weather-nature',
      name: 'ظواهر الطبيعة القوية',
      german: 'Naturereignisse',
      blurb: 'عواصف عنيفة وفيضانات وجفاف وانهيارات ثلجية.',
      types: [
        {
          id: 'weather-storms',
          name: 'عواصف ورياح شديدة',
          german: 'Stürme & Winde',
          intro: 'أعنف أشكال الطقس الدوّار والثلجي.',
          entries: [
            entry('Hurrikan', 'إعصار مداري', 'هُورِيكَان', 'der', 'Hurrikane', 'عاصفة مدارية دوارة'),
            entry('Tornado', 'إعصار قمعي', 'تُورْنَادُو', 'der', 'Tornados', 'عمود هواء دوار'),
            entry('Lawine', 'انهيار ثلجي', 'لَافِينِه', 'die', 'Lawinen', 'كتلة ثلج تنزلق من الجبل'),
          ],
        },
        {
          id: 'weather-water',
          name: 'الماء والجفاف',
          german: 'Wasser & Dürre',
          intro: 'زيادة الماء على الأرض ونقصه عنها.',
          entries: [
            entry('Überschwemmung', 'فيضان', 'أُوبَرْشْفِيمُونْغ', 'die', 'Überschwemmungen', 'غمر الماء لليابسة'),
            entry('Dürre', 'قحط', 'دُورِه', 'die', 'Dürren', 'فترة طويلة بلا مطر'),
            entry('Tau', 'ندى', 'تَاو', 'der', null, 'قطرات ماء على النبات صباحًا'),
          ],
        },
      ],
    },
  ],
}
