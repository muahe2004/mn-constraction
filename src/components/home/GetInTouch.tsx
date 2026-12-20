import { useTranslation } from 'react-i18next'

export default function GetInTouch() {
  const { t } = useTranslation()
  const contacts = [
    { number: '01', label: t('contact.phone'), value: '0989041979', href: 'tel:0989041979' },
    { number: '02', label: t('contact.email'), value: 'lyvantu2014hy@gmail.com', href: 'mailto:lyvantu2014hy@gmail.com' },
  ]

  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-20 bg-white px-5 py-20 sm:px-10 lg:px-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.6fr)] lg:gap-16">
        <div>
          <h2 id="contact-title" className="text-[clamp(2.8rem,5vw,5rem)] leading-tight font-bold tracking-[-0.035em] text-text-primary">{t('contact.title')}</h2>
          <p className="mt-5 max-w-sm text-lg leading-relaxed text-gray-600">{t('contact.description')}</p>
        </div>
        <div className="border-t border-gray-300">
          {contacts.map((contact) => (
            <a key={contact.number} href={contact.href} className="group grid gap-3 border-b border-gray-300 py-7 transition-colors hover:bg-blue-50 sm:grid-cols-[3rem_9rem_minmax(0,1fr)] sm:items-center sm:gap-5 sm:px-4 sm:py-9">
              <span className="text-sm font-semibold text-gray-500 group-hover:text-secondary">{contact.number}</span>
              <span className="text-base font-medium text-gray-700 group-hover:text-secondary">{contact.label}</span>
              <span className="break-all text-xl font-semibold text-text-primary transition-colors group-hover:text-primary sm:text-2xl lg:text-[clamp(1.25rem,2vw,2rem)]">{contact.value}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
