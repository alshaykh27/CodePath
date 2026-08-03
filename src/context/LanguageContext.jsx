import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { translations } from "../i18n/translations";

const LanguageContext = createContext({ lang: "ar", dir: "rtl", toggleLang: () => {}, t: (k) => k, pick: () => "" });

function resolvePath(obj, path) {
  return path.split(".").reduce((acc, key) => (acc == null ? acc : acc[key]), obj);
}

/**
 * مزوّد اللغة (العربية / الإنجليزية).
 * يُخزَّن الاختيار في localStorage ويُطبَّق على عنصر <html> عبر lang و dir.
 * الافتراضي: لغة المتصفح إن كانت إنجليزية، وإلا العربية.
 */
export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      const saved = window.localStorage.getItem("codepath_lang");
      if (saved === "ar" || saved === "en") return saved;
      const nav = (window.navigator.language || "").toLowerCase();
      return nav.startsWith("en") ? "en" : "ar";
    } catch {
      return "ar";
    }
  });

  const dir = lang === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("lang", lang);
    root.setAttribute("dir", dir);
    try {
      window.localStorage.setItem("codepath_lang", lang);
    } catch {
      /* التخزين قد يكون غير متاح */
    }
    document.title = lang === "en" ? "CodePath — Your path to mastering programming" : "CodePath — طريقك لاحتراف البرمجة";
  }, [lang, dir]);

  /** ترجمة مفتاح نصي مع دعم معاملات {key} */
  const t = useCallback(
    (path, params) => {
      const dict = translations[lang] || translations.ar;
      const value = resolvePath(dict, path);
      if (value == null) return path;
      if (typeof value !== "string") return value;
      if (!params) return value;
      return Object.entries(params).reduce(
        (str, [key, val]) => str.split(`{${key}}`).join(String(val)),
        value
      );
    },
    [lang]
  );

  /** اختيار الحقل المناسب للغة من بيانات المجالات والخرائط (obj.name / obj.nameEn) */
  const pick = useCallback(
    (obj, key) => {
      if (!obj) return "";
      const enKey = `${key}En`;
      if (lang === "en" && obj[enKey] != null && obj[enKey] !== "") return obj[enKey];
      return obj[key] ?? "";
    },
    [lang]
  );

  /** نسخة ملوّنة (localized) من كائن المجال */
  const localizeField = useCallback(
    (field) =>
      field
        ? { ...field, name: pick(field, "name"), description: pick(field, "description") }
        : field,
    [pick]
  );

  /** نسخة ملوّنة من كائن خريطة الطريق مع ترجمة كل العقد والمصادر */
  const localizeRoadmap = useCallback(
    (roadmap) => {
      if (!roadmap) return roadmap;
      return {
        ...roadmap,
        name: pick(roadmap, "name"),
        tagline: pick(roadmap, "tagline"),
        summary: pick(roadmap, "summary"),
        nodes: (roadmap.nodes || []).map((node) => ({
          ...node,
          title: pick(node, "title"),
          description: pick(node, "description"),
          resources: (node.resources || []).map((res) => ({
            ...res,
            title: pick(res, "title"),
            type: pick(res, "type"),
          })),
        })),
      };
    },
    [pick]
  );

  const value = useMemo(
    () => ({ lang, dir, toggleLang: () => setLang((l) => (l === "ar" ? "en" : "ar")), t, pick, localizeField, localizeRoadmap }),
    [lang, dir, t, pick, localizeField, localizeRoadmap]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export const useLanguage = () => useContext(LanguageContext);
