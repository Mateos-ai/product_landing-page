// LAB Direction A: the few strings this direction adds around the real home copy (src/i18n/<locale>/home.json, which
// it uses for every claim). Captions describe what a picture or a preview shows; nothing here makes a new claim.
import type { Locale } from '../../../i18n';

const EN = {
  lab: { title: 'Direction A, “Industrial editorial” (home)', look: 'Photographs of Israeli industry (placeholders), the title on a fixed axis, previews framed as exhibits. Signature: the goal sentence, with five sample goals.' },
  audience: 'For owner-led companies of 20 to 1,000 people, with no CTO.',
  price: 'X-ray from $990',
  placeholder: 'Placeholder photos — to be replaced with real site photos.',
  placeholderOne: 'Placeholder photo — to be replaced with real site photos.',
  mastCap: 'Kfar Menachem metal factory, Afikim wood factory, Port of Ashdod, Neot Mordechai shoe factory; 1948 to 1971.',
  alt: {
    factory: 'Workers at lathes on a long metal-factory floor under a sawtooth roof.',
    wood: 'A worker feeding a log into a saw in a wood factory.',
    port: 'Crates of oranges lowered by crane into a ship’s hold at a port.',
    shoes: 'Four workers at a long table, assembling shoes by hand.',
    warehouse: 'An empty warehouse hall with steel trusses and shelving.',
    canning: 'Women in aprons working at tables in a bright canning hall.',
    welder: 'A welder in goggles at work, sparks at the torch.',
  },
  m1Cap: '<b>The goal comes first.</b> Mate reads the number and the date, builds seven steps in the systems already there, asks Dana&nbsp;K. to approve, and keeps score: 51% in week 5 of 10.',
  m1Tag: 'Product preview with sample data.',
  k2Cap: 'Two block towers. The old way stacks tools with no target until it falls. Our way places the goal first and builds down to your data.',
  ways: [{ label: 'Old way', s: 'Build to replace a flow.' }, { label: 'Our way', s: 'Build to achieve a business goal.' }],
  pick: 'Sample goals',
  pickNames: { quotes: 'Quotes', insurance: 'Insurance', manufacturing: 'Manufacturing', logistics: 'Logistics', construction: 'Construction' } as Record<string, string>,
  pickMore: { quotes: 'Take the tour', insurance: 'MateOS for insurance', manufacturing: 'MateOS for manufacturing', logistics: 'MateOS for logistics', construction: 'MateOS for construction' } as Record<string, string>,
  ann: { target: 'Number', metric: 'Metric', date: 'Date' },
  warehouseCap: 'Maats central warehouse, Bat Yam, 1950s.',
  canningCap: 'Canning hall, Kibbutz Givat Brenner, 1939.',
  m4Cap: 'Seven steps, built back from goal G-01, in the mailbox, the ERP (read-only) and WhatsApp.',
  m5Cap: 'Week 5 of 10: 51% against a 90% target. Mate found the slow step and proposed a fix; Dana&nbsp;K. approved it.',
  welderCap: 'A welder in the metal workshop of Kibbutz HaZorea, 1937.',
  m7Cap: 'Dana K. approves quote Q-1042 on WhatsApp. The audit trail logs it.',
  ladderLead: 'Then',
  credits: 'Photographs: Zoltan Kluger, Moshe Milner, Fritz Cohen and unknown photographers, via the Government Press Office, PikiWiki Israel and Wikimedia Commons. Public domain.',
  creditsLink: 'Sources',
};

type Copy = typeof EN;

