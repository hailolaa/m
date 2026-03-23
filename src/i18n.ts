import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import enTranslation from './locales/en.json';
import amTranslation from './locales/amh.json';
import tirTranslation from './locales/tir.json';
import ormTranslation from './locales/orm.json';
import somTranslation from './locales/som.json';
import esTranslation from './locales/es.json';
import frTranslation from './locales/fr.json';
import deTranslation from './locales/de.json';
import itTranslation from './locales/it.json';
import ptTranslation from './locales/pt.json';
import arTranslation from './locales/ar.json';
import zhTranslation from './locales/zh.json';
import jpTranslation from './locales/jp.json';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: enTranslation },
      amh: { translation: amTranslation },
      tir: { translation: tirTranslation },
      orm: { translation: ormTranslation },
      som: { translation: somTranslation },
      es: { translation: esTranslation },
      fr: { translation: frTranslation },
      de: { translation: deTranslation },
      it: { translation: itTranslation },
      pt: { translation: ptTranslation },
      ar: { translation: arTranslation },
      zh: { translation: zhTranslation },
      jp: { translation: jpTranslation }
    },
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false // React already escapes by default
    }
  });

export default i18n;
