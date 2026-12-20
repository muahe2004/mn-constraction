import { useOpenContactForm } from './contactFormState'
import { useTranslation } from 'react-i18next'

export default function Header() {
    const { t, i18n } = useTranslation()
    const openForm = useOpenContactForm()
    const changeLanguage = (language: 'vi' | 'en') => {
        void i18n.changeLanguage(language)
    }

    return (
        <header className="sticky top-0 z-50 border-b border-border-primary bg-white px-5 py-3 sm:px-10 lg:px-20">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
                <a className="inline-flex shrink-0 items-center" href="/" aria-label={t("header.homeAria")}>
                    <img className="block h-auto w-[135px]" src="/logo.png" alt="Construction" />
                </a>

                <nav aria-label={t("header.navAria")} className="hidden items-center gap-8 md:flex">
                    <a className="text-sm text-gray-700 transition-colors hover:text-primary" href="/">{t("header.home")}</a>
                    <a className="text-sm text-gray-700 transition-colors hover:text-primary" href="/#about">{t("header.about")}</a>
                    <a className="text-sm text-gray-700 transition-colors hover:text-primary" href="/#services">{t("header.services")}</a>
                    <a className="text-sm text-gray-700 transition-colors hover:text-primary" href="/#contact">{t("header.contact")}</a>
                </nav>

                <div className="flex items-center gap-2 sm:gap-4">
                    <div role="group" aria-label={t("header.languageAria")} className="flex items-center gap-1 text-sm font-semibold">
                        {(['vi', 'en'] as const).map((language) => (
                            <button
                                key={language}
                                type="button"
                                onClick={() => changeLanguage(language)}
                                aria-pressed={i18n.resolvedLanguage === language}
                                className={`cursor-pointer rounded px-2 py-1 transition-colors ${i18n.resolvedLanguage === language ? 'bg-secondary text-white' : 'text-gray-700 hover:text-primary'}`}
                            >
                                {language.toUpperCase()}
                            </button>
                        ))}
                    </div>
                <button type="button" onClick={openForm}
                    className="hidden cursor-pointer rounded-full border border-border-primary px-6 py-2 text-sm font-medium transition-colors hover:bg-secondary hover:text-white sm:inline-flex"
                >
                    {t("header.cta")}
                </button>
                </div>
            </div>
        </header>
    )
}
