import type { ReactNode } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { ContactFormProvider } from '../components/ContactFormContext'

type PublicLayoutProps = {
  children: ReactNode
}

export default function PublicLayout({ children }: PublicLayoutProps) {
  return (
    <ContactFormProvider>
      <Header />
      <main>{children}</main>
      <Footer />
    </ContactFormProvider>
  )
}
