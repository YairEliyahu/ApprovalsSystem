import type { Locale } from "@/i18n/locale";

export type LegalSection = {
  heading: string;
  paragraphs: string[];
};

export type LegalPage = {
  title: string;
  updated: string;
  sections: LegalSection[];
};

export type LegalCopy = {
  termsLink: string;
  privacyLink: string;
  accessibilityLink: string;
  builtBy: string;
  builtByName: string;
  footerNav: string;
  terms: LegalPage;
  privacy: LegalPage;
  accessibility: LegalPage;
};

const contact = "https://yetech.dev/";

export const legalCopy: Record<Locale, LegalCopy> = {
  he: {
    termsLink: "תנאי שימוש",
    privacyLink: "פרטיות",
    accessibilityLink: "נגישות",
    builtBy: "נבנה על ידי",
    builtByName: "yetech.dev",
    footerNav: "מידע משפטי",
    terms: {
      title: "תנאי שימוש",
      updated: "עודכן ב־8 בנובמבר 2026",
      sections: [
        {
          heading: "מה השירות",
          paragraphs: [
            "ApproveFlow הוא ארנק דיגיטלי לאישורים. הנהג מעלה את האישורים שלו, שומר תאריך תוקף, ומפיק ברקוד שפותח מסמך PDF של האישורים שבחר.",
            "השירות נבנה ומופעל על ידי יאיר אליהו באמצעות yetech.dev. השימוש במערכת מהווה הסכמה לתנאים אלה.",
          ],
        },
        {
          heading: "מה השירות לא עושה",
          paragraphs: [
            "המערכת לא בודקת מול משרד הרישוי או כל רשות אחרת שהאישור אמיתי, שלם או בתוקף. היא מציגה את הקובץ שהמשתמש העלה ואת התאריך שהמשתמש הזין.",
            "הצגת הברקוד לקצין בטיחות אינה אישור רשמי של המדינה. האחריות על נכונות המסמך, על התוקף שלו ועל ההחלטה להציג אותו היא של המשתמש.",
          ],
        },
        {
          heading: "החשבון והקבצים",
          paragraphs: [
            "החשבון נפתח באימייל וסיסמה או בחשבון Google. המשתמש אחראי לשמור על פרטי הכניסה ולא להעלות קובץ שאין לו זכות להחזיק בו.",
            "אפשר לשמור אישור בארכיון. קובץ בארכיון נשאר באחסון, יוצא מהרשימה הפעילה, ולא נשלחת עליו תזכורת. אפשר להחזיר אותו לרשימה הפעילה.",
            "מחיקה לצמיתות מוחקת את רשומת האישור ואת הקבצים מהאחסון. אי אפשר לשחזר אותם אחרי האישור בחלון המחיקה.",
          ],
        },
        {
          heading: "הברקוד",
          paragraphs: [
            "הברקוד מוביל לקישור. אפשר לבחור משך קצר, או להשאיר את הקישור פתוח כל עוד יש בין האישורים שנבחרו אישור שעדיין בתוקף. במצב הזה הסריקה מציגה רק אישורים שבתוקף, ואישור שחודש נשאר באותו ברקוד. לתיקייה אפשר גם ברקוד קבוע: אותו קישור, ובכל סריקה נפתחים האישורים שבתוקף בתיקייה באותו רגע. הוספה, העברה או חידוש מתעדכנים בסריקה הבאה. אישור שפג יוצא מהקובץ, והקישור נשאר עד לביטול או למחיקת התיקייה. קישור קצר נשמר אצלנו רק כגיבוב. בברקוד קבוע נשמר גם עותק מוצפן של הקישור, כדי שבעל החשבון יוכל להציג שוב את אותו קוד. יצירת ברקוד קצר חדש מבטלת קישור קצר קודם, ולא מבטלת ברקוד קבוע של תיקייה.",
            "מי שפותח את הקישור רואה PDF של האישורים. אין לשתף קישור עם מי שלא אמור לראות את המסמכים. ביטול הקישור מפסיק את הגישה. בקישור קצר, מחיקה או העברה לארכיון של אישור שמכוסה בו מפסיקה את הקישור. בקישור לפי תוקף, אישור שנמחק או הועבר לארכיון יוצא מהקובץ, והקישור נשאר כל עוד נשאר אישור בתוקף. בברקוד קבוע של תיקייה, אישור שיוצא מהתיקייה, נמחק או עובר לארכיון יוצא מהקובץ בלי לבטל את הקישור.",
          ],
        },
        {
          heading: "תזכורות",
          paragraphs: [
            "תזכורת באימייל נשלחת לפי מספר הימים שנבחר בחשבון, לפני תאריך התוקף שהוזן. זו עזרה בלבד. כשל בשליחה, בשעון או בחיבור לא מאריך את תוקף האישור ולא מעביר את האחריות אלינו.",
          ],
        },
        {
          heading: "זמינות ואחריות",
          paragraphs: [
            "השירות ניתן כפי שהוא. ייתכנו הפסקות, תקלות אחסון או שינוי במסכים. לא מתחייבים שהברקוד ייפתח בכל מכשיר או בכל רשת.",
            "במידה המרבית שמותרת לפי הדין בישראל, לא נהיה אחראים לנזק שנגרם מהסתמכות על מסמך שהועלה, מקישור שפג, או מאישור שלא חודש בזמן.",
          ],
        },
        {
          heading: "הדין",
          paragraphs: [
            "על התנאים חל דין מדינת ישראל. אם סעיף אינו ניתן לאכיפה, שאר התנאים נשארים בתוקף.",
          ],
        },
      ],
    },
    privacy: {
      title: "מדיניות פרטיות",
      updated: "עודכן ב־8 בנובמבר 2026",
      sections: [
        {
          heading: "מי אחראי למידע",
          paragraphs: [
            "המידע האישי במערכת מעובד כדי להפעיל את ApproveFlow. האחראי לפניות הוא יאיר אליהו, באמצעות האתר yetech.dev.",
          ],
        },
        {
          heading: "איזה מידע נשמר",
          paragraphs: [
            "בחשבון נשמרים שם, אימייל, טלפון אם הוזן, וסיסמה רק כגיבוב. בחשבון Google נשמר מזהה החשבון אצל Google, בלי הסיסמה של Google.",
            "לכל אישור נשמרים השם שניתן לו, תאריך התוקף, התיקייה, הקובץ המקורי והעותק שמיועד לצפייה. בקובץ עצמו עשויים להופיע פרטים אישיים, כולל מספר זהות, לפי מה שהמשתמש העלה.",
            "נשמרים גם מועד שליחת תזכורת, כדי לא לשלוח אותה שוב על אותו תוקף, וגיבוב של קישור ברקוד. קישור קצר לא נשמר כטקסט. בברקוד קבוע של תיקייה נשמר גם עותק מוצפן של הקישור, כדי להציג שוב את אותו קוד לבעל החשבון.",
          ],
        },
        {
          heading: "למה משתמשים במידע",
          paragraphs: [
            "המידע משמש לפתיחת החשבון, לשמירת האישורים, להצגתם לבעלים, ליצירת ה־PDF של הברקוד, ולשליחת תזכורת לפני התוקף. לא מוכרים את המידע ולא משתמשים בו לפרסום.",
          ],
        },
        {
          heading: "איפה המידע יושב",
          paragraphs: [
            "המסד נמצא בפרנקפורט. הקבצים נמצאים באחסון פרטי בסטוקהולם, בלי גישה ציבורית. מיילים נשלחים דרך ספק הדואר Resend. אלה ספקים באירופה, והמידע עובר אליהם רק כדי להפעיל את השירות.",
            "התחברות עם Google מעבירה ל־Google את מה שנדרש לאימות, לפי ההגדרות של Google.",
          ],
        },
        {
          heading: "מי רואה אישור",
          paragraphs: [
            "האישורים גלויים לבעל החשבון אחרי התחברות. אדם שקיבל ברקוד רואה רק את המסמך המאוחד, ורק כל עוד הקישור פעיל ולא בוטל. אין לו גישה לחשבון.",
          ],
        },
        {
          heading: "עוגיות",
          paragraphs: [
            "עוגיית התחברות נשמרת בדפדפן כדי לזהות את החשבון. היא חסומה לסקריפטים של הדף. עוגיית שפה שומרת את הבחירה בעברית, בערבית או באנגלית. אין עוגיות פרסום.",
          ],
        },
        {
          heading: "כמה זמן זה נשמר",
          paragraphs: [
            "אישור נשמר עד שהמשתמש מוחק אותו. אישור בארכיון נשמר עד למחיקה. קישור קצר מפסיק לעבוד כשהזמן שנבחר נגמר, כשאין עוד אישור בתוקף מבין מה שנבחר, כשנוצר קישור קצר חדש, או כשהמשתמש מבטל אותו. ברקוד קבוע של תיקייה נשאר עד שהמשתמש מבטל אותו או מוחק את התיקייה, גם אם אין כרגע אישור בתוקף.",
            "אפשר לבקש מחיקה של החשבון ושל הקבצים דרך " + contact + ". נמחק את מה שאפשר למחוק, ונשמור רק מה שהדין מחייב.",
          ],
        },
        {
          heading: "פנייה",
          paragraphs: [
            "לבקשת עיון, תיקון או מחיקה פונים דרך " + contact + ".",
          ],
        },
      ],
    },
    accessibility: {
      title: "הצהרת נגישות",
      updated: "עודכן ב־4 בנובמבר 2026",
      sections: [
        {
          heading: "היעד",
          paragraphs: [
            "ApproveFlow פונה לנהגים ולמי שמציגים אישורים. היעד הוא התאמה לתקן הישראלי 5568 ברמת AA, לפי הנחיות WCAG 2.0.",
            "ההצהרה מתארת את המצב בפועל. היא לא מחליפה תיקון של חסם שנמצא בשימוש.",
          ],
        },
        {
          heading: "מה כבר מותאם",
          paragraphs: [
            "שפת הדף וכיוון הקריאה נקבעים לפי עברית, ערבית או אנגלית. לכפתורים ולשדות יש שמות. מצב האישור כתוב במילים, לא רק בצבע. אפשר לנווט בטפסים במקלדת, וחלון העלאה לא נסגר באמצע העלאה בלי פעולה מפורשת.",
          ],
        },
        {
          heading: "מגבלות ידועות",
          paragraphs: [
            "מסך הכניסה כולל תנועה. הברקוד מוצג כתמונה, והמסמך עצמו נפתח כ־PDF. קובץ שהמשתמש העלה עשוי להיות סריקה בלי טקסט, ואז קורא מסך לא יכול לקרוא את תוכן האישור.",
            "אם נתקלים בחסם, אפשר לפנות דרך " + contact + " ולציין את העמוד, את הדפדפן ואת מה שלא עבד. נטפל בפנייה ונעדכן את ההצהרה אחרי תיקון מהותי.",
          ],
        },
      ],
    },
  },
  ar: {
    termsLink: "شروط الاستخدام",
    privacyLink: "الخصوصية",
    accessibilityLink: "إمكانية الوصول",
    builtBy: "بُني بواسطة",
    builtByName: "yetech.dev",
    footerNav: "معلومات قانونية",
    terms: {
      title: "شروط الاستخدام",
      updated: "حُدّث في 8 نوفمبر 2026",
      sections: [
        {
          heading: "ما الخدمة",
          paragraphs: [
            "ApproveFlow محفظة رقمية للتصاريح. يرفع السائق تصاريحه، ويحفظ تاريخ الانتهاء، وينشئ رمزاً يفتح ملف PDF بالتصاريح التي اختارها.",
            "الخدمة من بناء وتشغيل يائير إلياهو عبر yetech.dev. استخدام النظام موافقة على هذه الشروط.",
          ],
        },
        {
          heading: "ما لا تفعله الخدمة",
          paragraphs: [
            "لا يتحقق النظام لدى سلطة الترخيص أو أي جهة أخرى من أن التصريح أصلي أو كامل أو ساري. يعرض الملف الذي رفعه المستخدم والتاريخ الذي أدخله.",
            "إظهار الرمز لمسؤول السلامة ليس تصريحاً رسمياً من الدولة. صحة المستند وصلاحيته وقرار عرضه تبقى على المستخدم.",
          ],
        },
        {
          heading: "الحساب والملفات",
          paragraphs: [
            "يُفتح الحساب بالبريد وكلمة المرور أو بحساب Google. المستخدم مسؤول عن حفظ بيانات الدخول وعن عدم رفع ملف لا يحق له الاحتفاظ به.",
            "يمكن نقل تصريح إلى الأرشيف. يبقى الملف مخزناً، ويخرج من القائمة النشطة، ولا تُرسل عنه تذكيرات. يمكن إعادته إلى القائمة النشطة.",
            "الحذف النهائي يزيل سجل التصريح والملفات من التخزين. لا يمكن استعادتها بعد التأكيد.",
          ],
        },
        {
          heading: "الرمز",
          paragraphs: [
            "الرمز يفتح رابطاً. يمكن اختيار مدة قصيرة، أو إبقاء الرابط مفتوحاً ما دام بين التصاريح المختارة تصريح ما زال سارياً. في هذا الوضع يعرض المسح التصاريح السارية فقط، والتصريح المجدَّد يبقى على الرمز نفسه. للمجلد أيضاً باركود ثابت: الرابط نفسه، وكل مسح يفتح التصاريح السارية الموجودة في المجلد في تلك اللحظة. الإضافة أو النقل أو التجديد تظهر في المسح التالي. التصريح المنتهي يخرج من الملف، ويبقى الرابط حتى الإلغاء أو حذف المجلد. الرابط القصير يُحفظ لدينا كبصمة فقط. في الباركود الثابت يُحفظ أيضاً نسخة مشفّرة من الرابط حتى يستطيع صاحب الحساب عرض الرمز نفسه مرة أخرى. إنشاء باركود قصير جديد يلغي الرابط القصير السابق، ولا يلغي الباركود الثابت للمجلد.",
            "من يفتح الرابط يرى PDF التصاريح. لا تشارك الرابط مع من لا يجب أن يرى المستندات. إلغاء الرابط يوقف الوصول. في الرابط القصير، حذف تصريح مشمول أو نقله إلى الأرشيف يوقف الرابط. في الرابط حسب الصلاحية يخرج التصريح المحذوف أو المؤرشف من الملف، ويبقى الرابط ما دام هناك تصريح سارٍ. في الباركود الثابت للمجلد، التصريح الذي يخرج من المجلد أو يُحذف أو يُؤرشف يخرج من الملف من دون إلغاء الرابط.",
          ],
        },
        {
          heading: "التذكيرات",
          paragraphs: [
            "يُرسل تذكير بالبريد حسب عدد الأيام المختار في الحساب، قبل تاريخ الانتهاء الذي أدخلته. هذه مساعدة فقط. فشل الإرسال أو الساعة أو الاتصال لا يمدد التصريح ولا ينقل المسؤولية إلينا.",
          ],
        },
        {
          heading: "التوفر والمسؤولية",
          paragraphs: [
            "تُقدَّم الخدمة كما هي. قد تحدث توقفات أو أعطال تخزين أو تغيير في الشاشات. لا نضمن أن يفتح الرمز على كل جهاز أو كل شبكة.",
            "إلى الحد الذي يسمح به القانون في إسرائيل، لا نتحمل ضرراً ناتجاً عن الاعتماد على مستند مرفوع، أو رابط منتهٍ، أو تصريح لم يُجدَّد في وقته.",
          ],
        },
        {
          heading: "القانون",
          paragraphs: ["تسري على هذه الشروط قوانين دولة إسرائيل. إذا تعذر إنفاذ بند، تبقى بقية الشروط سارية."],
        },
      ],
    },
    privacy: {
      title: "سياسة الخصوصية",
      updated: "حُدّث في 8 نوفمبر 2026",
      sections: [
        {
          heading: "من المسؤول عن المعلومات",
          paragraphs: ["تُعالج المعلومات الشخصية لتشغيل ApproveFlow. جهة التواصل هي يائير إلياهو عبر موقع yetech.dev."],
        },
        {
          heading: "ما الذي يُحفظ",
          paragraphs: [
            "في الحساب يُحفظ الاسم والبريد والهاتف إن أُدخل، وكلمة المرور كبصمة فقط. في حساب Google يُحفظ معرّف الحساب لدى Google من دون كلمة مرور Google.",
            "لكل تصريح يُحفظ الاسم الذي أعطيته وتاريخ الانتهاء والمجلد والملف الأصلي والنسخة المعدة للعرض. قد يحتوي الملف على بيانات شخصية، بما فيها رقم هوية، حسب ما رفعه المستخدم.",
            "يُحفظ أيضاً وقت إرسال التذكير حتى لا يُرسل مرة أخرى لنفس تاريخ الانتهاء، وبصمة رابط الرمز. الرابط القصير لا يُحفظ كنص. في الباركود الثابت للمجلد تُحفظ أيضاً نسخة مشفّرة من الرابط، لعرض الرمز نفسه مرة أخرى لصاحب الحساب.",
          ],
        },
        {
          heading: "لماذا تُستخدم المعلومات",
          paragraphs: [
            "تُستخدم المعلومات لفتح الحساب وحفظ التصاريح وعرضها على صاحبها وإنشاء PDF الرمز وإرسال تذكير قبل الانتهاء. لا نبيع المعلومات ولا نستخدمها للإعلان.",
          ],
        },
        {
          heading: "أين توجد المعلومات",
          paragraphs: [
            "قاعدة البيانات في فرانكفورت. الملفات في تخزين خاص في ستوكهولم من دون وصول عام. الرسائل تُرسل عبر Resend. هؤلاء مزودون في أوروبا، وتنتقل المعلومات إليهم فقط لتشغيل الخدمة.",
            "تسجيل الدخول عبر Google ينقل إلى Google ما يلزم للتحقق، وفق إعدادات Google.",
          ],
        },
        {
          heading: "من يرى التصريح",
          paragraphs: [
            "التصاريح ظاهرة لصاحب الحساب بعد تسجيل الدخول. من استلم رمزاً يرى المستند الموحّد فقط، وطالما أن الرابط فعّال ولم يُلغَ. ليست لديه صلاحية على الحساب.",
          ],
        },
        {
          heading: "ملفات تعريف الارتباط",
          paragraphs: [
            "ملف جلسة في المتصفح يتعرّف على الحساب، ولا تستطيع سكربتات الصفحة قراءته. ملف اللغة يحفظ الاختيار بين العبرية والعربية والإنجليزية. لا توجد ملفات إعلانية.",
          ],
        },
        {
          heading: "مدة الاحتفاظ",
          paragraphs: [
            "يبقى التصريح إلى أن يحذفه المستخدم. يبقى تصريح الأرشيف إلى حين الحذف. يتوقف الرابط القصير عند انتهاء المدة المختارة، أو عندما لا يبقى تصريح سارٍ من بين ما اختير، أو عند إنشاء رابط قصير جديد، أو عند إلغائه. يبقى الباركود الثابت للمجلد حتى يلغيّه المستخدم أو يحذف المجلد، حتى لو لم يكن هناك تصريح سارٍ في تلك اللحظة.",
            "يمكن طلب حذف الحساب والملفات عبر " + contact + ". نحذف ما يمكن حذفه، ونبقي فقط ما يوجبه القانون.",
          ],
        },
        {
          heading: "التواصل",
          paragraphs: ["لطلب الاطلاع أو التصحيح أو الحذف تُرسل الرسالة عبر " + contact + "."],
        },
      ],
    },
    accessibility: {
      title: "بيان إمكانية الوصول",
      updated: "حُدّث في 4 نوفمبر 2026",
      sections: [
        {
          heading: "الهدف",
          paragraphs: [
            "ApproveFlow موجه للسائقين ولمن يعرضون التصاريح. الهدف هو التوافق مع المعيار الإسرائيلي 5568 بمستوى AA وفق WCAG 2.0.",
            "يصف هذا البيان الوضع الفعلي. لا يغني عن إصلاح عائق يظهر أثناء الاستخدام.",
          ],
        },
        {
          heading: "ما هو مهيأ",
          paragraphs: [
            "لغة الصفحة واتجاه القراءة يتبعان العبرية أو العربية أو الإنجليزية. للأزرار والحقول أسماء. حالة التصريح مكتوبة بالكلمات وليس باللون فقط. يمكن التنقل في النماذج بلوحة المفاتيح، ونافذة الرفع لا تُغلق أثناء الرفع من دون فعل واضح.",
          ],
        },
        {
          heading: "قيود معروفة",
          paragraphs: [
            "شاشة الدخول تتضمن حركة. الرمز يُعرض كصورة، والمستند نفسه يُفتح كملف PDF. الملف الذي يرفعه المستخدم قد يكون مسحاً بلا نص، وعندها لا يستطيع قارئ الشاشة قراءة محتوى التصريح.",
            "إذا واجهت عائقاً، راسلنا عبر " + contact + " واذكر الصفحة والمتصفح وما الذي لم يعمل. نعالج الرسالة ونحدّث البيان بعد إصلاح جوهري.",
          ],
        },
      ],
    },
  },
  en: {
    termsLink: "Terms of use",
    privacyLink: "Privacy",
    accessibilityLink: "Accessibility",
    builtBy: "Built by",
    builtByName: "yetech.dev",
    footerNav: "Legal information",
    terms: {
      title: "Terms of use",
      updated: "Updated 8 November 2026",
      sections: [
        {
          heading: "The service",
          paragraphs: [
            "ApproveFlow is a digital wallet for permits. A driver uploads permits, stores an expiry date, and creates a barcode that opens one PDF of the permits they chose.",
            "The service is built and operated by Yair Eliyahu through yetech.dev. Using the system means you accept these terms.",
          ],
        },
        {
          heading: "What the service does not do",
          paragraphs: [
            "The system does not check with a licensing authority, or any other authority, that a permit is genuine, complete, or valid. It shows the file the user uploaded and the date the user entered.",
            "Showing the barcode to a safety officer is not an official government approval. The user is responsible for the document, its expiry, and the decision to present it.",
          ],
        },
        {
          heading: "The account and the files",
          paragraphs: [
            "An account is opened with email and a password, or with Google. The user must keep the sign-in details safe and must not upload a file they have no right to hold.",
            "A permit can be archived. The file stays in storage, leaves the active list, and no longer receives a reminder. It can be restored to the active list.",
            "Permanent deletion removes the permit record and the files from storage. They cannot be restored after the deletion is confirmed.",
          ],
        },
        {
          heading: "The barcode",
          paragraphs: [
            "The barcode opens a link. A short duration can be chosen, or the link can stay open while a selected permit is still valid. In that mode a scan shows only permits that are still valid, and a renewed permit stays on the same barcode. A folder can also have a permanent barcode: the same link, and each scan opens the permits in that folder that are valid at that moment. Adding, moving, or renewing a permit shows up on the next scan. An expired permit leaves the file, and the link stays until it is revoked or the folder is deleted. A short link is stored only as a hash. A permanent barcode also stores an encrypted copy of the link, so the account owner can show the same code again. Creating a new short barcode revokes an earlier short link, and does not revoke a folder's permanent barcode.",
            "Whoever opens the link sees a PDF of the permits. Do not share a link with anyone who should not see the documents. Revoking the link stops that access. On a short link, deleting or archiving a permit it includes stops the link. On a link that follows validity, a deleted or archived permit leaves the file, and the link stays while a permit is still valid. On a permanent folder barcode, a permit that leaves the folder, is deleted, or is archived leaves the file without revoking the link.",
          ],
        },
        {
          heading: "Reminders",
          paragraphs: [
            "An email reminder is sent according to the number of days chosen on the account, before the expiry date that was entered. It is only a help. A failure of mail, the clock, or the connection does not extend the permit and does not move the responsibility to us.",
          ],
        },
        {
          heading: "Availability and liability",
          paragraphs: [
            "The service is provided as it is. There may be interruptions, storage failures, or changes to the screens. We do not promise that a barcode will open on every device or every network.",
            "To the fullest extent allowed by Israeli law, we are not liable for harm from relying on an uploaded document, an expired link, or a permit that was not renewed in time.",
          ],
        },
        {
          heading: "The law",
          paragraphs: [
            "The laws of the State of Israel govern these terms. If one clause cannot be enforced, the rest remain in effect.",
          ],
        },
      ],
    },
    privacy: {
      title: "Privacy policy",
      updated: "Updated 8 November 2026",
      sections: [
        {
          heading: "Who is responsible",
          paragraphs: [
            "Personal information is processed to run ApproveFlow. Requests go to Yair Eliyahu through the site yetech.dev.",
          ],
        },
        {
          heading: "What is stored",
          paragraphs: [
            "An account stores a name, an email, a phone number if one was entered, and a password only as a hash. A Google account stores Google's account identifier, not the Google password.",
            "Each permit stores the name given to it, the expiry date, the folder, the original file, and the copy used for viewing. The file itself may contain personal details, including an identity number, depending on what was uploaded.",
            "We also store when a reminder was sent, so the same expiry is not emailed again, and a hash of a barcode link. A short link is not stored as text. A permanent folder barcode also stores an encrypted copy of the link, so the same code can be shown again to the account owner.",
          ],
        },
        {
          heading: "Why it is used",
          paragraphs: [
            "The information is used to open the account, store permits, show them to their owner, build the barcode PDF, and send a reminder before expiry. We do not sell it and we do not use it for advertising.",
          ],
        },
        {
          heading: "Where it is kept",
          paragraphs: [
            "The database is in Frankfurt. The files are in private storage in Stockholm, with no public access. Email is sent through Resend. These providers are in Europe, and information reaches them only to run the service.",
            "Signing in with Google sends Google what is required to authenticate, under Google's own settings.",
          ],
        },
        {
          heading: "Who can see a permit",
          paragraphs: [
            "Permits are visible to the account owner after sign-in. A person who receives a barcode sees only the combined document, and only while the link is active and has not been revoked. They do not get access to the account.",
          ],
        },
        {
          heading: "Cookies",
          paragraphs: [
            "A session cookie in the browser identifies the account. Page scripts cannot read it. A language cookie stores the choice of Hebrew, Arabic, or English. There are no advertising cookies.",
          ],
        },
        {
          heading: "How long it is kept",
          paragraphs: [
            "A permit stays until the user deletes it. An archived permit stays until it is deleted. A short link stops working when the chosen time ends, when none of the selected permits are still valid, when a new short link is created, or when the user revokes it. A permanent folder barcode stays until the user revokes it or deletes the folder, even if no permit is valid at that moment.",
            "You can ask for the account and the files to be deleted through " + contact + ". We delete what can be deleted, and keep only what the law requires.",
          ],
        },
        {
          heading: "Contact",
          paragraphs: ["To ask to see, correct, or delete information, write through " + contact + "."],
        },
      ],
    },
    accessibility: {
      title: "Accessibility statement",
      updated: "Updated 4 November 2026",
      sections: [
        {
          heading: "The goal",
          paragraphs: [
            "ApproveFlow is for drivers and for people who present permits. The goal is Israeli Standard 5568 at level AA, based on WCAG 2.0.",
            "This statement describes the current state. It does not replace fixing a barrier that shows up in use.",
          ],
        },
        {
          heading: "What is already in place",
          paragraphs: [
            "The page language and reading direction follow Hebrew, Arabic, or English. Buttons and fields have names. A permit's status is written in words, not only in color. Forms can be used from the keyboard, and the upload window does not close during an upload without an explicit action.",
          ],
        },
        {
          heading: "Known limits",
          paragraphs: [
            "The sign-in screen includes motion. The barcode is shown as an image, and the document itself opens as a PDF. A file the user uploaded may be a scan without text, and then a screen reader cannot read the permit's contents.",
            "If you hit a barrier, write through " + contact + " and include the page, the browser, and what failed. We will handle the message and update this statement after a material fix.",
          ],
        },
      ],
    },
  },
};
