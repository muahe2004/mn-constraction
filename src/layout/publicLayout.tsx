import type { ReactNode } from 'react'
import Header from '../components/Header'

type PublicLayoutProps = {
  children: ReactNode
}

export default function PublicLayout({ children }: PublicLayoutProps) {
  return (
    <>
      <Header />
      <main className="border-b border-border-primary">{children}</main>
    </>
  )
}
