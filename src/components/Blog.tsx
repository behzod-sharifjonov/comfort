"use client";

import React, { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper/modules";
import image1 from "../../public/assets/blog-image1.svg";
import image2 from "../../public/assets/blog-image2.svg";
import image3 from "../../public/assets/blog-image3.svg";
import image4 from "../../public/assets/blog-image4.svg";
import Image from "next/image";
import { GoArrowLeft, GoArrowRight } from "react-icons/go";
import { useRouter } from "next/navigation";
import { Lang } from "@/lib/i18n";

const blogsRu = [
  {
    id: 1,
    title: "Получили проект на сумму 50 млрд сум",
    text: "It is a long established fact that a reader will be distracted...",
    date: "15 июн, 2025 г",
    image: image1,
  },
  {
    id: 2,
    title: "ЭМ-Коплекс был использован на 1 млн кв.м",
    text: "It is a long established fact that a reader will be distracted...",
    date: "10 июн, 2025 г",
    image: image2,
  },
  {
    id: 3,
    title: "День открытие нового завода в Фергане 6 июня",
    text: "It is a long established fact that a reader will be distracted...",
    date: "5 июн, 2025 г",
    image: image3,
  },
  {
    id: 4,
    title: "Получили проект на сумму 50 млрд сум",
    text: "It is a long established fact that a reader will be distracted...",
    date: "15 июн, 2025 г",
    image: image4,
  },
];

const blogsUz = [
  {
    id: 1,
    title: "50 mlrd so‘mlik loyiha qo‘lga kiritildi",
    text: "Keng ko‘lamli muhandislik loyihasi bo‘yicha kelishuv imzolandi.",
    date: "15-iyun, 2025",
    image: image1,
  },
  {
    id: 2,
    title: "EM-Kompleks 1 mln kv.m hududda qo‘llandi",
    text: "Texnologiya yirik maydonlarda samaradorligini isbotladi.",
    date: "10-iyun, 2025",
    image: image2,
  },
  {
    id: 3,
    title: "Farg‘onada yangi zavod ochilishi bo‘lib o‘tdi",
    text: "6-iyun kuni yangi ishlab chiqarish obyektining ochilish marosimi o‘tkazildi.",
    date: "5-iyun, 2025",
    image: image3,
  },
  {
    id: 4,
    title: "50 mlrd so‘mlik loyiha qo‘lga kiritildi",
    text: "Keng ko‘lamli muhandislik loyihasi bo‘yicha kelishuv imzolandi.",
    date: "15-iyun, 2025",
    image: image4,
  },
];

const blogsEn = [
  {
    id: 1,
    title: "We secured a project worth 50 billion UZS",
    text: "A major engineering contract was signed for a strategic project.",
    date: "Jun 15, 2025",
    image: image1,
  },
  {
    id: 2,
    title: "EM-Complex was applied on 1 million sq.m",
    text: "The technology proved its effectiveness across large-scale areas.",
    date: "Jun 10, 2025",
    image: image2,
  },
  {
    id: 3,
    title: "Opening day of a new plant in Fergana",
    text: "A new production facility was launched on June 6.",
    date: "Jun 5, 2025",
    image: image3,
  },
  {
    id: 4,
    title: "We secured a project worth 50 billion UZS",
    text: "A major engineering contract was signed for a strategic project.",
    date: "Jun 15, 2025",
    image: image4,
  },
];

const blogTitle: Record<Lang, string> = {
  ru: "Блог & Новости",
  uz: "Blog & Yangiliklar",
  en: "Blog & News",
};

const Blog = ({ lang = "ru" }: { lang?: Lang }) => {
  const swiperRef = useRef<any>(null);
  const router = useRouter();
  const [isMobile, setIsMobile] = useState(true);
  const blogs = lang === "uz" ? blogsUz : lang === "en" ? blogsEn : blogsRu;

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handlePrev = () => {
    if (swiperRef.current) {
      swiperRef.current.slidePrev();
    }
  };

  const handleNext = () => {
    if (swiperRef.current) {
      swiperRef.current.slideNext();
    }
  };

  return (
    <section
      id="blog"
      className="relative w-full flex flex-col gap-10 pt-5 md:pt-10 pb-20 px-4 md:px-14 text-black"
    >
      <div className="flex items-center justify-between">
        <h1 className="font-semibold text-xl md:text-[36px] text-[#676767]">
          {blogTitle[lang]}
        </h1>
        <div className="hidden md:flex gap-4">
          <button
            onClick={handlePrev}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-[#1546BF] hover:bg-[#1546BF]/90 transition cursor-pointer"
          >
            <GoArrowLeft color="white" size={20} />
          </button>
          <button
            onClick={handleNext}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-[#1546BF] hover:bg-[#1546BF]/90 transition cursor-pointer"
          >
            <GoArrowRight color="white" size={20} />
          </button>
        </div>
      </div>

      <Swiper
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        slidesPerView={1}
        spaceBetween={30}
        pagination={isMobile ? { clickable: true } : false}
        breakpoints={{
          768: {
            slidesPerView: 3,
            spaceBetween: 20,
          },
        }}
        modules={[Pagination]}
        className="mySwiper"
      >
        {blogs.map((blog) => (
          <SwiperSlide
            onClick={() => router.push(`/blogs/${blog.id}`)}
            key={blog.id}
            className="w-full md:!w-[32%] !h-[380px] md:!h-auto flex flex-col gap-5 !bg-white"
          >
            <Image
              className="w-full !h-[218px] md:!h-[420px] rounded-3xl"
              src={blog.image}
              alt="image"
            />
            <div className="w-full flex flex-col items-start gap-3 pt-2">
              <span className="font-semibold text-xs md:text-base text-[#1546BF]">
                {blog.date}
              </span>
              <h1 className="font-semibold text-base md:text-xl text-start line-clamp-1 md:line-clamp-2">
                {blog.title}
              </h1>
              <p className="font-medium text-sm text-[#4E4E4E] text-start line-clamp-2">
                {blog.text}
              </p>
            </div>
          </SwiperSlide>
        ))}
        {/* <SwiperSlide>Slide 2</SwiperSlide>
        <SwiperSlide>Slide 3</SwiperSlide>
        <SwiperSlide>Slide 4</SwiperSlide> */}
      </Swiper>
    </section>
  );
};

export default Blog;
