"use client";

import About from "@/components/About";
import Blog from "@/components/Blog";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import { Lang } from "@/lib/i18n";
import React, { useEffect, useState } from "react";

const Home = () => {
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

  return (
    <div>
      <div className="w-full h-screen flex flex-col bg-black">
        <Header lang={lang} onLangChange={handleLangChange} />
        <Hero lang={lang} />
      </div>
      <About lang={lang} />
      <Projects lang={lang} />
      <Blog lang={lang} />
      <Contact lang={lang} />
      <Footer lang={lang} />
    </div>
  );
};

export default Home;
