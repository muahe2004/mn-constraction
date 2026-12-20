import type { ReactNode } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'

type PublicLayoutProps = {
  children: ReactNode
}

export default function PublicLayout({ children }: PublicLayoutProps) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  )
}
