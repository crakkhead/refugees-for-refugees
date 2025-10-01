import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

export const useI18nSetup = (namespace) => {
  const { t, i18n } = useTranslation(namespace);
  const [isReady, setIsReady] = useState(false);

  const rtlLanguages = ["ar", "fa"];
  const isRtl = rtlLanguages.includes(i18n.language);

  useEffect(() => {
    if (i18n.isInitialized) {
      setIsReady(true);
    } else {
      i18n.on("initialized", () => setIsReady(true));
    }
  }, [i18n]);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute("dir", isRtl ? "rtl" : "ltr");
      document.documentElement.lang = i18n.language;
    }
  }, [i18n.language, isRtl]);

  return { t, i18n, isReady , isRtl };
};
