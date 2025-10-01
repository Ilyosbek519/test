import React from "react";
import { useTranslation } from "react-i18next";

const newsData = [
  { id: 1, img: "/images/president_imga04b940e-9a7f-40c1-9984-5fd01e232b2d.jpg" },
  { id: 2, img: "/images/95bdfe1838_photo-output.jpg" },
  { id: 3, img: "/images/08882806eb_234234232395.webp" },
  { id: 4, img: "/images/ByBHoW16332678441240_b.jpg" },
  { id: 5, img: "/images/5V07X197Lb6tFpLX6SOA.png" },
  { id: 6, img: "/images/E2TA5JggELyq76S66XNErDHFoeCXxV3L.jpg" },
  { id: 7, img: "/images/90856ccf80cfbdbc49fc407fda0fb2131231.webp" },
  { id: 8, img: "/images/metro2023-en.jpg" },
  { id: 9, img: "/images/kchtrlc1.jpg" },
  { id: 10, img: "/images/news10.jpg" },
  { id: 11, img: "/images/news11.jpg" },
  { id: 12, img: "/images/news12.jpg" },
  { id: 13, img: "/images/news13.jpg" },
  { id: 14, img: "/images/news14.jpg" },
  { id: 15, img: "/images/news15.jpg" },
];

const News = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-gray-200 p-10">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-extrabold text-blue-400 mb-8 text-center">
          📰 {t("news")}
        </h2>

        {/* News grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {newsData.map((item, index) => (
            <div
              key={item.id}
              className="bg-gray-900 border border-gray-700 rounded-xl shadow-lg overflow-hidden hover:scale-[1.02] hover:shadow-xl transition transform flex flex-col"
            >
              <div className="h-60 w-full overflow-hidden">
                <img
                  src={item.img}
                  alt={t(`news_title_${index + 1}`)}
                  className="w-full h-full object-cover hover:scale-110 transition duration-500"
                />
              </div>
              <div className="p-4 flex flex-col justify-between flex-1">
                <h3 className="text-lg font-bold text-white mb-2">
                  {t(`news_title_${index + 1}`)}
                </h3>
                <p className="text-gray-400 text-sm">
                  {t(`news_desc_${index + 1}`)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default News;
