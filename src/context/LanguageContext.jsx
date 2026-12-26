import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import te from '../i18n/te.js';

const STORAGE_KEY = 'tulasi-language';

function savedLanguage() {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'te' ? 'te' : 'en';
  } catch {
    return 'en';
  }
}

// `text` is the English wording, looked up in src/i18n/te.js, or an [English, Telugu] pair.
// `{name}` in the wording is replaced with values.name.
function translate(language, text, values) {
  let result;
  if (Array.isArray(text)) result = text[language === 'te' ? 1 : 0];
  else if (language === 'te') {
    result = te[text];
    // Sizes and codes such as "6 ft × 3 ft" have no translation. Anything else is reported.
    if (result === undefined && import.meta.env.DEV && /[a-z]{4}/i.test(text)) {
      (window.missingTelugu ??= new Set()).add(text);
    }
    result ??= text;
  } else result = text;
  return values ? result.replace(/\{(\w+)\}/g, (match, name) => values[name] ?? match) : result;
}

// Wording with *emphasis* and line breaks, as React content.
function toContent(text) {
  return text.split(/(\*[^*]+\*|\n)/).map((part, index) => {
    if (part === '\n') return <br key={index} />;
    return part.startsWith('*') ? <em key={index}>{part.slice(1, -1)}</em> : part;
  });
}

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(savedLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // The choice still works for this visit when storage is unavailable.
    }
  }, [language]);

  const value = useMemo(() => {
    const t = (text, values) => translate(language, text, values);
    return { language, setLanguage, t, rich: (text, values) => toContent(t(text, values)) };
  }, [language]);

  return <LanguageContext value={value}>{children}</LanguageContext>;
}

export const useLanguage = () => useContext(LanguageContext);
