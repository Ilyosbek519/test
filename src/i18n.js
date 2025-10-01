import i18n from "i18next";
import { initReactI18next } from "react-i18next";

i18n.use(initReactI18next).init({
  resources: {
    uz: {
      translation: {
        LOGO: "LOGO",
        home: "Bosh sahifa",
        about: "Biz haqimizda",
        number: "Raqamlar",
        news: "Yangiliklar",
        settings: "Sozlamalar",
        profile: "Profil",
        logout: "Chiqish",

        home_title: "Bosh sahifa",
        president_title: "Prezident haqida",
        president_desc:
          "O‘zbekiston Prezidenti mamlakat rivojlanishi va xalq farovonligi uchun keng ko‘lamli islohotlarni amalga oshirmoqda.",
        it_title: "IT sohasi haqida",
        it_desc:
          "O‘zbekistonda IT sohasi tez rivojlanmoqda. Yoshlar dasturlash, sun’iy intellekt va startaplar bilan shug‘ullanishmoqda.",

        // 📰 News
        news_title: "📰 Yangiliklar",

        news_title_1: "Prezident nutqi",
        news_desc_1: "Bugungi yig‘ilishda prezident yangi islohotlarni e’lon qildi.",

        news_title_2: "O‘zbekiston yangiliklari",
        news_desc_2: "Mamlakatda iqtisodiy o‘sish prognozi oshirildi.",

        news_title_3: "Texnologiya yangiligi",
        news_desc_3: "Yangi IT markazi ochildi va yosh dasturchilar uchun imkoniyat yaratildi.",

        news_title_4: "Sport yangiligi",
        news_desc_4: "O‘zbekiston terma jamoasi g‘alaba qozondi.",

        news_title_5: "Madaniyat",
        news_desc_5: "Teatr haftaligi bo‘lib o‘tdi.",

        news_title_6: "Ta’lim",
        news_desc_6: "Yangi universitet qurilishi boshlandi.",

        news_title_7: "Sog‘liqni saqlash",
        news_desc_7: "Yangi shifoxona foydalanishga topshirildi.",

        news_title_8: "Transport",
        news_desc_8: "Yangi metro yo‘nalishi ochildi.",

        news_title_9: "Energetika",
        news_desc_9: "Quyosh elektr stansiyasi ishga tushdi.",

        news_title_10: "Ekologiya",
        news_desc_10: "Yashil hududlar soni ko‘paymoqda.",

        news_title_11: "Biznes",
        news_desc_11: "Yangi startaplar qo‘llab-quvvatlanmoqda.",

        news_title_12: "Xalqaro",
        news_desc_12: "O‘zbekiston tashqi savdo hajmini kengaytirmoqda.",

        news_title_13: "Texnologiya (AI)",
        news_desc_13: "Yangi sun’iy intellekt loyihasi taqdim qilindi.",

        news_title_14: "Turizm",
        news_desc_14: "Sayyohlar oqimi oshmoqda.",

        news_title_15: "Mahalliy yangilik",
        news_desc_15: "Hududiy loyihalar amalga oshirilmoqda.",
      },
    },
    en: {
      translation: {
        LOGO: "LOGO",
        home: "Home",
        about: "About",
        number: "Numbers",
        news: "News",
        settings: "Settings",
        profile: "Profile",
        logout: "Logout",

        home_title: "Home Page",
        president_title: "About the President",
        president_desc:
          "The President of Uzbekistan is carrying out major reforms for the development of the country and the well-being of the people.",
        it_title: "About IT Sector",
        it_desc:
          "The IT sector in Uzbekistan is rapidly developing. Young people are engaged in programming, artificial intelligence, and startups.",

        // 📰 News
        news_title: "📰 News",

        news_title_1: "President's Speech",
        news_desc_1: "The president announced new reforms at today’s meeting.",

        news_title_2: "Uzbekistan Updates",
        news_desc_2: "The country's economic growth forecast has been raised.",

        news_title_3: "Technology News",
        news_desc_3: "A new IT hub opened, creating opportunities for young developers.",

        news_title_4: "Sports News",
        news_desc_4: "The Uzbekistan national team achieved victory.",

        news_title_5: "Culture",
        news_desc_5: "Theater week was held successfully.",

        news_title_6: "Education",
        news_desc_6: "Construction of a new university has begun.",

        news_title_7: "Healthcare",
        news_desc_7: "A new hospital was put into operation.",

        news_title_8: "Transport",
        news_desc_8: "A new metro line was launched.",

        news_title_9: "Energy",
        news_desc_9: "A solar power station started working.",

        news_title_10: "Ecology",
        news_desc_10: "The number of green areas is increasing.",

        news_title_11: "Business",
        news_desc_11: "New startups are being supported.",

        news_title_12: "International",
        news_desc_12: "Uzbekistan is expanding foreign trade.",

        news_title_13: "Technology (AI)",
        news_desc_13: "A new artificial intelligence project was presented.",

        news_title_14: "Tourism",
        news_desc_14: "The tourist flow is growing.",

        news_title_15: "Local News",
        news_desc_15: "Regional projects are being implemented.",
      },
    },
    ru: {
      translation: {
        LOGO: "ЛОГО",
        home: "Главная",
        about: "О нас",
        number: "Цифры",
        news: "Новости",
        settings: "Настройки",
        profile: "Профиль",
        logout: "Выйти",

        home_title: "Главная страница",
        president_title: "О Президенте",
        president_desc:
          "Президент Узбекистана проводит масштабные реформы для развития страны и благосостояния народа.",
        it_title: "О сфере IT",
        it_desc:
          "IT-сфера в Узбекистане стремительно развивается. Молодёжь занимается программированием, искусственным интеллектом и стартапами.",

        // 📰 News
        news_title: "📰 Новости",

        news_title_1: "Речь Президента",
        news_desc_1: "На сегодняшнем собрании президент объявил новые реформы.",

        news_title_2: "Новости Узбекистана",
        news_desc_2: "Прогноз экономического роста страны был повышен.",

        news_title_3: "Технологические новости",
        news_desc_3: "Открылся новый IT-центр, создавший возможности для молодых программистов.",

        news_title_4: "Новости спорта",
        news_desc_4: "Сборная Узбекистана одержала победу.",

        news_title_5: "Культура",
        news_desc_5: "Прошла неделя театра.",

        news_title_6: "Образование",
        news_desc_6: "Началось строительство нового университета.",

        news_title_7: "Здравоохранение",
        news_desc_7: "Новая больница введена в эксплуатацию.",

        news_title_8: "Транспорт",
        news_desc_8: "Открыта новая линия метро.",

        news_title_9: "Энергетика",
        news_desc_9: "Запущена солнечная электростанция.",

        news_title_10: "Экология",
        news_desc_10: "Количество зеленых зон увеличивается.",

        news_title_11: "Бизнес",
        news_desc_11: "Новые стартапы получают поддержку.",

        news_title_12: "Международные",
        news_desc_12: "Узбекистан расширяет объем внешней торговли.",

        news_title_13: "Технологии (ИИ)",
        news_desc_13: "Был представлен новый проект искусственного интеллекта.",

        news_title_14: "Туризм",
        news_desc_14: "Поток туристов растет.",

        news_title_15: "Местные новости",
        news_desc_15: "Реализуются региональные проекты.",
      },
    },
  },
  lng: "uz",
  fallbackLng: "uz",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
