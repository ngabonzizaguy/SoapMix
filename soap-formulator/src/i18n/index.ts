import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './en.json'
import rw from './rw.json'
import fr from './fr.json'

void i18n.use(initReactI18next).init({
  fallbackLng: 'en',
  lng: 'en',
  resources: {
    en: { translation: en },
    rw: { translation: rw },
    fr: { translation: fr },
  },
  interpolation: { escapeValue: false },
})

export default i18n

