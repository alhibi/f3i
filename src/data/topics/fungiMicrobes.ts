import type { WorldTopicData } from '../../lib/worldTypes'
import { entry } from './entry'

export const fungiMicrobesTopic: WorldTopicData = {
  id: 'fungiMicrobes',
  name: 'الفطريات والكائنات الدقيقة',
  german: 'Pilze & Mikroorganismen',
  preview: 'فطريات وبكتيريا وفيروسات',
  lede: 'الفطريات الكبيرة والمجهرية والبكتيريا والفيروسات وكائنات الخلية الواحدة، مع الاسم العلمي اللاتيني حيث يلزم.',
  categories: [
    {
      id: 'fungi-mushrooms',
      name: 'الفطريات الكبيرة',
      german: 'Großpilze',
      blurb: 'الفطر الذي نراه في الغابة والمطبخ.',
      types: [
        {
          id: 'fungi-edible',
          name: 'فطريات صالحة للأكل',
          german: 'Speisepilze',
          intro: 'أشهر الفطر الصالح للأكل وأسماءه العلمية.',
          entries: [
            entry('Champignon', 'فطر زراعي', 'شَامْبِينْيُون', 'der', 'Champignons', 'فطر أبيض شائع في المطبخ', {
              scientific: 'Agaricus bisporus',
            }),
            entry('Steinpilz', 'فطر البلوط', 'شْتَايْنْبِيلْتْس', 'der', 'Steinpilze', 'فطر غابي لذيذ', {
              scientific: 'Boletus edulis',
            }),
            entry('Pfifferling', 'فطر الكانتاريل', 'بْفِفَّرْلِينْغ', 'der', 'Pfifferlinge', 'فطر أصفر برتقالي', {
              scientific: 'Cantharellus cibarius',
            }),
          ],
        },
        {
          id: 'fungi-poison',
          name: 'فطريات سامة',
          german: 'Giftpilze',
          intro: 'فطر يحمل سمومًا ويجب تمييزه جيدًا.',
          entries: [
            entry('Fliegenpilz', 'فطر الذباب', 'فْلِيغِنْبِيلْتْس', 'der', 'Fliegenpilze', 'فطر أحمر ببقع بيضاء سام', {
              scientific: 'Amanita muscaria',
            }),
            entry('Giftpilz', 'فطر سام', 'غِيفْتْبِيلْتْس', 'der', 'Giftpilze', 'فطر يحتوي سمومًا', {
              note: 'الصالح للأكل يُسمى Speisepilz.',
            }),
          ],
        },
      ],
    },
    {
      id: 'fungi-microfungi',
      name: 'الفطريات المجهرية',
      german: 'Kleinpilze',
      blurb: 'الخمائر والعفن وأجزاء الفطر الدقيقة.',
      types: [
        {
          id: 'fungi-yeast-mold',
          name: 'الخمائر والعفن',
          german: 'Hefen & Schimmel',
          intro: 'فطريات دقيقة تدخل في الغذاء أو تظهر عليه.',
          entries: [
            entry('Hefe', 'خميرة', 'هِيفِه', 'die', 'Hefen', 'فطر مجهري يخمّر السكر', {
              scientific: 'Saccharomyces cerevisiae',
            }),
            entry('Schimmel', 'عفن', 'شِيمِل', 'der', null, 'فطر ينمو على الطعام الرطب'),
            entry('Schimmelpilz', 'فطر العفن', 'شِيمِلْبِيلْتْس', 'der', 'Schimmelpilze', 'فطر مجهري يكوّن العفن'),
          ],
        },
        {
          id: 'fungi-spores',
          name: 'التكاثر والأبواغ',
          german: 'Sporen & Myzel',
          intro: 'أجزاء الفطر التي يتكاثر بها وينتشر.',
          entries: [
            entry('Spore', 'بوغ', 'شْبُورِه', 'die', 'Sporen', 'خلية تكاثر دقيقة'),
            entry('Myzel', 'غزل فطري', 'مُوتْسِيل', 'das', 'Myzelien', 'شبكة خيوط الفطر'),
            entry('Fruchtkörper', 'جسم مثمر', 'فْرُوخْتْكُورْبَر', 'der', null, 'الجزء الظاهر من الفطر'),
          ],
        },
      ],
    },
    {
      id: 'fungi-bacteria',
      name: 'البكتيريا',
      german: 'Bakterien',
      blurb: 'كائنات مجهرية وحيدة الخلية، نافعة وضارة.',
      types: [
        {
          id: 'fungi-good-bacteria',
          name: 'بكتيريا نافعة',
          german: 'Nützliche Bakterien',
          intro: 'بكتيريا تدخل في الغذاء وتحمي الجسم.',
          entries: [
            entry('Bakterium', 'بكتيريا', 'بَكْتِيرْيُوم', 'das', 'Bakterien', 'كائن مجهري وحيد الخلية'),
            entry('Milchsäurebakterium', 'بكتيريا حمض اللاكتيك', 'مِيلْشْزُويْرِه بَكْتِيرْيُوم', 'das', 'Milchsäurebakterien', 'بكتيريا تخمّر الحليب'),
            entry('Darmflora', 'نبيت الأمعاء', 'دَارْمْفْلُورَا', 'die', null, 'البكتيريا النافعة في الأمعاء'),
          ],
        },
        {
          id: 'fungi-bad-bacteria',
          name: 'بكتيريا ممرضة',
          german: 'Krankheitserreger',
          intro: 'بكتيريا قد تسبب التهابات وتسممًا غذائيًا.',
          entries: [
            entry('Kolibakterium', 'بكتيريا القولون', 'كُولِيبَكْتِيرْيُوم', 'das', 'Kolibakterien', 'بكتيريا شائعة في الأمعاء', {
              scientific: 'Escherichia coli',
            }),
            entry('Salmonelle', 'سلمونيلا', 'زَالْمُونِلِه', 'die', 'Salmonellen', 'بكتيريا تسبب تسممًا غذائيًا'),
            entry('Streptokokke', 'بكتيريا عقدية', 'شْتْرِيبْتُوكُوكِه', 'die', 'Streptokokken', 'بكتيريا كروية السلسلة'),
          ],
        },
      ],
    },
    {
      id: 'fungi-viruses',
      name: 'الفيروسات والكائنات الدقيقة',
      german: 'Viren & Einzeller',
      blurb: 'فيروسات وكائنات دقيقة أخرى لا تُرى بالعين.',
      types: [
        {
          id: 'fungi-viruses-list',
          name: 'الفيروسات',
          german: 'Viren',
          intro: 'فيروسات معروفة وأسماء أشهرها.',
          entries: [
            entry('Virus', 'فيروس', 'فِيرُوس', 'das', 'Viren', 'كائن دقيق يتكاثر داخل الخلايا', {
              note: 'جمعه Viren وليس Virusen.',
            }),
            entry('Grippevirus', 'فيروس الإنفلونزا', 'غْرِيبِه فِيرُوس', 'das', 'Grippeviren', 'فيروس يسبب الإنفلونزا'),
            entry('Coronavirus', 'فيروس كورونا', 'كُورُونَا فِيرُوس', 'das', 'Coronaviren', 'فيروس تاجي الشكل'),
          ],
        },
        {
          id: 'fungi-protists',
          name: 'كائنات دقيقة أخرى',
          german: 'Weitere Mikroorganismen',
          intro: 'كائنات وحيدة الخلية ومصطلحات عامة.',
          entries: [
            entry('Amöbe', 'أميبا', 'أَمُوبِه', 'die', 'Amöben', 'كائن وحيد الخلية متغيّر الشكل'),
            entry('Einzeller', 'كائن وحيد الخلية', 'أَيْنْتْسِلَّر', 'der', null, 'كائن يتكوّن من خلية واحدة'),
            entry('Mikrobe', 'ميكروب', 'مِيكْرُوبِه', 'die', 'Mikroben', 'كائن دقيق لا يُرى إلا بالمجهر'),
          ],
        },
      ],
    },
  ],
}
