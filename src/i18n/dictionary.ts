import type { Locale } from "@/i18n/locale";

export type SignInCopy = {
  title: string;
  description: string;
  brand: string;
  brandText: string;
  permitLicense: string;
  permitMedical: string;
  permitInsurance: string;
  statusValid: string;
  statusExpiring: string;
  expiresLabel: string;
  verifiedLabel: string;
  shareLabel: string;
  welcome: string;
  account: string;
  google: string;
  googleNotConfigured: string;
  googleFailed: string;
  googleProfileTitle: string;
  googleProfileHint: string;
  googleContinue: string;
  or: string;
  email: string;
  emailPlaceholder: string;
  password: string;
  passwordPlaceholder: string;
  showPassword: string;
  hidePassword: string;
  signIn: string;
  forgot: string;
  languageLabel: string;
  createAccount: string;
  registerSubtitle: string;
  fullName: string;
  fullNamePlaceholder: string;
  phone: string;
  phonePlaceholder: string;
  registerAction: string;
  haveAccount: string;
  needAccount: string;
  accountCreated: string;
  signingIn: string;
  invalidCredentials: string;
  signInFailed: string;
  passwordRequired: string;
  signedIn: string;
  logout: string;
  navDocuments: string;
  navShare: string;
  navSettings: string;
  documentsEmptyTitle: string;
  documentsEmpty: string;
  documentsUpload: string;
  documentsUploadLater: string;
  documentsFormTitle: string;
  documentsRenewTitle: string;
  documentTitleLabel: string;
  documentTitlePlaceholder: string;
  documentExpiresLabel: string;
  documentNoExpiry: string;
  documentExpiresFuture: string;
  documentDay: string;
  documentMonth: string;
  documentYear: string;
  documentFileLabel: string;
  documentFileChoose: string;
  documentFileHint: string;
  documentFilePhoto: string;
  documentFilePdf: string;
  documentFileRejected: string;
  documentSave: string;
  documentUploading: string;
  documentUploadFailed: string;
  documentInvalid: string;
  documentRenew: string;
  documentView: string;
  documentDelete: string;
  documentDeleteTitle: string;
  documentDeleteConfirm: string;
  documentDeleteYes: string;
  documentDeleted: string;
  documentDeleteFailed: string;
  documentArchive: string;
  documentArchiveTitle: string;
  documentArchiveConfirm: string;
  documentArchiveFailed: string;
  documentRestore: string;
  documentRestoreTitle: string;
  documentRestoreConfirm: string;
  documentRestored: string;
  documentRestoreFailed: string;
  documentCancel: string;
  documentsHistory: string;
  documentsHistoryEmpty: string;
  foldersTitle: string;
  folderCreate: string;
  folderNamePlaceholder: string;
  folderNone: string;
  folderLoose: string;
  folderBack: string;
  folderEmpty: string;
  folderMove: string;
  folderPermits: string;
  folderInvalid: string;
  folderMenu: string;
  folderNotEmpty: string;
  folderRename: string;
  folderRenamed: string;
  folderRenameFailed: string;
  folderDelete: string;
  folderDeleteTitle: string;
  folderDeleteConfirm: string;
  folderDeleted: string;
  folderDeleteFailed: string;
  folderCodeTitle: string;
  folderCodeHint: string;
  folderCodeCreate: string;
  folderCodeShow: string;
  folderCodeRevoke: string;
  folderCodeRevoked: string;
  folderCodeFailed: string;
  folderCodeCount: string;
  folderCodeEmptyNow: string;
  statusExpired: string;
  statusIndefinite: string;
  shareTitle: string;
  shareLead: string;
  shareEmpty: string;
  sharePick: string;
  shareSelectAll: string;
  shareClear: string;
  shareNoneSelected: string;
  shareDuration: string;
  shareMinutes15: string;
  shareMinutes60: string;
  shareDay: string;
  shareWhileValid: string;
  shareWhileHint: string;
  shareWhileOpen: string;
  shareNoneCurrent: string;
  shareCreate: string;
  shareCreating: string;
  shareRevoke: string;
  shareUntil: string;
  shareCount: string;
  shareFailed: string;
  shareCopy: string;
  shareCopied: string;
  shareReplace: string;
  shareLiveWithoutCode: string;
  shareInactive: string;
  shareFolderQuiet: string;
  settingsTitle: string;
  settingsReminder: string;
  settingsReminderHint: string;
  settingsDays7: string;
  settingsDays14: string;
  settingsDays30: string;
  settingsDays60: string;
  settingsSaved: string;
  settingsSaveFailed: string;
  emailTaken: string;
  emailNotRegistered: string;
  nameInvalid: string;
  emailInvalid: string;
  phoneInvalid: string;
  saving: string;
  resetTitle: string;
  resetEmailHint: string;
  resetSend: string;
  resetSending: string;
  resetSent: string;
  resetCode: string;
  resetCodeHint: string;
  resetContinue: string;
  resetChecking: string;
  resetCodeInvalid: string;
  resetNewPassword: string;
  resetConfirm: string;
  resetConfirmPlaceholder: string;
  resetMismatch: string;
  resetSave: string;
  resetFailed: string;
  resetMailFailed: string;
  resetBack: string;
  passwordResetDone: string;
  passwordRules: {
    length: string;
    english: string;
    uppercase: string;
    number: string;
    special: string;
  };
};

