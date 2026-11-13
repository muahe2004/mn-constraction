export default function Header() {
    return (
        <header className="border-b border-border-primary px-6 py-3">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-8">
                <a className="inline-flex shrink-0 items-center" href="/" aria-label="Trang chủ">
                    <img className="block h-auto w-[135px]" src="/logo.png" alt="Construction" />
                </a>

                <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
                    <a className="text-sm text-gray-700 transition-colors hover:text-primary" href="/">Home</a>
                    <a className="text-sm text-gray-700 transition-colors hover:text-primary" href="/#about">About</a>
                    <a className="text-sm text-gray-700 transition-colors hover:text-primary" href="/#services">Service</a>
                    <a className="text-sm text-gray-700 transition-colors hover:text-primary" href="/#contact">Contact us</a>
                </nav>

                <a
                    className="border border-border-primary rounded-full px-6 py-2 text-sm font-medium transition-colors hover:bg-secondary hover:text-white"
                    href="/#contact"
                >
                    Get in touch
                </a>
            </div>
        </header>
    )
}
