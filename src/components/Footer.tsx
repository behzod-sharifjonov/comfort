import React from "react";
import logo from "../../public/assets/footer-logo.svg";
import Image from "next/image";
import { Lang } from "@/lib/i18n";

const footerText: Record<Lang, string> = {
  ru: "© 2010-2025 Comfort Engineering. Все права защищены. Все материалы, размещенные на данном сайте, являются объектами интеллектуальной собственности компании Comfort Engineering и охраняются в соответствии с законодательством Республики Узбекистан.",
  uz: "© 2010-2025 Comfort Engineering. Barcha huquqlar himoyalangan. Ushbu saytda joylashtirilgan barcha materiallar Comfort Engineering kompaniyasining intellektual mulki hisoblanadi va O'zbekiston Respublikasi qonunchiligiga muvofiq himoya qilinadi.",
  en: "© 2010-2025 Comfort Engineering. All rights reserved. All materials published on this website are intellectual property of Comfort Engineering and are protected under the laws of the Republic of Uzbekistan.",
};

const Footer = ({ lang = "ru" }: { lang?: Lang }) => {
  return (
    <footer className="w-full px-4 md:px-14 text-black flex flex-col gap-4 md:gap-0 md:flex-row items-start md:items-center justify-between pb-5">
      <Image src={logo} alt="footer-logo" />
      <p className="font-medium text-[10px] md:text-xs text-[#434343] w-full md:w-[730px]">
        {footerText[lang]}
      </p>
    </footer>
  );
};

export default Footer;
