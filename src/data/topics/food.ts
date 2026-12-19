import type { WorldTopicData } from '../../lib/worldTypes'
import { entry } from './entry'

export const foodTopic: WorldTopicData = {
  id: 'food',
  name: 'الأطعمة والمأكولات',
  german: 'Essen & Lebensmittel',
  preview: 'خبز وفواكه ووجبات',
  lede: 'الأطعمة الأساسية والخضار والفواكه واللحوم والوجبات والمذاق وأدوات المطبخ، مع الاسم الشائع والمصطلح العلمي لبعض المواد.',
  categories: [
    {
      id: 'food-staples',
      name: 'الأطعمة الأساسية',
      german: 'Grundnahrungsmittel',
      blurb: 'الخبز والحبوب والألبان والبيض التي تدوم في المطبخ.',
      types: [
        {
          id: 'food-bread-grain',
          name: 'الخبز والحبوب',
          german: 'Brot & Getreide',
          intro: 'أساس المائدة الألمانية من الدقيق والخبز.',
          entries: [
            entry('Brot', 'خبز', 'بْرُوت', 'das', 'Brote', 'غذاء من الدقيق والماء'),
            entry('Brötchen', 'خبز صغير', 'بْرُوتْشِين', 'das', null, 'لفة خبز صغيرة'),
            entry('Mehl', 'طحين', 'مِيل', 'das', null, 'مسحوق الحبوب'),
            entry('Reis', 'أرز', 'رَايْس', 'der', null, 'حبّ غذائي', {
              note: 'طعام أساسي؛ وشجر الأرز يُسمى Zeder.',
            }),
          ],
        },
        {
          id: 'food-dairy-eggs',
          name: 'الألبان والبيض',
          german: 'Milchprodukte & Eier',
          intro: 'الحليب ومشتقاته والبيض.',
          entries: [
            entry('Milch', 'حليب', 'مِيلْش', 'die', null, 'سائل أبيض من الحيوان'),
            entry('Käse', 'جبن', 'كِيزِه', 'der', null, 'غذاء مصنوع من الحليب'),
            entry('Butter', 'زبدة', 'بُوتَر', 'die', null, 'دهن من الحليب'),
            entry('Ei', 'بيضة', 'أَيْ', 'das', 'Eier', 'بيضة الطائر'),
          ],
        },
      ],
    },
    {
      id: 'food-produce',
      name: 'الخضار والفواكه',
      german: 'Obst & Gemüse',
      blurb: 'ما يأتي من البستان والحقل.',
      types: [
        {
          id: 'food-fruit',
          name: 'الفواكه',
          german: 'Obst',
          intro: 'فواكه شائعة في البيوت والأسواق.',
          entries: [
            entry('Apfel', 'تفاحة', 'أَبْفِل', 'der', 'Äpfel', 'فاكهة شجرة التفاح'),
            entry('Birne', 'كمثرى', 'بِيرْنِه', 'die', 'Birnen', 'فاكهة على شكل كمثرى'),
            entry('Banane', 'موز', 'بَانَانِه', 'die', 'Bananen', 'فاكهة استوائية'),
            entry('Erdbeere', 'فراولة', 'إِيرْتْبِيرِه', 'die', 'Erdbeeren', 'فاكهة حمراء صغيرة'),
          ],
        },
        {
          id: 'food-vegetables',
          name: 'الخضار',
          german: 'Gemüse',
          intro: 'خضار الجذور والثمار الشائعة.',
          entries: [
            entry('Kartoffel', 'بطاطس', 'كَارْتُوفِل', 'die', 'Kartoffeln', 'درنة نشوية'),
            entry('Tomate', 'طماطم', 'تُومَاتِه', 'die', 'Tomaten', 'ثمرة خضارية حمراء'),
            entry('Zwiebel', 'بصل', 'تْسْفِيبِل', 'die', 'Zwiebeln', 'بصلة خضارية'),
          ],
        },
      ],
    },
    {
      id: 'food-meals',
      name: 'اللحوم والوجبات',
      german: 'Fleisch & Mahlzeiten',
      blurb: 'اللحوم والوجبات اليومية والمواد التي تعطي الطعم.',
      types: [
        {
          id: 'food-meat-fish',
          name: 'اللحوم والأسماك',
          german: 'Fleisch & Fisch',
          intro: 'أطعمة بروتينية من الحيوان والماء.',
          entries: [
            entry('Fleisch', 'لحم', 'فْلَايْش', 'das', null, 'غذاء من أنسجة الحيوان'),
            entry('Wurst', 'نقانق', 'فُورْسْت', 'die', 'Würste', 'لحم مفروم في غلاف'),
            entry('Schinken', 'لحم فخذ مقدد', 'شِينْكِن', 'der', null, 'لحم مقدد يُقطع شرائح'),
            entry('Fisch', 'سمك', 'فِش', 'der', 'Fische', 'غذاء من الماء'),
          ],
        },
        {
          id: 'food-meals-taste',
          name: 'الوجبات والمذاق',
          german: 'Mahlzeiten & Würze',
          intro: 'أسماء الوجبات والملح والسكر.',
          entries: [
            entry('Frühstück', 'فطور', 'فْرُوهْشْتُوك', 'das', 'Frühstücke', 'وجبة الصباح'),
            entry('Abendessen', 'عشاء', 'آبِنْتْإِسِن', 'das', null, 'وجبة المساء'),
            entry('Salz', 'ملح', 'زَالْتْس', 'das', null, 'مادة تضفي ملوحة', {
              scientific: 'Natriumchlorid (NaCl)',
            }),
            entry('Zucker', 'سكر', 'تْسُوكَر', 'der', null, 'مادة حلوة المذاق', {
              scientific: 'Saccharose',
            }),
          ],
        },
      ],
    },
    {
      id: 'food-kitchen',
      name: 'المطبخ والطهي',
      german: 'Küche & Kochen',
      blurb: 'أدوات المائدة وكلمات إعداد الطعام.',
      types: [
        {
          id: 'food-tableware',
          name: 'أدوات المائدة',
          german: 'Tischgeschirr & Besteck',
          intro: 'ما نأكل عليه ونشرب به.',
          entries: [
            entry('Teller', 'طبق', 'تِلَّر', 'der', null, 'وعاء مسطّح للطعام'),
            entry('Tasse', 'فنجان', 'تَاسِه', 'die', 'Tassen', 'وعاء صغير للشرب'),
            entry('Messer', 'سكين', 'مِسَر', 'das', null, 'أداة قطع'),
            entry('Gabel', 'شوكة', 'غَابِل', 'die', 'Gabeln', 'أداة للأكل'),
          ],
        },
        {
          id: 'food-cooking',
          name: 'الطهي والوصفات',
          german: 'Kochen & Rezepte',
          intro: 'كلمات تجهيز الطبق وإعطائه نكهة.',
          entries: [
            entry('Rezept', 'وصفة طعام', 'رِتْسِيبْت', 'das', 'Rezepte', 'تعليمات إعداد طبق'),
            entry('Gewürz', 'بهار', 'غِفُورْتْس', 'das', 'Gewürze', 'مادة تعطي نكهة للطعام'),
            entry('Öl', 'زيت', 'أُول', 'das', 'Öle', 'دهن سائل'),
          ],
        },
      ],
    },
  ],
}
