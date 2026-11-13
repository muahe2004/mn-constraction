import type { ReactNode } from 'react'
import Header from '../components/Header'

type PublicLayoutProps = {
  children: ReactNode
}

export default function PublicLayout({ children }: PublicLayoutProps) {
  return (
    <>
      <Header />
      <main>{children}</main>
    </>
  )
}
