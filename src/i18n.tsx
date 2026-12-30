import {createContext, useContext, useEffect, useState, type ReactNode} from 'react';
import {RU} from './data/ru';

export type Lang = 'ky' | 'ru';

const STORAGE_KEY = 'elgiza_lang';

// The Kyrgyz text in the components is the source; Russian is looked up by it in data/ru.ts.
function translate(lang: Lang, text: string): string {
  return lang === 'ru' ? (RU[text] ?? text) : text;
}

interface LangValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (text: string) => string;
}

const LangContext = createContext<LangValue>({
  lang: 'ky',
  setLang: () => {},
  t: (text) => text,
});

function readStoredLang(): Lang {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'ru' ? 'ru' : 'ky';
  } catch {
    return 'ky';
  }
}

export function LangProvider({children}: {children: ReactNode}) {
  const [lang, setLang] = useState<Lang>(readStoredLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        'content',
        translate(
          lang,
          'Бизнес үчүн заманбап сайттарды, веб-тиркемелерди жана автоматташтыруу системаларын иштеп чыгабыз.'
        )
      );
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage access errors
    }
  }, [lang]);

  return (
    <LangContext.Provider value={{lang, setLang, t: (text) => translate(lang, text)}}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
