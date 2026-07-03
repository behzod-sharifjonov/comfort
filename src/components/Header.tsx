"use client";

import React, { useState } from "react";
import logo from "../../public/assets/blue-logo.svg";
import Image from "next/image";
import { HiOutlineMenuAlt4 } from "react-icons/hi";
import { motion } from "framer-motion";
import Link from "next/link";
import { Lang } from "@/lib/i18n";

const navItems: Record<Lang, { id: number; title: string; path: string }[]> = {
  ru: [
    { id: 1, title: "О НАС", path: "#about" },
    { id: 2, title: "ПРОЕКТЫ", path: "#projects" },
    { id: 3, title: "МИССИЯ", path: "#mission" },
    { id: 4, title: "БЛОГ", path: "#blog" },
  ],
  uz: [
    { id: 1, title: "BIZ HAQIMIZDA", path: "#about" },
    { id: 2, title: "LOYIHALAR", path: "#projects" },
    { id: 3, title: "MISSIYA", path: "#mission" },
    { id: 4, title: "BLOG", path: "#blog" },
  ],
  en: [
    { id: 1, title: "ABOUT", path: "#about" },
    { id: 2, title: "PROJECTS", path: "#projects" },
    { id: 3, title: "MISSION", path: "#mission" },
    { id: 4, title: "BLOG", path: "#blog" },
  ],
};

const contactLabel: Record<Lang, string> = {
  ru: "Контакты",
  uz: "Aloqa",
  en: "Contact",
};

const Header = ({
  background,
  logoImage,
  color,
  lang = "ru",
  onLangChange,
}: {
  background?: string;
  logoImage?: any;
  color?: string;
  lang?: Lang;
  onLangChange?: (lang: Lang) => void;
}) => {
  const [open, setOpen] = useState(false);
  const currentNavItems = navItems[lang];
  const isLightHeader = background === "white";
  const navTextClass = color === "black" ? "text-black hover:text-black/70" : "text-white hover:text-white/80";

  return (
    <>
      <nav
        className={`w-full ${
          isLightHeader ? "bg-white" : "bg-black"
        } flex items-center justify-between py-8 px-5 md:px-10`}
      >
        <Link href={"/"}>
          <Image src={logoImage || logo} alt="comfort-engineering" />
        </Link>
        <ul className="hidden md:flex items-center justify-center gap-8">
          {currentNavItems.map((item) => (
            <li key={item.id}>
              <a
                href={item.path}
                className={`font-medium text-xs ${navTextClass}`}
              >
                {item.title}
              </a>
            </li>
          ))}
        </ul>
        <div className="hidden md:flex items-center gap-3">
          <select
            value={lang}
            onChange={(e) => onLangChange?.(e.target.value as Lang)}
            className={`h-8 rounded-xl px-2 text-xs font-semibold uppercase border outline-none cursor-pointer ${
              isLightHeader
                ? "bg-white text-black border-black/20"
                : "bg-black text-white border-white/20"
            }`}
            aria-label="Select language"
          >
            <option value="ru">RU</option>
            <option value="uz">UZ</option>
            <option value="en">EN</option>
          </select>
          <a href="#contact">
            <button className="font-medium text-sm text-white bg-[#083CBC] hover:bg-[#083CBC]/90 rounded-xl py-2 px-6 cursor-pointer">
              {contactLabel[lang]}
            </button>
          </a>
        </div>

        <div className="flex md:hidden items-center gap-2">
          <select
            value={lang}
            onChange={(e) => onLangChange?.(e.target.value as Lang)}
            className={`h-8 rounded-lg px-2 text-xs font-semibold uppercase border outline-none cursor-pointer ${
              isLightHeader
                ? "bg-white text-black border-black/20"
                : "bg-black text-white border-white/20"
            }`}
            aria-label="Select language"
          >
            <option value="ru">RU</option>
            <option value="uz">UZ</option>
            <option value="en">EN</option>
          </select>
          <HiOutlineMenuAlt4
            size={30}
            color={isLightHeader ? "#111111" : "#787878"}
            className="flex md:hidden"
            onClick={() => setOpen(true)}
          />
        </div>
      </nav>
      {open && (
        <motion.div
          className="fixed top-0 right-0 w-48 h-screen z-50 flex flex-col p-4 bg-black/80 backdrop-blur-md"
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          <button
            onClick={() => setOpen(false)}
            className="self-end text-white text-xl"
          >
            ✕
          </button>
          <nav className="flex flex-col gap-4 mt-8 text-white text-lg">
            <ul className="flex flex-col items-start justify-center gap-8">
              {currentNavItems.map((item) => (
                <li key={item.id} onClick={() => setOpen(false)}>
                  <a
                    href={item.path}
                    className={`font-medium text-xs hover:text-white/80`}
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
            <a href="#contact" onClick={() => setOpen(false)}>
              <button className="font-medium text-sm text-white bg-[#083CBC] hover:bg-[#083CBC]/90 rounded-xl py-2 px-6 cursor-pointer">
                {contactLabel[lang]}
              </button>
            </a>
          </nav>
        </motion.div>
      )}
    </>
  );
};

export default Header;
