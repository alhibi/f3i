import type { SenseExample } from '../lib/nounTypes'

/**
 * One example for each noun sense that no case example is tagged with.
 * Key: `${noun.id}:${senseNumber}` (1-based). The noun merges it into
 * `sense.examples`, so every meaning in the app has a sentence of its own.
 */
export const NOUN_SENSE_EXAMPLES: Record<string, SenseExample> = {
  'wasser:2': {
    de: 'Wir fuhren mit dem Boot über das offene Wasser bis zur Insel.',
    ar: 'أبحرنا بالقارب فوق المياه المفتوحة حتى الجزيرة.',
  },
  'essen:3': {
    de: 'Am Sonntag kommt die ganze Familie zum Essen.',
    ar: 'يوم الأحد تأتي العائلة كلها إلى الغداء.',
  },
  'stuhl:2': {
    de: 'Nach der Wahl erhielt die Partei einen weiteren Stuhl im Rat.',
    ar: 'بعد الانتخابات حصل الحزب على مقعد إضافي في المجلس.',
  },
  'tuer:2': {
    de: 'Ein Auslandspraktikum öffnet dir viele Türen.',
    ar: 'التدريب العملي في الخارج يفتح لك أبوابًا كثيرة.',
  },
  'fenster:2': {
    de: 'Bitte zahlen Sie am Fenster Nummer drei.',
    ar: 'يرجى الدفع عند الشباك رقم ثلاثة.',
  },
  'haus:3': {
    de: 'Das Haus hat dem neuen Gesetz mit großer Mehrheit zugestimmt.',
    ar: 'وافق المجلس على القانون الجديد بأغلبية كبيرة.',
  },
  'kueche:2': {
    de: 'In der Küche des Hotels arbeiten zwölf Köche.',
    ar: 'في مطبخ الفندق يعمل اثنا عشر طاهيًا.',
  },
  'kueche:3': {
    de: 'Die italienische Küche ist für ihre Pasta bekannt.',
    ar: 'المطبخ الإيطالي معروف بالباستا.',
  },
  'bad:2': {
    de: 'Im Sommer gehen wir jeden Samstag ins Bad.',
    ar: 'في الصيف نذهب كل سبت إلى المسبح.',
  },
  'bad:3': {
    de: 'Die Stadt ist ein bekanntes Bad mit Thermalquellen.',
    ar: 'المدينة منتجع علاجي معروف بعيونه الساخنة.',
  },
  'auto:2': {
    de: 'Ein neues Auto ist für viele eine Frage des Status.',
    ar: 'السيارة الجديدة مسألة مكانة بالنسبة لكثيرين.',
  },
  'zug:2': {
    de: 'Schließ bitte das Fenster, hier ist ein unangenehmer Zug.',
    ar: 'أغلق النافذة من فضلك، فهناك تيار هواء مزعج هنا.',
  },
  'zug:3': {
    de: 'Hilfsbereitschaft ist ein schöner Zug an ihr.',
    ar: 'روح المساعدة سمة جميلة فيها.',
  },
  'bus:2': {
    de: 'Der Bus bringt die Gruppe direkt nach Berlin.',
    ar: 'تنقل الحافلة المجموعة مباشرة إلى برلين.',
  },
  'fahrrad:2': {
    de: 'Er trainiert jeden Morgen auf dem Fahrrad im Fitnessstudio.',
    ar: 'يتدرب كل صباح على الدراجة في صالة الرياضة.',
  },
  'land:3': {
    de: 'Die Bauern bewirtschaften das Land seit Generationen.',
    ar: 'يزرع الفلاحون الأرض منذ أجيال.',
  },
  'schule:3': {
    de: 'Die Frankfurter Schule hat das Denken der Soziologie geprägt.',
    ar: 'مدرسة فرانكفورت أثّرت في الفكر السوسيولوجي.',
  },
  'familie:3': {
    de: 'Die drei Brüder gehören zur selben Familie und teilen dieselbe Geschichte.',
    ar: 'الإخوة الثلاثة ينتمون إلى العائلة نفسها ويتشاركون التاريخ ذاته.',
  },
  'mutter:2': {
    de: 'Die Natur ist die Mutter aller Dinge.',
    ar: 'الطبيعة أمّ كل الأشياء.',
  },
  'vater:2': {
    de: 'Konrad Duden gilt als Vater der deutschen Rechtschreibung.',
    ar: 'يُعتبر كونراد دودن مؤسس الإملاء الألماني.',
  },
  'kind:3': {
    de: 'Diese Erfindung ist ein Kind des Zufalls.',
    ar: 'هذا الاختراع ابن الصدفة.',
  },
  'freund:2': {
    de: 'Sie hat einen neuen Freund, aber sie wohnen noch nicht zusammen.',
    ar: 'لديها شريك جديد، لكنهما لا يسكنان معًا بعد.',
  },
  'freund:3': {
    de: 'In der Krise zeigte er sich als wahrer Freund.',
    ar: 'في الأزمة أظهر نفسه صديقًا حقيقيًا.',
  },
  'woche:2': {
    de: 'In der letzten Woche vor den Ferien hatten wir jeden Tag acht Stunden Unterricht.',
    ar: 'في أسبوع الدراسة الأخير قبل العطلة كان لدينا ثماني حصص كل يوم.',
  },
  'jahr:3': {
    de: 'Sie wiederholt das Jahr, weil sie die Prüfung nicht bestanden hat.',
    ar: 'تعيد السنة الدراسية لأنها لم تنجح في الامتحان.',
  },
  'stunde:3': {
    de: 'In der Stunde der Not helfen alle zusammen.',
    ar: 'في ساعة الشدة يتعاون الجميع.',
  },
  'zeit:2': {
    de: 'In der Zeit der Aufklärung veränderte sich das Denken in Europa.',
    ar: 'في عصر التنوير تغيّر الفكر في أوروبا.',
  },
  'zeit:3': {
    de: 'Im Deutschen gibt es sechs Zeiten.',
    ar: 'في الألمانية ستة أزمنة.',
  },
  'wetter:2': {
    de: 'Nach dem Streit ist das Wetter in der Firma angespannt.',
    ar: 'بعد الخلاف، الجو متوتر في الشركة.',
  },
  'sitzung:2': {
    de: 'Die nächste Sitzung des Bundestages beginnt im September.',
    ar: 'تبدأ الدورة البرلمانية المقبلة للبوندستاغ في سبتمبر.',
  },
  'ausbildung:2': {
    de: 'Sie hat eine Ausbildung als Krankenpflegerin.',
    ar: 'لديها مؤهل تدريب مهني كممرضة.',
  },
  'freundschaft:2': {
    de: 'Zwischen den beiden Ländern besteht seit Jahrzehnten eine enge Freundschaft.',
    ar: 'بين البلدين صداقة وثيقة منذ عقود.',
  },
  'museum:2': {
    de: 'Das Museum besitzt eine der größten Sammlungen Europas.',
    ar: 'يمتلك المتحف واحدة من أكبر المجموعات في أوروبا.',
  },
  'feiertag:2': {
    de: 'Weihnachten ist der wichtigste religiöse Feiertag in Deutschland.',
    ar: 'عيد الميلاد هو أهم عيد ديني في ألمانيا.',
  },
  'buch:2': {
    de: 'Über die Ausgaben führen wir genau Buch.',
    ar: 'نسجّل النفقات بدقة في الدفاتر.',
  },
  'konto:2': {
    de: 'Legen Sie ein Konto an, um Kommentare zu schreiben.',
    ar: 'أنشئ حسابًا لتكتب التعليقات.',
  },
  'medikament:2': {
    de: 'Der Arzt hat ihm ein starkes Medikament gegen die Schmerzen verschrieben.',
    ar: 'وصف له الطبيب دواءً قويًا لتسكين الألم.',
  },
  'gesundheit:2': {
    de: 'Sauberes Wasser ist entscheidend für die öffentliche Gesundheit.',
    ar: 'المياه النظيفة أساسية للصحة العامة.',
  },
  'kopf:2': {
    de: 'Die Kosten pro Kopf sind in diesem Jahr gestiegen.',
    ar: 'ارتفعت التكلفة للفرد الواحد هذا العام.',
  },
  'hand:2': {
    de: 'Das Haus ist in privater Hand.',
    ar: 'المنزل في ملكية خاصة.',
  },
  'auge:2': {
    de: 'Sie hat ein gutes Auge für Details.',
    ar: 'لديها عين جيدة لملاحظة التفاصيل.',
  },
  'kleidung:2': {
    de: 'Die Herstellung von Kleidung ist ein wichtiger Wirtschaftszweig.',
    ar: 'صناعة الملابس قطاع اقتصادي مهم.',
  },
  'reise:2': {
    de: 'Er liebt die Reise mehr als das Ankommen.',
    ar: 'يحب السفر أكثر من الوصول.',
  },
  'steuer:2': {
    de: 'Die hohe Steuer nimmt einen großen Teil ihres Gehalts weg.',
    ar: 'الضريبة المرتفعة تلتهم جزءًا كبيرًا من راتبها.',
  },
  'herausforderung:2': {
    de: 'Der Satz war eine bewusste Herausforderung an seinen Gegner.',
    ar: 'كانت العبارة استفزازًا متعمدًا لخصمه.',
  },
  'entwicklung:2': {
    de: 'Diese Entwicklung des Herstellers spart viel Energie.',
    ar: 'هذا التطوير من الشركة المصنعة يوفر طاقة كثيرة.',
  },
  'verantwortung:2': {
    de: 'Der Minister übernimmt die Verantwortung gegenüber dem Parlament.',
    ar: 'يتحمل الوزير المسؤولية أمام البرلمان.',
  },
}
