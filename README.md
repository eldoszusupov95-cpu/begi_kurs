# 🎬 АЛА-ТОО Кинотеатр

Next.js + TypeScript + Tailwind CSS менен жасалган кинотеатр сайты.

## ⚡ Vercel-де жайгаштыруу (Deploy)

### 1-жол: GitHub аркылуу (сунушталат)
1. [github.com](https://github.com) — жаңы репозиторий жаса
2. Бул папканы GitHub-ка жүктө:
   ```bash
   git init
   git add .
   git commit -m "АЛА-ТОО Cinema"
   git push origin main
   ```
3. [vercel.com](https://vercel.com) — GitHub менен кир
4. "New Project" → GitHub репозиторийди тандо
5. "Deploy" баскычын бас — бүттү! ✅

### 2-жол: Vercel CLI
```bash
npm install -g vercel
npm install
vercel
```

## 💻 Жергиликтүү иштетүү
```bash
npm install
npm run dev
# http://localhost:3000
```

## ⚙️ Маанилүү орнотуулар
`lib/data.ts` файлын ач:
- `WA_NUMBER` = '79150353519' ✅ (орнотулган)

## 🆕 Жаңы өзгөртүүлөр
- ✅ Карта номерди бронь кылган адам өзү жазат
- ✅ Карта маалыматы WhatsApp-ка автоматтык кошулат  
- ✅ Телефон: +7 915 035-35-19
- ✅ Валюта: Сом
- ✅ Dark/Light режим
- ✅ АЛА-ТОО брендинг
