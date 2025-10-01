import { useTranslation } from "react-i18next";
import { Link } from 'react-router-dom';

export default function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-white text-blue-900 py-3 border-t border-gray-300">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-3 text-sm">
        {/* © Jahr + Organisation */}
        <div className="text-center md:text-left">
          © {year} {t("orgName")}
        </div>

        {/* Link-Bereich */}
        <div className="flex flex-wrap justify-center gap-4">
          <Link to={'/about-us'}>{t("about")}</Link>
          <Link to={'/privacy-notice'}>Datenschutz</Link>
          <Link to={'/impressum'}>Impressum</Link>
        </div>

        {/* Social Media Icons */}
        <div className="flex items-center gap-2">
          <span>{t("followUs")}</span>
          <a href="https://www.instagram.com" target="_blank" rel="noreferrer">
            <img src="/img/instagram.svg" alt="Instagram" className="h-4" />
          </a>
          <a href="https://www.linkedin.com" target="_blank" rel="noreferrer">
            <img src="/img/linkedin.svg" alt="LinkedIn" className="h-4" />
          </a>
          <a href="https://www.facebook.com" target="_blank" rel="noreferrer">
            <img src="/img/facebook.svg" alt="Facebook" className="h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
