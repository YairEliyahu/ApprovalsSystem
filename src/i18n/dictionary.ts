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
    title: "מערכת אישורים",
    description: "ארנק אישורים לנהגים ולהצגה לקצין בטיחות",
    brand: "מערכת אישורים",
    brandText: "התחברות לארנק האישורים שלך, להצגה לקצין בטיחות",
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
    title: "نظام التصاريح",
    description: "محفظة تصاريح للسائقين ولعرضها على مسؤول السلامة",
    brand: "نظام التصاريح",
    brandText: "سجّل الدخول إلى محفظة التصاريح لعرضها على مسؤول السلامة",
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
    title: "Approvals",
    description: "A permit wallet for drivers to present documents to a safety officer",
    brand: "Approvals",
    brandText: "Sign in to your permit wallet and present documents to a safety officer",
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
