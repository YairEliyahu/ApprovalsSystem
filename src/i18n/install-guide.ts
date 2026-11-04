import type { Locale } from "@/i18n/locale";

export const installGuide: Record<
  Locale,
  {
    title: string;
    lead: string;
    iosTitle: string;
    androidTitle: string;
    ios: string[];
    android: string[];
    button: string;
    added: string;
    later: string;
    promptIos: string;
    promptAndroid: string;
    share: string;
  }
> = {
  he: {
    title: "הוספה למסך הבית",
    lead: "אחרי ההוספה האתר נפתח כמו אפליקציה, בלי שורת הכתובת של הדפדפן.",
    iosTitle: "אייפון",
    androidTitle: "אנדרואיד",
    ios: ["פותחים את האתר בספארי.", "לוחצים על כפתור השיתוף.", "בוחרים «הוסף למסך הבית».", "לוחצים «הוסף»."],
    android: ["פותחים את האתר בכרום.", "לוחצים על תפריט שלוש הנקודות.", "בוחרים «התקנת אפליקציה» או «הוסף למסך הבית».", "מאשרים."],
    button: "התקנה",
    added: "הוספתי",
    later: "אחר כך",
    promptIos: "אייפון: שיתוף, ואז «הוסף למסך הבית».",
    promptAndroid: "אנדרואיד: תפריט שלוש הנקודות, ואז «התקנת אפליקציה».",
    share: "פתיחת השיתוף",
  },
  ar: {
    title: "الإضافة إلى الشاشة الرئيسية",
    lead: "بعد الإضافة يُفتح الموقع كتطبيق، من دون شريط عنوان المتصفح.",
    iosTitle: "آيفون",
    androidTitle: "أندرويد",
    ios: ["افتح الموقع في سفاري.", "اضغط زر المشاركة.", "اختر «إضافة إلى الشاشة الرئيسية».", "اضغط «إضافة»."],
    android: ["افتح الموقع في كروم.", "اضغط قائمة النقاط الثلاث.", "اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».", "أكد."],
    button: "تثبيت",
    added: "أضفتها",
    later: "لاحقاً",
    promptIos: "آيفون: المشاركة، ثم «إضافة إلى الشاشة الرئيسية».",
    promptAndroid: "أندرويد: قائمة النقاط الثلاث، ثم «تثبيت التطبيق».",
    share: "فتح المشاركة",
  },
  en: {
    title: "Add to the home screen",
    lead: "After adding it, the site opens like an app, without the browser address bar.",
    iosTitle: "iPhone",
    androidTitle: "Android",
    ios: ["Open the site in Safari.", "Tap the share button.", "Choose Add to Home Screen.", "Tap Add."],
    android: ["Open the site in Chrome.", "Tap the three-dot menu.", "Choose Install app or Add to Home screen.", "Confirm."],
    button: "Install",
    added: "I added it",
    later: "Later",
    promptIos: "iPhone: Share, then Add to Home Screen.",
    promptAndroid: "Android: the three-dot menu, then Install app.",
    share: "Open share",
  },
};