const HE: Copy = {
  lab: EN.lab,
  audience: 'לחברות בבעלות יזם, <span class="v7-nw">מ-20</span> עד <bdi>1,000</bdi> עובדים, בלי CTO.',
  price: '<bdi>X-ray</bdi> החל <span class="v7-nw">מ-990</span> דולר',
  placeholder: 'תמונות זמניות — יוחלפו בתמונות אמיתיות מהשטח.',
  placeholderOne: 'תמונה זמנית — תוחלף בתמונה אמיתית מהשטח.',
  mastCap: 'מפעל המתכת בכפר מנחם, מפעל העץ באפיקים, נמל אשדוד, מפעל הנעליים בנאות מרדכי; <bdi>1948</bdi> עד <bdi>1971</bdi>.',
  alt: {
    factory: 'עובדים ליד מחרטות ברצפת ייצור ארוכה של מפעל מתכת.',
    wood: 'עובד מזין בול עץ למסור במפעל עץ.',
    port: 'ארגזי תפוזים מורדים במנוף לבטן אונייה בנמל.',
    shoes: 'ארבעה עובדים ליד שולחן ארוך, מרכיבים נעליים בעבודת יד.',
    warehouse: 'אולם מחסן ריק עם קורות פלדה ומדפים.',
    canning: 'נשים בסינרים עובדות ליד שולחנות באולם שימורים מואר.',
    welder: 'רתכת במשקפי מגן בעבודה, ניצוצות ליד המבער.',
  },
  m1Cap: '<b>קודם היעד.</b> Mate קורא את המספר ואת התאריך, בונה שבעה שלבים במערכות שכבר קיימות, מבקש מדנה&nbsp;ק. לאשר, ועוקב אחרי התוצאה: <bdi>51%</bdi> בשבוע <bdi>5</bdi> מתוך <bdi>10</bdi>.',
  m1Tag: 'תצוגת מוצר עם נתונים לדוגמה.',
  k2Cap: 'שני מגדלי קוביות. בדרך הישנה מערמים כלים בלי יעד עד שהמגדל נופל. בדרך שלנו מציבים קודם את היעד ובונים כלפי מטה, עד הנתונים שלכם.',
  ways: [{ label: 'הדרך הישנה', s: 'בונים כדי להחליף תהליך.' }, { label: 'הדרך שלנו', s: 'בונים כדי להשיג יעד עסקי.' }],
  pick: 'יעדים לדוגמה',
  pickNames: { quotes: 'הצעות מחיר', insurance: 'ביטוח', manufacturing: 'תעשייה', logistics: 'לוגיסטיקה', construction: 'בנייה' },
  pickMore: { quotes: 'לסיור במוצר', insurance: 'MateOS לביטוח', manufacturing: 'MateOS לתעשייה', logistics: 'MateOS ללוגיסטיקה', construction: 'MateOS לבנייה ונדל"ן' },
  ann: { target: 'מספר', metric: 'מדד', date: 'תאריך' },
  warehouseCap: 'המחסן המרכזי של מע"ץ, בת ים, שנות החמישים.',
  canningCap: 'אולם השימורים בקיבוץ גבעת ברנר, <bdi>1939</bdi>.',
  m4Cap: 'שבעה שלבים, שנבנו לאחור מיעד <bdi>G-01</bdi>, במייל, <span class="v7-nw">ב-ERP</span> (קריאה בלבד) ובוואטסאפ.',
  m5Cap: 'שבוע <bdi>5</bdi> מתוך <bdi>10</bdi>: <bdi>51%</bdi> מול יעד של <bdi>90%</bdi>. Mate מצא את השלב האיטי והציע תיקון; דנה&nbsp;ק. אישרה.',
  welderCap: 'רתכת בבית המלאכה למתכת בקיבוץ הזורע, <bdi>1937</bdi>.',
  m7Cap: 'דנה ק. מאשרת את הצעת המחיר <bdi>Q-1042</bdi> בוואטסאפ. הפעולה נרשמת ביומן הביקורת.',
  ladderLead: 'ואחר כך',
  credits: 'צילומים: זולטן קלוגר, משה מילנר, פריץ כהן וצלמים לא ידועים, באדיבות לשכת העיתונות הממשלתית, פיקיוויקי ו-Wikimedia Commons. נחלת הכלל.',
  creditsLink: 'מקורות',
};

export const copy = (locale: Locale): Copy => (locale === 'he' ? HE : EN);
