import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './locales/en.json'
import ptBR from './locales/pt-BR.json'

function browserLanguage(): 'pt-BR' | 'en' {
  for (const language of navigator.languages?.length
    ? navigator.languages
    : [navigator.language]) {
    const base = language.toLowerCase().split('-')[0]
    if (base === 'pt') return 'pt-BR'
    if (base === 'en') return 'en'
  }
  return 'pt-BR'
}

void i18n.use(initReactI18next).init({
  resources: {
    'pt-BR': { translation: ptBR },
    en: { translation: en },
  },
  lng: browserLanguage(),
  fallbackLng: 'pt-BR',
  interpolation: { escapeValue: false },
})

function updateDocument(language: string) {
  document.documentElement.lang = language
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute('content', i18n.t('description'))
}

updateDocument(i18n.resolvedLanguage ?? 'pt-BR')
i18n.on('languageChanged', updateDocument)
window.addEventListener('languagechange', () => {
  void i18n.changeLanguage(browserLanguage())
})

export default i18n
