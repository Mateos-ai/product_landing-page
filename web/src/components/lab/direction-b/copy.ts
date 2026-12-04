// LAB Direction B ("Product precision"): the few strings this lab page needs that are not in home.json.
// Product microcopy only (sample data in the satellite planes, the goal reader's labels) and the lab strip.
// Every claim on the page still comes from src/i18n/<locale>/home.json.
import type { Locale } from '../../../i18n';

export type DbCopy = typeof EN;

const EN = {
  bar: { title: 'Lab · Direction B, “Product precision”.', note: 'A prototype, not a live page.', live: 'Live home', other: 'עברית', all: 'All prototypes' },
  tag: { preview: 'Product preview', sample: 'Sample data' },
  approval: {
    app: 'Mate via WhatsApp', id: 'Quote <bdi>Q-1042</bdi> · ready for approval', cust: 'Customer <bdi>#4471</bdi>',
    items: '120 × SKU-2210 · safety gloves M', disc: 'Discount 8% · <bdi>R-01</bdi> max 10%', total: 'Total', amount: '$7,176',
    done: 'Approved', who: 'Dana K.', time: '09:41',
  },
  fix: {
    head: 'Fix approved', body: 'Stock is now checked in parallel.', fc: 'Forecast by Jan 15', without: 'Without fix', with: 'With fix',
    a: '78%', b: '91%', log: 'Approved by Dana K. · rule <bdi>R-11</bdi> · logged',
  },
  spec: {
    label: 'Your goal', reading: 'Mate reads', target: 'Target', metric: 'Metric', deadline: 'Deadline',
    ok: 'A number and a date. That’s the spec.', noNum: 'Add the number you want to reach.', noDate: 'Add the date you want it by.',
    noBoth: 'Add a number and a date.', none: 'not set', samples: 'Try a goal from',
    sample: [
      ['Sales quotes', 'Get 90% of quotes out within 4 hours by January 15.'],
      ['Insurance', 'Answer 90% of complete claims in 2 days by March 31.'],
      ['Distribution', 'Confirm 98% of orders the same day by March 1.'],
      ['Manufacturing', 'Key 95% of orders the same day by February 1.'],
    ] as [string, string][],
  },
  how: { range: 'Stage' },
  way: { from: 'X-ray from', price: '$990', yours: 'Bring your goal' },
  rev: {
    old: 'Old way', ours: 'Our way',
    rows: [
      ['Builds to', 'replace a flow', 'achieve a business goal'],
      ['Starts with', 'a tool: CRM, app, bot, Excel, dashboard', 'a number and a date'],
      ['Built', 'tool on tool, with no target', 'back from the goal, down to your data'],
      ['Checked', 'when someone asks why', 'every day, against the number'],
    ] as [string, string, string][],
  },
};

const HE: DbCopy = {
  bar: { title: 'מעבדה · כיוון B, „דיוק מוצרי”.', note: 'אב-טיפוס, לא עמוד חי.', live: 'דף הבית החי', other: 'English', all: 'כל אבות הטיפוס' },
  tag: { preview: 'תצוגה מקדימה', sample: 'נתוני דוגמה' },
  approval: {
    app: 'Mate בוואטסאפ', id: 'הצעת מחיר <bdi>Q-1042</bdi> · מוכנה לאישור', cust: 'לקוח <bdi>#4471</bdi>',
    items: '<bdi>120 × SKU-2210</bdi> · כפפות מגן, מידה M', disc: 'הנחה 8% · <bdi>R-01</bdi> עד 10%', total: 'סה״כ', amount: '$7,176',
    done: 'אושר', who: 'דנה ק.', time: '09:41',
  },
  fix: {
    head: 'התיקון אושר', body: 'המלאי נבדק עכשיו במקביל.', fc: 'תחזית עד 15 בינואר', without: 'בלי תיקון', with: 'עם תיקון',
    a: '78%', b: '91%', log: 'אושר על ידי דנה ק. · כלל <bdi>R-11</bdi> · מתועד',
  },
  spec: {
    label: 'היעד שלכם', reading: 'Mate קורא', target: 'יעד', metric: 'מדד', deadline: 'תאריך יעד',
    ok: 'מספר ותאריך. זה כל האפיון.', noNum: 'הוסיפו את המספר שאתם רוצים להשיג.', noDate: 'הוסיפו עד מתי.',
    noBoth: 'הוסיפו מספר ותאריך.', none: 'לא הוגדר', samples: 'נסו יעד מתחום',
    sample: [
      ['הצעות מחיר', 'להוציא 90% מהצעות המחיר תוך 4 שעות עד 15 בינואר.'],
      ['ביטוח', 'לענות על 90% מהתביעות המלאות תוך יומיים עד 31 במרץ.'],
      ['הפצה', 'לאשר 98% מההזמנות באותו יום עד 1 במרץ.'],
      ['תעשייה', 'להקליד 95% מההזמנות באותו יום עד 1 בפברואר.'],
    ],
  },
  how: { range: 'שלב' },
  way: { from: '<bdi>X-ray</bdi> החל מ-', price: '$990', yours: 'הביאו את היעד שלכם' },
  rev: {
    old: 'הדרך הישנה', ours: 'הדרך שלנו',
    rows: [
      ['בונים כדי', 'להחליף תהליך', 'להשיג יעד עסקי'],
      ['נקודת ההתחלה', 'כלי: <bdi>CRM</bdi>, אפליקציה, בוט, אקסל, דשבורד', 'מספר ותאריך'],
      ['נבנה', 'כלי על כלי, בלי יעד', 'לאחור מהיעד, עד הנתונים שלכם'],
      ['נבדק', 'כשמישהו שואל למה', 'כל יום, מול המספר'],
    ],
  },
};

export const dbCopy = (l: Locale): DbCopy => (l === 'he' ? HE : EN);
