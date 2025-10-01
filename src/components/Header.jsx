import { useTranslation } from "react-i18next";
import { useState } from "react";
import { languages } from "../utils/languages";
import { useNavigate } from "react-router-dom";

export default function Header() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const [languageMenuOpen, setLanguageMenuOpen] = useState(false);

  const toggleLanguageMenu = () => {
    setLanguageMenuOpen(!languageMenuOpen);
  };

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    setLanguageMenuOpen(false);
  };

  const handleClickToHome = () => {
    navigate("/");
  };

  return (
    <div>
	<header className="sticky top-0 z-40 bg-white px-6 py-2 shadow relative h-20 md:h-24 flex items-center justify-center">
        <div className="flex justify-center" onClick={() =>handleClickToHome()}>
          <img
            src="/img/logo1.png"
            alt="Logo"
            className="h-16 md:h-20 object-contain"
          />
        </div>
	<div className="absolute top-1/2 right-4 -translate-y-1/2 z-50" dir="ltr">
	  {/* <div className="absolute top-2 right-4 z-50" dir="ltr">*/}
          <button
            onClick={toggleLanguageMenu}
            className="bg-[#b9ce00] px-4 py-2 text-right font-semibold text-lg flex items-center gap-2 cursor-pointer"
          >
            {i18n.language.toUpperCase()} 🌐
          </button>
        </div>
      </header>

      {/* Sprachmenü */}
      <div
        dir="ltr"
        className={`fixed top-0 right-0 h-full w-64 bg-lime-300 shadow-lg transform transition-transform duration-300 z-50 ${
          languageMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center p-4 border-b border-lime-500">
          <span className="text-lg font-semibold">{t("choose_language")}</span>
          <button onClick={toggleLanguageMenu} className="cursor-pointer">
            ✕
          </button>
        </div>
        <div className="flex flex-col p-4 gap-2 overflow-y-auto max-h-full">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => changeLanguage(lang.code)}
              className="text-left py-2 px-3 hover:bg-lime-200 font-medium text-slate-900 cursor-pointer"
            >
              {lang.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