export const dictionary: Record<Locale, SignInCopy> = {
  he: {
    title: "ApproveFlow",
    description: "ארנק מסמכים ואישורי בטיחות לנהגים, להצגה לקצין בטיחות",
    brand: "ApproveFlow",
    brandText: "מערכת לניהול מסמכים ואישורי בטיחות",
    permitLicense: "רישיון נהיגה",
    permitMedical: "אישור רפואי",
    permitInsurance: "ביטוח",
    statusValid: "בתוקף",
    statusExpiring: "עומד לפוג",
    expiresLabel: "תוקף עד",
    verifiedLabel: "מסמך מאומת",
    shareLabel: "שיתוף מאובטח",
    welcome: "ברוך שובך",
    account: "התחברות לחשבון",
    google: "התחברות עם Google",
    googleNotConfigured: "ההתחברות עם Google עדיין לא הוגדרה",
    googleFailed: "לא הצלחנו להתחבר עם Google. נסה שוב",
    googleProfileTitle: "השלמת פרטים",
    googleProfileHint: "שם מלא ומספר טלפון כדי להיכנס",
    googleContinue: "המשך",
    or: "או",
    email: "אימייל",
    emailPlaceholder: "הכנסת כתובת אימייל",
    password: "סיסמה",
    passwordPlaceholder: "הכנסת סיסמה",
    showPassword: "הצגת סיסמה",
    hidePassword: "הסתרת סיסמה",
    signIn: "התחברות",
    forgot: "שכחת סיסמה?",
    languageLabel: "שפה",
    createAccount: "יצירת חשבון",
    registerSubtitle: "שם, אימייל, טלפון וסיסמה",
    fullName: "שם מלא",
    fullNamePlaceholder: "ישראל ישראלי",
    phone: "מספר טלפון",
    phonePlaceholder: "050-0000000",
    registerAction: "הרשמה",
    haveAccount: "יש לך חשבון? התחברות",
    needAccount: "אין לך חשבון? הרשמה",
    accountCreated: "החשבון נוצר. אפשר להתחבר",
    signingIn: "מתחבר...",
    invalidCredentials: "האימייל או הסיסמה לא נכונים",
    signInFailed: "לא הצלחנו להתחבר. נסה שוב",
    passwordRequired: "יש להזין סיסמה",
    signedIn: "התחברת בהצלחה",
    logout: "התנתקות",
    navDocuments: "המסמכים שלי",
    navShare: "יצירת ברקוד",
    navSettings: "הגדרות",
    documentsEmptyTitle: "אין עדיין אישורים",
    documentsEmpty: "כשתעלה רישיון, אישור רפואי או ביטוח, הם יופיעו כאן עם תאריך תוקף.",
    documentsUpload: "העלאת אישור",
    documentsUploadLater: "ההעלאה תחובר בשלב הבא, יחד עם אחסון הקבצים.",
    documentsFormTitle: "אישור חדש",
    documentsRenewTitle: "חידוש אישור",
    documentTitleLabel: "שם האישור",
    documentTitlePlaceholder: "למשל רישיון נהיגה",
    documentExpiresLabel: "תאריך תוקף",
    documentNoExpiry: "למסמך הזה אין תוקף",
    documentExpiresFuture: "התוקף חייב להיות אחרי היום, לפי שעון ישראל",
    documentDay: "יום",
    documentMonth: "חודש",
    documentYear: "שנה",
    documentFileLabel: "קובץ",
    documentFileChoose: "בחירת קובץ",
    documentFileHint: "JPEG, PNG, PDF או HEIC, עד 20MB",
    documentFilePhoto: "תמונה",
    documentFilePdf: "PDF",
    documentFileRejected: "אפשר לבחור רק JPEG, PNG, HEIC או PDF",
    documentSave: "שמירה",
    documentUploading: "מעלה...",
    documentUploadFailed: "ההעלאה לא הושלמה. נסה שוב",
    documentInvalid: "יש למלא שם וקובץ נתמך. אם יש תוקף, יש לבחור תאריך עתידי",
    documentRenew: "חידוש",
    documentView: "צפייה",
    documentDelete: "מחיקה",
    documentDeleteTitle: "מחיקה לצמיתות",
    documentDeleteConfirm: "האם אתה בטוח שברצונך למחוק את המסמך לצמיתות?",
    documentDeleteYes: "כן",
    documentDeleted: "המסמך נמחק בהצלחה",
    documentDeleteFailed: "לא הצלחנו למחוק את האישור.",
    documentArchive: "ארכיון",
    documentArchiveTitle: "העברה לארכיון",
    documentArchiveConfirm: "האישור יישמר בארכיון והקובץ לא יימחק. לא יישלחו עליו תזכורות לחידוש, והוא לא ייכלל בברקוד חדש.",
    documentArchiveFailed: "לא הצלחנו להעביר את האישור לארכיון.",
    documentRestore: "החזרה מהארכיון",
    documentRestoreTitle: "החזרה מהארכיון",
    documentRestoreConfirm: "האישור יחזור לרשימה הפעילה. תזכורות לחידוש יחזרו, והוא ייכלל שוב בברקוד של התיקייה אם הוא בתוקף.",
    documentRestored: "האישור חזר מהארכיון",
    documentRestoreFailed: "לא הצלחנו להחזיר את האישור מהארכיון.",
    documentCancel: "ביטול",
    documentsHistory: "ארכיון",
    documentsHistoryEmpty: "אישור בארכיון נשמר כאן, בלי תזכורת לחידוש.",
    foldersTitle: "תיקיות",
    folderCreate: "תיקייה חדשה",
    folderNamePlaceholder: "למשל רישיונות",
    folderNone: "בלי תיקייה",
    folderLoose: "מחוץ לתיקיות",
    folderBack: "כל התיקיות",
    folderEmpty: "בתיקייה הזו אין עדיין אישורים. אפשר להעלות לכאן או להעביר אישור קיים.",
    folderMove: "תיקייה",
    folderPermits: "אישורים",
    folderInvalid: "שם התיקייה צריך לפחות שתי אותיות",
    folderMenu: "פעולות לתיקייה",
    folderNotEmpty: "אפשר למחוק רק תיקייה בלי אישורים ובלי ארכיון",
    folderRename: "שינוי שם",
    folderRenamed: "שם התיקייה עודכן",
    folderRenameFailed: "לא הצלחנו לשנות את השם",
    folderDelete: "מחיקת תיקייה",
    folderDeleteTitle: "מחיקת תיקייה",
    folderDeleteConfirm: "התיקייה ריקה ותימחק. אי אפשר לשחזר אותה.",
    folderDeleted: "התיקייה נמחקה",
    folderDeleteFailed: "לא הצלחנו למחוק את התיקייה",
    folderCodeTitle: "ברקוד קבוע לתיקייה",
    folderCodeHint: "הקוד נשאר אותו קוד. כל סריקה פותחת את האישורים שבתוקף בתיקייה עכשיו. הוספה, העברה או חידוש מתעדכנים לבד. אישור שפג תוקף יוצא מהקובץ, והקוד נשאר עד לביטול.",
    folderCodeCreate: "יצירת ברקוד קבוע",
    folderCodeShow: "הצגת הברקוד",
    folderCodeRevoke: "ביטול הברקוד",
    folderCodeRevoked: "הברקוד בוטל. מדבקה ישנה לא תיפתח.",
    folderCodeFailed: "לא הצלחנו להכין את הברקוד",
    folderCodeCount: "אישורים בתוקף בתיקייה",
    folderCodeEmptyNow: "כרגע אין בתיקייה אישור בתוקף. הקוד נשאר, והסריקה הבאה תציג אישור חדש כשיהיה.",
    statusExpired: "פג תוקף",
    statusIndefinite: "ללא תוקף",
    shareTitle: "יצירת ברקוד",
    shareLead: "בוחרים אילו אישורים נכנסים לברקוד. סריקה פותחת PDF אחד עם מה שנבחר.",
    shareEmpty: "אין עדיין אישורים פעילים. אחרי הוספת אישור אפשר ליצור ברקוד.",
    sharePick: "אישורים לברקוד",
    shareSelectAll: "סימון הכל",
    shareClear: "ניקוי",
    shareNoneSelected: "צריך לסמן לפחות אישור אחד",
    shareDuration: "לכמה זמן הקישור פתוח",
    shareMinutes15: "15 דקות",
    shareMinutes60: "שעה",
    shareDay: "יממה",
    shareWhileValid: "כל עוד בתוקף",
    shareWhileHint: "הברקוד נשאר פתוח, והסריקה מציגה רק אישורים שעדיין בתוקף. אישור שחודש נשאר באותו ברקוד.",
    shareWhileOpen: "הברקוד פתוח כל עוד יש אישור בתוקף ממה שנבחר",
    shareNoneCurrent: "אין בין האישורים שסומנו אישור שעדיין בתוקף",
    shareCreate: "יצירת ברקוד",
    shareCreating: "מכין את ה-PDF...",
    shareRevoke: "ביטול הקישור",
    shareUntil: "הקישור פתוח עד",
    shareCount: "אישורים בקובץ",
    shareFailed: "לא הצלחנו ליצור את הברקוד. נסה שוב",
    shareCopy: "העתקת הקישור",
    shareCopied: "הקישור הועתק",
    shareReplace: "יצירת ברקוד חדש",
    shareLiveWithoutCode: "יש קישור פעיל, אבל הברקוד נשמר רק במכשיר שיצר אותו. יצירה חדשה מחליפה את הקישור.",
    shareInactive: "הקישור אינו פעיל",
    shareFolderQuiet: "אין כרגע אישורים בתוקף בתיקייה הזו. הברקוד נשאר פעיל.",
    settingsTitle: "הגדרות",
    settingsReminder: "מתי מתקבלת התראה",
    settingsReminderHint: "התראה לפני שתוקף האישור נגמר. חל על כל האישורים, אלא אם לאישור הוגדר מועד אחר.",
    settingsDays7: "שבוע לפני",
    settingsDays14: "שבועיים לפני",
    settingsDays30: "חודש לפני",
    settingsDays60: "חודשיים לפני",
    settingsSaved: "נשמר",
    settingsSaveFailed: "לא נשמר. נסה שוב",
    emailTaken: "האימייל כבר רשום",
    emailNotRegistered: "האימייל לא רשום",
    nameInvalid: "יש להזין שם פרטי ושם משפחה",
    emailInvalid: "כתובת אימייל לא תקינה",
    phoneInvalid: "מספר טלפון ישראלי לא תקין",
    saving: "שומר...",
    resetTitle: "איפוס סיסמה",
    resetEmailHint: "נזין את האימייל ונשלח קוד אימות",
    resetSend: "שליחת קוד",
    resetSending: "שולח קוד...",
    resetSent: "נשלח קוד לאימייל",
    resetCode: "קוד אימות",
    resetCodeHint: "הקוד תקף ל-10 דקות",
    resetContinue: "המשך",
    resetChecking: "בודק את הקוד...",
    resetCodeInvalid: "הקוד לא תקין או שפג תוקפו",
    resetNewPassword: "סיסמה חדשה",
    resetConfirm: "אימות סיסמה",
    resetConfirmPlaceholder: "הכנסת הסיסמה שוב",
    resetMismatch: "הסיסמאות לא תואמות",
    resetSave: "שמירת סיסמה",
    resetFailed: "לא הצלחנו לאפס את הסיסמה. נסה שוב",
    resetMailFailed: "לא הצלחנו לשלוח את המייל. נסה שוב",
    resetBack: "חזרה להתחברות",
    passwordResetDone: "הסיסמה אופסה בהצלחה. אפשר להתחבר",
    passwordRules: {
      length: "8 תווים לפחות",
      english: "תווים באנגלית בלבד",
      uppercase: "אות גדולה אחת לפחות",
      number: "מספר אחד לפחות",
      special: "תו מיוחד אחד לפחות",
    },
  },
  ar: {
    title: "ApproveFlow",
    description: "محفظة مستندات وتصاريح سلامة للسائقين، لعرضها على مسؤول السلامة",
    brand: "ApproveFlow",
    brandText: "نظام لإدارة المستندات وتصاريح السلامة",
    permitLicense: "رخصة القيادة",
    permitMedical: "شهادة طبية",
    permitInsurance: "تأمين",
    statusValid: "ساري",
    statusExpiring: "قارب على الانتهاء",
    expiresLabel: "صالح حتى",
    verifiedLabel: "مستند موثّق",
    shareLabel: "مشاركة آمنة",
    welcome: "مرحباً بعودتك",
    account: "تسجيل الدخول إلى حسابك",
    google: "تسجيل الدخول عبر Google",
    googleNotConfigured: "تسجيل الدخول عبر Google لم يُعد بعد",
    googleFailed: "تعذر تسجيل الدخول عبر Google. حاول مرة أخرى",
    googleProfileTitle: "إكمال البيانات",
    googleProfileHint: "الاسم الكامل ورقم الهاتف للدخول",
    googleContinue: "متابعة",
    or: "أو",
    email: "البريد الإلكتروني",
    emailPlaceholder: "أدخل البريد الإلكتروني",
    password: "كلمة المرور",
    passwordPlaceholder: "أدخل كلمة المرور",
    showPassword: "إظهار كلمة المرور",
    hidePassword: "إخفاء كلمة المرور",
    signIn: "تسجيل الدخول",
    forgot: "نسيت كلمة المرور؟",
    languageLabel: "اللغة",
    createAccount: "إنشاء حساب",
    registerSubtitle: "الاسم والبريد والهاتف وكلمة المرور",
    fullName: "الاسم الكامل",
    fullNamePlaceholder: "محمد أحمد",
    phone: "رقم الهاتف",
    phonePlaceholder: "050-0000000",
    registerAction: "تسجيل",
    haveAccount: "لديك حساب؟ تسجيل الدخول",
    needAccount: "ليس لديك حساب؟ تسجيل",
    accountCreated: "تم إنشاء الحساب. يمكنك تسجيل الدخول",
    signingIn: "جارٍ تسجيل الدخول...",
    invalidCredentials: "البريد الإلكتروني أو كلمة المرور غير صحيحة",
    signInFailed: "تعذر تسجيل الدخول. حاول مرة أخرى",
    passwordRequired: "أدخل كلمة المرور",
    signedIn: "تم تسجيل الدخول",
    logout: "تسجيل الخروج",
    navDocuments: "مستنداتي",
    navShare: "إنشاء باركود",
    navSettings: "الإعدادات",
    documentsEmptyTitle: "لا توجد تصاريح بعد",
    documentsEmpty: "عند رفع رخصة أو شهادة طبية أو تأمين، ستظهر هنا مع تاريخ الصلاحية.",
    documentsUpload: "رفع تصريح",
    documentsUploadLater: "الرفع سيتصل في المرحلة التالية مع تخزين الملفات.",
    documentsFormTitle: "تصريح جديد",
    documentsRenewTitle: "تجديد تصريح",
    documentTitleLabel: "اسم التصريح",
    documentTitlePlaceholder: "مثلاً رخصة القيادة",
    documentExpiresLabel: "تاريخ الصلاحية",
    documentNoExpiry: "لا صلاحية لهذا المستند",
    documentExpiresFuture: "يجب أن يكون تاريخ الصلاحية بعد اليوم، بتوقيت إسرائيل",
    documentDay: "يوم",
    documentMonth: "شهر",
    documentYear: "سنة",
    documentFileLabel: "ملف",
    documentFileChoose: "اختيار ملف",
    documentFileHint: "JPEG أو PNG أو PDF أو HEIC، حتى 20MB",
    documentFilePhoto: "صورة",
    documentFilePdf: "PDF",
    documentFileRejected: "يمكن اختيار JPEG أو PNG أو HEIC أو PDF فقط",
    documentSave: "حفظ",
    documentUploading: "جارٍ الرفع...",
    documentUploadFailed: "لم يكتمل الرفع. حاول مرة أخرى",
    documentInvalid: "أدخل الاسم وملفاً مدعوماً. إذا كان هناك تاريخ صلاحية، اختر تاريخاً مستقبلياً",
    documentRenew: "تجديد",
    documentView: "عرض",
    documentDelete: "حذف",
    documentDeleteTitle: "حذف نهائي",
    documentDeleteConfirm: "هل أنت متأكد أنك تريد حذف المستند نهائياً؟",
    documentDeleteYes: "نعم",
    documentDeleted: "تم حذف المستند بنجاح",
    documentDeleteFailed: "تعذر حذف التصريح.",
    documentArchive: "أرشيف",
    documentArchiveTitle: "نقل إلى الأرشيف",
    documentArchiveConfirm: "يبقى التصريح محفوظاً في الأرشيف ولن يُحذف الملف. لن تُرسل تذكيرات تجديده ولن يدخل في رمز جديد.",
    documentArchiveFailed: "تعذر نقل التصريح إلى الأرشيف.",
    documentRestore: "إعادة من الأرشيف",
    documentRestoreTitle: "إعادة من الأرشيف",
    documentRestoreConfirm: "يعود التصريح إلى القائمة النشطة. تعود تذكيرات التجديد، ويدخل من جديد في باركود المجلد إذا كان سارياً.",
    documentRestored: "عاد التصريح من الأرشيف",
    documentRestoreFailed: "تعذرت إعادة التصريح من الأرشيف.",
    documentCancel: "إلغاء",
    documentsHistory: "الأرشيف",
    documentsHistoryEmpty: "التصريح المؤرشف يبقى هنا، بدون تذكير بالتجديد.",
    foldersTitle: "مجلدات",
    folderCreate: "مجلد جديد",
    folderNamePlaceholder: "مثلاً الرخص",
    folderNone: "بدون مجلد",
    folderLoose: "خارج المجلدات",
    folderBack: "كل المجلدات",
    folderEmpty: "لا توجد تصاريح في هذا المجلد بعد. يمكن الرفع إليه أو نقل تصريح موجود.",
    folderMove: "مجلد",
    folderPermits: "تصاريح",
    folderInvalid: "اسم المجلد يحتاج حرفين على الأقل",
    folderMenu: "إجراءات المجلد",
    folderNotEmpty: "يمكن حذف مجلد بلا تصاريح وبلا أرشيف فقط",
    folderRename: "تغيير الاسم",
    folderRenamed: "تم تحديث اسم المجلد",
    folderRenameFailed: "تعذر تغيير الاسم",
    folderDelete: "حذف المجلد",
    folderDeleteTitle: "حذف المجلد",
    folderDeleteConfirm: "المجلد فارغ وسيُحذف. لا يمكن استعادته.",
    folderDeleted: "تم حذف المجلد",
    folderDeleteFailed: "تعذر حذف المجلد",
    folderCodeTitle: "باركود ثابت للمجلد",
    folderCodeHint: "يبقى الرمز نفسه. كل مسح يفتح التصاريح السارية الموجودة في المجلد الآن. الإضافة أو النقل أو التجديد تظهر في المسح التالي. التصريح المنتهي يخرج من الملف ويبقى الرمز حتى إلغائه.",
    folderCodeCreate: "إنشاء باركود ثابت",
    folderCodeShow: "عرض الباركود",
    folderCodeRevoke: "إلغاء الباركود",
    folderCodeRevoked: "تم إلغاء الباركود. الملصق القديم لن يفتح.",
    folderCodeFailed: "تعذر تجهيز الباركود",
    folderCodeCount: "تصاريح سارية في المجلد",
    folderCodeEmptyNow: "لا يوجد الآن تصريح سارٍ في المجلد. يبقى الرمز، ويعرض المسح التالي تصريحاً جديداً عند توفره.",
    statusExpired: "منتهي",
    statusIndefinite: "بدون صلاحية",
    shareTitle: "إنشاء باركود",
    shareLead: "اختر التصاريح التي تدخل في الباركود. المسح يفتح ملف PDF واحداً بما اخترته.",
    shareEmpty: "لا توجد تصاريح نشطة بعد. بعد إضافة تصريح يمكن إنشاء باركود.",
    sharePick: "التصاريح في الباركود",
    shareSelectAll: "تحديد الكل",
    shareClear: "مسح",
    shareNoneSelected: "اختر تصريحاً واحداً على الأقل",
    shareDuration: "مدة فتح الرابط",
    shareMinutes15: "15 دقيقة",
    shareMinutes60: "ساعة",
    shareDay: "يوم",
    shareWhileValid: "ما دام سارياً",
    shareWhileHint: "يبقى الرمز مفتوحاً، ويعرض المسح فقط التصاريح التي ما زالت سارية. التصريح المجدَّد يبقى على الرمز نفسه.",
    shareWhileOpen: "الرمز مفتوح ما دام بين التصاريح المختارة تصريح سارٍ",
    shareNoneCurrent: "لا يوجد بين التصاريح المحددة تصريح ما زال سارياً",
    shareCreate: "إنشاء باركود",
    shareCreating: "جارٍ تجهيز PDF...",
    shareRevoke: "إلغاء الرابط",
    shareUntil: "الرابط مفتوح حتى",
    shareCount: "تصاريح في الملف",
    shareFailed: "تعذر إنشاء الباركود. حاول مرة أخرى",
    shareCopy: "نسخ الرابط",
    shareCopied: "تم نسخ الرابط",
    shareReplace: "إنشاء باركود جديد",
    shareLiveWithoutCode: "يوجد رابط نشط، لكن الباركود محفوظ فقط في الجهاز الذي أنشأه. الإنشاء من جديد يستبدل الرابط.",
    shareInactive: "الرابط غير نشط",
    shareFolderQuiet: "لا توجد الآن تصاريح سارية في هذا المجلد. الباركود يبقى فعالاً.",
    settingsTitle: "الإعدادات",
    settingsReminder: "متى يصل التنبيه",
    settingsReminderHint: "تنبيه قبل انتهاء صلاحية التصريح. يسري على كل التصاريح، إلا إذا حُدد موعد آخر لتصريح واحد.",
    settingsDays7: "قبل أسبوع",
    settingsDays14: "قبل أسبوعين",
    settingsDays30: "قبل شهر",
    settingsDays60: "قبل شهرين",
    settingsSaved: "تم الحفظ",
    settingsSaveFailed: "لم يُحفظ. حاول مرة أخرى",
    emailTaken: "البريد الإلكتروني مسجّل بالفعل",
    emailNotRegistered: "البريد الإلكتروني غير مسجّل",
    nameInvalid: "أدخل الاسم الأول واسم العائلة",
    emailInvalid: "البريد الإلكتروني غير صالح",
    phoneInvalid: "رقم هاتف إسرائيلي غير صالح",
    saving: "جارٍ الحفظ...",
    resetTitle: "إعادة تعيين كلمة المرور",
    resetEmailHint: "أدخل البريد وسنرسل رمز تحقق",
    resetSend: "إرسال الرمز",
    resetSending: "جارٍ إرسال الرمز...",
    resetSent: "أُرسل رمز إلى البريد",
    resetCode: "رمز التحقق",
    resetCodeHint: "الرمز صالح لمدة 10 دقائق",
    resetContinue: "متابعة",
    resetChecking: "جارٍ التحقق من الرمز...",
    resetCodeInvalid: "الرمز غير صحيح أو انتهت صلاحيته",
    resetNewPassword: "كلمة مرور جديدة",
    resetConfirm: "تأكيد كلمة المرور",
    resetConfirmPlaceholder: "أدخل كلمة المرور مرة أخرى",
    resetMismatch: "كلمتا المرور غير متطابقتين",
    resetSave: "حفظ كلمة المرور",
    resetFailed: "تعذر إعادة التعيين. حاول مرة أخرى",
    resetMailFailed: "تعذر إرسال البريد. حاول مرة أخرى",
    resetBack: "العودة لتسجيل الدخول",
    passwordResetDone: "تمت إعادة تعيين كلمة المرور. يمكنك تسجيل الدخول",
    passwordRules: {
      length: "8 أحرف على الأقل",
      english: "أحرف إنجليزية فقط",
      uppercase: "حرف كبير واحد على الأقل",
      number: "رقم واحد على الأقل",
      special: "رمز خاص واحد على الأقل",
    },
  },
  en: {
    title: "ApproveFlow",
    description: "A wallet of safety documents and permits for drivers to present to a safety officer",
    brand: "ApproveFlow",
    brandText: "Safety documents and permits, ready to present",
    permitLicense: "Driving licence",
    permitMedical: "Medical certificate",
    permitInsurance: "Insurance",
    statusValid: "Valid",
    statusExpiring: "Expiring soon",
    expiresLabel: "Valid until",
    verifiedLabel: "Verified",
    shareLabel: "Secure share",
    welcome: "Welcome back",
    account: "Sign in to your account",
    google: "Login with Google",
    googleNotConfigured: "Google sign-in is not configured yet",
    googleFailed: "We couldn't sign you in with Google. Try again",
    googleProfileTitle: "Complete your details",
    googleProfileHint: "Full name and phone number to continue",
    googleContinue: "Continue",
    or: "or",
    email: "Email",
    emailPlaceholder: "Enter your email address",
    password: "Password",
    passwordPlaceholder: "Enter your password",
    showPassword: "Show password",
    hidePassword: "Hide password",
    signIn: "Sign in",
    forgot: "Forgot password?",
    languageLabel: "Language",
    createAccount: "Create account",
    registerSubtitle: "Name, email, phone, and password",
    fullName: "Full name",
    fullNamePlaceholder: "Israel Israeli",
    phone: "Phone number",
    phonePlaceholder: "050-0000000",
    registerAction: "Register",
    haveAccount: "Already have an account? Sign in",
    needAccount: "No account yet? Register",
    accountCreated: "Account created. You can sign in",
    signingIn: "Signing in...",
    invalidCredentials: "The email or password is incorrect",
    signInFailed: "We couldn't sign you in. Try again",
    passwordRequired: "Enter your password",
    signedIn: "You're signed in",
    logout: "Log out",
    navDocuments: "My documents",
    navShare: "Create barcode",
    navSettings: "Settings",
    documentsEmptyTitle: "No permits yet",
    documentsEmpty: "When you add a licence, medical certificate, or insurance, it will show here with its expiry date.",
    documentsUpload: "Upload a permit",
    documentsUploadLater: "Upload connects in the next step, together with file storage.",
    documentsFormTitle: "New permit",
    documentsRenewTitle: "Renew a permit",
    documentTitleLabel: "Permit name",
    documentTitlePlaceholder: "For example, driving licence",
    documentExpiresLabel: "Expiry date",
    documentNoExpiry: "This document has no expiry",
    documentExpiresFuture: "The expiry must be after today, in Israel time",
    documentDay: "Day",
    documentMonth: "Month",
    documentYear: "Year",
    documentFileLabel: "File",
    documentFileChoose: "Choose a file",
    documentFileHint: "JPEG, PNG, PDF, or HEIC, up to 20MB",
    documentFilePhoto: "Photo",
    documentFilePdf: "PDF",
    documentFileRejected: "Only JPEG, PNG, HEIC, or PDF can be chosen",
    documentSave: "Save",
    documentUploading: "Uploading...",
    documentUploadFailed: "The upload did not finish. Try again",
    documentInvalid: "Enter a name and a supported file. If the document expires, choose a future date",
    documentRenew: "Renew",
    documentView: "View",
    documentDelete: "Delete",
    documentDeleteTitle: "Delete permanently",
    documentDeleteConfirm: "Are you sure you want to permanently delete this document?",
    documentDeleteYes: "Yes",
    documentDeleted: "The document was deleted",
    documentDeleteFailed: "The permit could not be deleted.",
    documentArchive: "Archive",
    documentArchiveTitle: "Move to archive",
    documentArchiveConfirm: "The permit stays in the archive and the file is not deleted. It will not get renewal reminders and will not be added to a new barcode.",
    documentArchiveFailed: "The permit could not be archived.",
    documentRestore: "Restore from archive",
    documentRestoreTitle: "Restore from archive",
    documentRestoreConfirm: "The permit returns to the active list. Renewal reminders return, and it is included again in the folder barcode if it is still valid.",
    documentRestored: "The permit was restored from the archive",
    documentRestoreFailed: "The permit could not be restored from the archive.",
    documentCancel: "Cancel",
    documentsHistory: "Archive",
    documentsHistoryEmpty: "An archived permit stays here, without a renewal reminder.",
    foldersTitle: "Folders",
    folderCreate: "New folder",
    folderNamePlaceholder: "For example, licences",
    folderNone: "No folder",
    folderLoose: "Outside folders",
    folderBack: "All folders",
    folderEmpty: "This folder has no permits yet. Upload one here, or move an existing permit in.",
    folderMove: "Folder",
    folderPermits: "permits",
    folderInvalid: "A folder name needs at least two characters",
    folderMenu: "Folder actions",
    folderNotEmpty: "Only a folder with no permits and no archive can be deleted",
    folderRename: "Rename",
    folderRenamed: "The folder name was updated",
    folderRenameFailed: "The name could not be changed",
    folderDelete: "Delete folder",
    folderDeleteTitle: "Delete folder",
    folderDeleteConfirm: "This folder is empty and will be deleted. It cannot be restored.",
    folderDeleted: "The folder was deleted",
    folderDeleteFailed: "The folder could not be deleted",
    folderCodeTitle: "Permanent folder barcode",
    folderCodeHint: "The code stays the same. Each scan opens the permits in this folder that are valid right now. Adding, moving, or renewing a permit shows up on the next scan. An expired permit leaves the file, and the code stays until it is cancelled.",
    folderCodeCreate: "Create a permanent barcode",
    folderCodeShow: "Show barcode",
    folderCodeRevoke: "Cancel barcode",
    folderCodeRevoked: "The barcode was cancelled. An old sticker will no longer open.",
    folderCodeFailed: "The barcode could not be prepared",
    folderCodeCount: "valid permits in the folder",
    folderCodeEmptyNow: "This folder has no valid permit right now. The code stays, and the next scan will show a new permit when there is one.",
    statusExpired: "Expired",
    statusIndefinite: "No expiry",
    shareTitle: "Create barcode",
    shareLead: "Choose which permits go into the barcode. Scanning it opens one PDF with that selection.",
    shareEmpty: "There are no active permits yet. After you add one, you can create a barcode.",
    sharePick: "Permits in the barcode",
    shareSelectAll: "Select all",
    shareClear: "Clear",
    shareNoneSelected: "Choose at least one permit",
    shareDuration: "How long the link stays open",
    shareMinutes15: "15 minutes",
    shareMinutes60: "1 hour",
    shareDay: "24 hours",
    shareWhileValid: "While valid",
    shareWhileHint: "The barcode stays open, and a scan shows only permits that are still valid. A renewed permit stays on the same barcode.",
    shareWhileOpen: "The barcode stays open while a selected permit is still valid",
    shareNoneCurrent: "None of the selected permits are still valid",
    shareCreate: "Create barcode",
    shareCreating: "Preparing the PDF...",
    shareRevoke: "Cancel link",
    shareUntil: "The link stays open until",
    shareCount: "permits in the file",
    shareFailed: "The barcode could not be created. Try again",
    shareCopy: "Copy link",
    shareCopied: "Link copied",
    shareReplace: "Create a new barcode",
    shareLiveWithoutCode: "A link is already active, but the barcode is saved only on the device that created it. Creating a new one replaces that link.",
    shareInactive: "This link is not active",
    shareFolderQuiet: "This folder has no valid permits right now. The barcode stays active.",
    settingsTitle: "Settings",
    settingsReminder: "When the reminder arrives",
    settingsReminderHint: "A reminder before a permit expires. It applies to every permit, unless one permit has its own time.",
    settingsDays7: "1 week before",
    settingsDays14: "2 weeks before",
    settingsDays30: "1 month before",
    settingsDays60: "2 months before",
    settingsSaved: "Saved",
    settingsSaveFailed: "It was not saved. Try again",
    emailTaken: "This email is already registered",
    emailNotRegistered: "This email is not registered",
    nameInvalid: "Enter a first and last name",
    emailInvalid: "Enter a valid email address",
    phoneInvalid: "Enter a valid Israeli phone number",
    saving: "Saving...",
    resetTitle: "Reset password",
    resetEmailHint: "Enter your email and we'll send a verification code",
    resetSend: "Send code",
    resetSending: "Sending code...",
    resetSent: "A code was sent to the email",
    resetCode: "Verification code",
    resetCodeHint: "The code is valid for 10 minutes",
    resetContinue: "Continue",
    resetChecking: "Checking the code...",
    resetCodeInvalid: "The code is invalid or has expired",
    resetNewPassword: "New password",
    resetConfirm: "Confirm password",
    resetConfirmPlaceholder: "Enter the password again",
    resetMismatch: "The passwords do not match",
    resetSave: "Save password",
    resetFailed: "We couldn't reset the password. Try again",
    resetMailFailed: "We couldn't send the email. Try again",
    resetBack: "Back to sign in",
    passwordResetDone: "Password reset successfully. You can sign in",
    passwordRules: {
      length: "At least 8 characters",
      english: "English characters only",
      uppercase: "At least one uppercase letter",
      number: "At least one number",
      special: "At least one special character",
    },
  },
};
