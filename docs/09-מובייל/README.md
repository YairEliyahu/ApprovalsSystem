# מובייל בהמשך

האפליקציה לא חלק מהגרסה העומדת. בונים אותה אחרי שהווב רץ על Vercel וה-API לא זז כל יום.

Expo (React Native) קורא לאותו API. אין מסד שני ואין דלי שני.

```mermaid
flowchart LR
  iphone[iPhone]
  android[Android]
  sameApi[אותו API]
  sameDb[(אותו PostgreSQL)]
  sameS3[אותו S3]

  iphone --> sameApi
  android --> sameApi
  sameApi --> sameDb
  sameApi --> sameS3
```

## מה כבר מתוכנן בקוד של הווב

- נתיבי API שאפשר לקרוא להם גם בלי עוגייה של דפדפן, עם כותרת `Authorization` לטלפון.
- `Session` לפי מכשיר, כך שווב וטלפון מנותקים בנפרד.
- קבצים ב-S3 עם כתובת חתומה, אותו מנגנון מהמצלמה.

## מה מתווסף רק באפליקציה

- שמירת refresh token ב-Keychain או ב-Keystore דרך `expo-secure-store`.
- Face ID וטביעת אצבע דרך `expo-local-authentication`, לפתיחת המחסן המקומי.
- סריקת ברקוד מהמצלמה כדי להציג קישור, והצגת הברקוד של הנהג עצמו במסך מלא.
- התראות פוש. חשבונות Apple ו-Google נפתחים אז, בצד שלך.

המצלמה בטלפון מעלה JPEG בדרך כלל. המרה מ-HEIC נשארת בשרת, כדי שגם העלאה מהווב של קובץ מהגלריה תעבור.
