import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './locales/en.json'
import vi from './locales/vi.json'

const savedLanguage = localStorage.getItem('language')
const initialLanguage = savedLanguage === 'en' || savedLanguage === 'vi' ? savedLanguage : 'vi'

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    vi: { translation: vi },
  },
  lng: initialLanguage,
  fallbackLng: 'vi',
  supportedLngs: ['vi', 'en'],
  interpolation: { escapeValue: false },
})

document.documentElement.lang = initialLanguage
i18n.on('languageChanged', (language) => {
  document.documentElement.lang = language
  localStorage.setItem('language', language)
})

export default i18n
