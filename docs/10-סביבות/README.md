# סביבות, גיט וסודות

כל השירותים בפרנקפורט, ליד הפונקציות של Vercel.

```mermaid
flowchart LR
  laptop[המחשב שלך]
  github[GitHub]
  vercel[Vercel fra1]
  neon[Postgres פרנקפורט]
  s3[S3 פרנקפורט]
  ses[SES פרנקפורט]

  laptop --> github --> vercel
  vercel --> neon
  vercel --> s3
  vercel --> ses
```

## גיט

הצעד שלך עכשיו, לפני קוד:

1. ריפו ריק ב-GitHub, בלי קבצים שנוצרים אוטומטית.
2. `git init` בתיקייה הזו, חיבור ל-`origin`, וקומיט של `docs`.

אחר כך אני מוסיף שלד, ו-`.gitignore` נכנס באותו שלב לפני `npm install`, כדי ש-`node_modules` וקבצי סביבה לא ייכנסו להיסטוריה.

## AWS

1. דלי S3 באזור `eu-central-1`.
2. Block Public Access דלוק על הדלי.
3. הצפנת SSE-S3.
4. משתמש IAM לתכנית, עם מדיניות רק על הארן של הדלי: `GetObject`, `PutObject`, `DeleteObject`.
5. מפתח גישה ומפתח סודי. שניהם הולכים ל-`.env.local` ולמשתני Vercel.

CORS על הדלי מאפשר העלאה מהדפדפן רק מהכתובת המקומית ומהכתובת של Vercel.

## Postgres

ההצעה: Neon, אזור `eu-central-1`, ומחרוזת חיבור אחת ל-Prisma. אם תבחר ספק אחר באותו אזור, הסכמה לא משתנה.

במחשב המקומי אפשר אותו בסיס של Neon עם סכמת `dev`, או בסיס מקומי. נחליט בשלב השלד לפי מה שנוח לך להריץ.

## Vercel

הפרויקט מחובר לריפו. בקוד יהיה `preferredRegion = "fra1"`. משתני הסביבה מוגדרים במסך של Vercel, לא בקובץ שנכנס לגיט.

## משתנים

`.env.example` יכיל שמות בלבד:

| שם | תפקיד |
|---|---|
| `DATABASE_URL` | חיבור Prisma |
| `AWS_REGION` | `eu-central-1` |
| `AWS_ACCESS_KEY_ID` | משתמש הדלי |
| `AWS_SECRET_ACCESS_KEY` | הסוד של אותו משתמש |
| `S3_BUCKET` | שם הדלי |
| `SESSION_SECRET` | חתימת עוגיית הסשן |
| `APP_URL` | כתובת הווב, לקישורי השיתוף |

SES יתווסף בשלב התזכורות: אזור, כתובת שולח, ומפתחות אם הם נפרדים.

## מה לא שולחים אליי

מפתח AWS, מחרוזת חיבור, ו-`SESSION_SECRET`. אתה שם אותם אצלך. אני צריך לדעת שהקובץ קיים ושמות המשתנים תואמים לדוגמה.
