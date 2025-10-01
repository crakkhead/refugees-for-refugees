import "../lib/i18n";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { useI18nSetup } from "../hooks/useI18nSetup";
import { useNavigate } from 'react-router-dom';

export default function ConfirmationPage() {
  const { t, isReady } = useI18nSetup("form");
  const navigate = useNavigate();

  if (!isReady) return null;


  const handleClick = () => {
    navigate('/');
  };

  return (
    <main className="font-sans bg-white min-h-screen flex flex-col justify-between">
      <Header />

      {/* Bestätigungsbereich */}
      <div className="flex-grow flex items-center justify-center px-4 py-16">
        <div className="bg-[#B9CE00] p-8 md:p-10 rounded shadow-md text-center max-w-xl w-full">
          <img
            src="/img/confirmation-check.svg"
            alt="Bestätigung"
            className="mx-auto mb-6 w-12 h-12 md:w-16 md:h-16"
          />
          <p className="text-black text-sm md:text-base font-medium leading-relaxed">
            {t("confirmation_message", {
              defaultValue:
                "Vielen Dank für Ihre Nachricht! Wir haben Ihre Anfrage erfolgreich erhalten und danken Ihnen für Ihr Vertrauen. Unser Team wird Ihre Nachricht sorgfältig prüfen und sich so bald wie möglich bei Ihnen melden. Wir stehen Ihnen auch in Zukunft gerne zur Verfügung.",
            })}
          </p>
          <button className="bg-white mt-4 rounded-full px-4 py-2 shadow font-semibold cursor-pointer" onClick={handleClick}>
            {t("back_to_home")}
            </button>
        </div>
      </div>

      <Footer />
    </main>
  );
}
