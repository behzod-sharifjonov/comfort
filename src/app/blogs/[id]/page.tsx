"use client";

import Header from "@/components/Header";
import React, { useEffect, useState } from "react";
import logo from "../../../../public/assets/footer-logo.svg";
import image1 from "../../../../public/assets/blog-image1.svg";
import Image from "next/image";
import Blog from "@/components/Blog";
import Footer from "@/components/Footer";
import { Lang } from "@/lib/i18n";

const blogContent: Record<
  Lang,
  {
    title: string;
    text: string;
    date: string;
    breadcrumbs: string;
  }
> = {
  ru: {
    title: "Получили проект на сумму 50 млрд сум",
    text: "Comfort Engineering Group получила мегапроект стоимостью 50 миллиардов сумов. Новый этап развития компании усиливает ее роль в создании современной инфраструктуры Узбекистана. Высокое доверие заказчика подтверждает экспертизу команды, технологический уровень и способность реализовывать масштабные инженерные задачи.",
    date: "15 июн, 2025 г",
    breadcrumbs: "Главная / Блог & Новости",
  },
  uz: {
    title: "50 mlrd so‘mlik loyiha qo‘lga kiritildi",
    text: "Comfort Engineering Group 50 milliard so‘mlik yirik loyihani qo‘lga kiritdi. Bu kompaniya rivojida yangi bosqich bo‘lib, O‘zbekiston infratuzilmasini modernizatsiya qilishdagi o‘rnini yanada mustahkamlaydi. Buyurtmachi ishonchi jamoaning tajribasi, texnologik salohiyati va yirik loyihalarni muvaffaqiyatli boshqarish qobiliyatini tasdiqlaydi.",
    date: "15-iyun, 2025",
    breadcrumbs: "Bosh sahifa / Blog & Yangiliklar",
  },
  en: {
    title: "We secured a project worth 50 billion UZS",
    text: "Comfort Engineering Group has secured a mega project valued at 50 billion UZS. This milestone marks a new stage of growth and strengthens the companys role in building modern infrastructure in Uzbekistan. The contract reflects the clients trust in our expertise, technology, and ability to deliver large-scale engineering projects.",
    date: "Jun 15, 2025",
    breadcrumbs: "Home / Blog & News",
  },
};

const Page = () => {
  const [lang, setLang] = useState<Lang>("ru");

  useEffect(() => {
    const storedLang = localStorage.getItem("site_lang") as Lang | null;
    if (storedLang === "ru" || storedLang === "uz" || storedLang === "en") {
      setLang(storedLang);
    }
  }, []);

  const handleLangChange = (nextLang: Lang) => {
    setLang(nextLang);
    localStorage.setItem("site_lang", nextLang);
  };

  const blog = blogContent[lang];

  return (
    <>
      <Header
        background="white"
        logoImage={logo}
        color="black"
        lang={lang}
        onLangChange={handleLangChange}
      />
      <div className="w-full flex flex-col gap-10 pt-5 md:pt-10 pb-5 px-4 md:px-14 text-black">
        {/* BreadCrumbs 🚩 */}
        <h1 className="font-semibold text-xs md:text-xl">
          {blog.breadcrumbs}
        </h1>
        <div className="w-full h-auto flex flex-col gap-5">
          <Image
            className="!w-full object-cover !h-[218px] md:!h-[520px] rounded-3xl"
            src={image1}
            alt="image"
          />
          <div className="w-full flex flex-col items-start gap-3 pt-2 px-0 md:px-20">
            <h1 className="font-bold text-base md:text-[64px] text-start leading-tight w-full md:w-3/4">
              {blog.title}
            </h1>
            <span className="font-semibold text-xs md:text-base text-[#1546BF]">
              {blog.date}
            </span>
            <p className="font-medium text-sm md:text-xl text-[#4E4E4E] text-start mt-0 md:mt-5">
              {blog.text}
            </p>
          </div>
        </div>
      </div>
      <Blog lang={lang} />
      <div className="line mb-5"></div>
      <Footer lang={lang} />
    </>
  );
};

export default Page;
