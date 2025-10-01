"use client";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { useI18nSetup } from "../hooks/useI18nSetup";
import { languages } from "../utils/languages";
import { useNavigate } from "react-router-dom";

export default function HomePage() {
  const { t, i18n, isReady } = useI18nSetup("common");

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  const helpTopics = t("topics", {
    returnObjects: true,
    defaultValue: [
      "Erste Schritte",
      "Nürnberg Digital",
      "Finanzielle Hilfen",
      "Wohnen",
      "Kita & Schule",
      "Gesundheit",
      "Arbeit & Beruf",
      "Bildung",
      "Sprachkurse",
      "Sonstiges",
    ],
  });

  const navigate = useNavigate();

  const handleClickToForm = (theme) => {
    navigate("/contact", { state: { theme } });
  };

  const handleClickToContact = () => {
    navigate("/about-us");
  };

  if (!isReady) return null;

  return (
    <main className="font-sans bg-white min-h-screen flex flex-col justify-between">
      <Header />
      {/* Hintergrundbild mit Textboxen */}
      <div className="relative h-[60vh] bg-[url(/img/r4r.jpg)] bg-cover bg-center">
        <div className="absolute inset-0 bg-white/30 flex justify-center items-center px-4">
          <div className="flex flex-col md:flex-row justify-between items-start gap-6 w-full max-w-6xl">
            
            {/* Linke Box – etwas höher */}
            <div className="bg-[#145468cc] px-4 py-3 rounded shadow w-full md:w-1/2 max-w-md md:mt-[-40px]">
              <h1 className="text-2xl md:text-4xl font-bold text-white leading-snug">
                Refugees for Refugees
              </h1>
              <p className="text-sm md:text-base text-white mt-1">
                {t("subtitle")}
              </p>
            </div>

            {/* Rechte Box */}
            <div className="bg-[#e7e6e6d9] px-5 py-4 rounded shadow w-full md:w-1/2 max-w-md text-black text-sm md:text-base leading-relaxed md:mt-[40px]">
              {t("welcome")}
              <div>
                <button
                  onClick={() => handleClickToContact()}
                  className="bg-[#c3c2c2] m-2 hover:bg-[#b9ce00] text-black font-semibold py-2 px-4 rounded shadow transition-all cursor-pointer"
                >
                  {t("more_about_us_button")}
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>



      {/* Sprachwahl unten */}
      <div className="bg-[#b9ce00] py-6 px-4 text-center">
        <h2 className="text-lg font-semibold mb-4">{t("choose_language")}</h2>
        <div className="flex flex-wrap justify-center gap-3">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => changeLanguage(lang.code)}
              className="bg-white rounded-full px-4 py-2 shadow font-semibold cursor-pointer"
            >
              {lang.label}
            </button>
          ))}
        </div>
      </div>

      {/* Themenbereiche */}
      <div className="bg-cyan-900 text-white py-10 px-4">
        <h2 className="text-2xl font-semibold text-center mb-8">
          {t("help_question")}
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 max-w-6xl mx-auto">
          {helpTopics.map((item, index) => (
            <button
              key={index}
              className="bg-sky-100 text-black rounded p-4 text-center shadow font-semibold cursor-pointer"
              onClick={() => handleClickToForm(index)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </main>
  );
}
