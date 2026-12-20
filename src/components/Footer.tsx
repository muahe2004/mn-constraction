import { useTranslation } from 'react-i18next'
import { useOpenContactForm } from './contactFormState'

export default function Footer() {
  const { t } = useTranslation()
  const openForm = useOpenContactForm()

  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[#202020]">
      <div className="bg-white pt-12 sm:pt-20">
        <div className="w-full rounded-t-[36px] bg-secondary px-7 pt-12 pb-9 text-white sm:px-12 lg:px-20 lg:pt-16">
          <div className="grid gap-5 text-base leading-relaxed lg:grid-cols-[minmax(0,1.8fr)_minmax(0,0.8fr)_minmax(0,1fr)] lg:gap-10">
            <p className="max-w-md">{t('footer.description')}</p>
            <a href="tel:0989041979" className="w-fit transition-colors hover:text-primary focus-visible:text-primary">0989041979</a>
            <a href="mailto:lyvantu2014hy@gmail.com" className="w-fit break-all transition-colors hover:text-primary focus-visible:text-primary">lyvantu2014hy@gmail.com</a>
          </div>

          <button type="button" onClick={openForm} className="group mt-14 cursor-pointer inline-flex max-w-full items-center gap-7 text-[clamp(2.5rem,6vw,5.5rem)] leading-none font-normal tracking-[-0.04em] sm:mt-20">
            <span className="text-primary transition-colors group-hover:text-white">{t('footer.ctaAccent')}</span>
            <span className="text-white transition-colors group-hover:text-primary">{t('footer.ctaRest')}</span>
            <span aria-hidden="true" className="ml-2 text-[0.75em] transition-transform group-hover:translate-x-2 group-hover:-translate-y-2">↗</span>
          </button>

          <p className="mt-16 text-sm text-white/80 sm:mt-20">© {currentYear} Minh Nguyen Constraction — {t('footer.rights')}</p>
        </div>
      </div>
    </footer>
  )
}
