"use client";
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import enTranslation from '../locales/en/translation.json';
import frTranslation from '../locales/fr/translation.json';
import hiTranslation from '../locales/hi/translation.json';
import arTranslation from '../locales/ar/translation.json';

const resources = {
  en: { translation: enTranslation },
  fr: { translation: frTranslation },
  hi: { translation: hiTranslation },
  ar: { translation: arTranslation },
};

if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
    initImmediate: false,
  });
}

export default i18n;
