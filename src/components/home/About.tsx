import { useOpenContactForm } from '../contactFormState'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

const images = ['/about1.png', '/about2.png', '/about3.png']

export default function About() {
  const { t } = useTranslation()
  const openForm = useOpenContactForm()
  const [activeImage, setActiveImage] = useState(0)
  const slideCaptions = t('about.slideCaptions', { returnObjects: true }) as string[]

  useEffect(() => {
    const timer = window.setInterval(() => setActiveImage((current) => (current + 1) % images.length), 4000)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <section id="about" aria-labelledby="about-title" className="bg-background-primary px-5 py-20 sm:px-10 lg:px-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-10 overflow-hidden rounded-[28px] bg-secondary p-6 text-white shadow-[0_24px_70px_rgba(0,79,152,0.16)] sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16 lg:p-16">
        <div className="relative min-h-[340px] overflow-hidden rounded-[22px] sm:min-h-[440px]">
          <div className="absolute inset-0 flex transition-transform duration-700 ease-in-out motion-reduce:transition-none" style={{ transform: `translateX(-${activeImage * 100}%)` }}>
            {images.map((src, index) => (
              <img key={src} src={src} alt={t('about.imageAlt')} loading={index === 0 ? 'eager' : 'lazy'} className="h-full w-full shrink-0 object-cover object-center" />
            ))}
          </div>
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#06182d]/85 to-transparent p-6 pt-24">
            <p className="max-w-[calc(100%-5rem)] truncate whitespace-nowrap text-base font-semibold sm:text-xl">{slideCaptions[activeImage]}</p>
          </div>
          <div className="absolute right-5 bottom-5 flex gap-2" aria-label="Image slides">
            {images.map((src, index) => (
              <button key={src} type="button" onClick={() => setActiveImage(index)} aria-label={`Show image ${index + 1}`} aria-current={activeImage === index ? 'true' : undefined} className={`h-2.5 w-2.5 cursor-pointer rounded-full transition-colors ${activeImage === index ? 'bg-white' : 'bg-white/50 hover:bg-white/80'}`} />
            ))}
          </div>
        </div>

        <div className="max-w-xl py-2 lg:py-8">
          <p className="mb-5 text-sm font-semibold tracking-[0.2em] text-white/65 uppercase">{t('about.eyebrow')}</p>
          <h2 id="about-title" className="text-[clamp(2.5rem,4vw,4.5rem)] leading-[1.08] font-bold tracking-[-0.035em]">
            {t('about.title')} <span className="text-[#ff7779]">{t('about.titleAccent')}</span>
          </h2>
          <p className="mt-6 max-w-[48ch] text-base leading-[1.75] text-white/80 sm:text-lg">
            {t('about.description')}
          </p>
          <button type="button" onClick={openForm}
            className="mt-8 inline-flex cursor-pointer min-h-12 items-center justify-center rounded-full bg-white px-7 py-3 text-base font-semibold text-secondary transition-colors hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            {t('about.cta')}
          </button>
        </div>
      </div>
    </section>
  )
}
