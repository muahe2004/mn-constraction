import { useOpenContactForm } from '../contactFormState'
import { useTranslation } from 'react-i18next'

export default function HomeHero() {
    const { t } = useTranslation()
    const openForm = useOpenContactForm()
    const highlights = t('hero.highlights', { returnObjects: true }) as { title: string; detail: string }[]

    return (
        <section
            aria-labelledby="hero-title"
            className="relative isolate flex min-h-svh items-center overflow-hidden bg-[#07192c] text-white"
        >
            <div
                className="absolute inset-0 -z-20 bg-cover bg-[58%_center] lg:bg-center"
                style={{ backgroundImage: "url('/hero_thumb.JPG')" }}
                aria-hidden="true"
            />
            <div
                className="absolute inset-0 -z-10 bg-gradient-to-r from-[#06182d]/95 via-[#06182d]/75 to-[#06182d]/35 lg:to-[#06182d]/15"
                aria-hidden="true"
            />

            <div className="mx-auto flex w-full max-w-[1440px] flex-col justify-between gap-16 px-6 py-24 sm:px-10 min-h-svh lg:px-20 lg:py-28">
                <div className="max-w-[760px]">
                    <p className="mb-5 text-sm font-semibold tracking-[0.22em] text-[#ff7779] uppercase sm:text-base">
                        {t("hero.eyebrow")}
                    </p>
                    <h1 id="hero-title" className="text-[clamp(3rem,6.4vw,6rem)] leading-[1.04] font-bold tracking-[-0.035em]">
                        {t("hero.title")} <span className="block text-[#ff7779]">{t("hero.titleAccent")}</span>
                    </h1>
                    <p className="mt-7 max-w-[580px] text-lg leading-relaxed text-white/85 sm:text-xl">
                        {t("hero.description")}
                    </p>
                    <button type="button" onClick={openForm}
                        className="mt-9 inline-flex cursor-pointer min-h-12 items-center justify-center rounded-sm bg-primary px-7 py-3 text-base font-semibold text-white transition-colors hover:bg-[#d92227] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                        {t("header.cta")}
                    </button>
                </div>

                <div className="grid gap-6 border-t border-white/35 pt-7 sm:grid-cols-3 sm:gap-8">
                    {highlights.map((item, index) => (
                        <div key={item.title} className="flex items-start gap-4">
                            <span className="text-sm font-bold text-[#ff7779]">{String(index + 1).padStart(2, "0")}</span>
                            <div>
                                <h2 className="text-lg font-semibold leading-snug">{item.title}</h2>
                                <p className="mt-1 text-sm leading-relaxed text-white/70">{item.detail}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
