import Footer from "../components/Footer";
import "../lib/i18n";
import Header from "../components/Header";
import { useI18nSetup } from "../hooks/useI18nSetup"; 
import { Trans } from 'react-i18next';

export default function AboutUs() {
  const { t, isReady, isRtl} = useI18nSetup('common');

  if (!isReady) return null;

  return (
    <main className="font-sans bg-white min-h-screen flex flex-col justify-between">
      {/* Header */}
      <Header></Header>

      {/* Inhalt */}
      <section
        className={`flex flex-col md:flex-row justify-center items-start md:items-center px-6 md:px-16 py-16 gap-10 ${
          isRtl ? "text-right" : "text-left"
        }`}
      >
        {/* Bild */}
        <div className="max-w-md w-full">
          <img
            src="/img/r4r.jpg"
            alt="Zusammenhalt Illustration"
            className="w-full h-auto object-contain"
          />
        </div>

        {/* Text */}
        <div className="max-w-xl text-blue-900 text-base leading-relaxed">
          <h1 className="text-3xl font-semibold mb-6">
            {t(
              "about_us_title",
              "Refugees for Refugees (Ansprechpartner für Neuankömmlinge)"
            )}
          </h1>
          <p>
	    <Trans i18nKey="about_us_text" components={{ strong: <strong />, br: <br /> }} />
          </p>
        </div>
      </section>

      {/* Footer */}
      <Footer/>
    </main>
  );
}
