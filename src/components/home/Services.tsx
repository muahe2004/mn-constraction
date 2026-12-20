import { useTranslation } from 'react-i18next'

type Service = { title: string; description: string }

export default function Services() {
  const { t } = useTranslation()
  const services = t('services.items', { returnObjects: true }) as Service[]

  return (
    <section id="services" aria-labelledby="services-title" className="bg-white px-5 py-20 sm:px-10 lg:px-20 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <h2 id="services-title" className="text-[clamp(2.2rem,4.2vw,4.5rem)] leading-[1.08] font-bold tracking-[-0.035em] text-text-primary lg:whitespace-nowrap">
          <span className="text-primary">{t('services.titleAccent')}</span> {t('services.title')}
        </h2>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {services.map((service, index) => (
            <article
              key={service.title}
              className={`flex min-h-[250px] flex-col rounded-[28px] p-7 sm:p-8 ${index === 1 ? 'bg-secondary text-white' : 'bg-[#f4f6f8] text-text-primary'}`}
            >
              <span className={`text-2xl font-bold ${index === 1 ? 'text-white' : 'text-primary'}`}>
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="mt-auto pt-10">
                <h3 className="text-2xl font-semibold leading-tight">{service.title}</h3>
                <p className={`mt-3 max-w-sm text-base leading-relaxed ${index === 1 ? 'text-white/80' : 'text-gray-600'}`}>
                  {service.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
