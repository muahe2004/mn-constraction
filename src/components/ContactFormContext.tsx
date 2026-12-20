import { useState, type ReactNode } from 'react'
import { ContactFormContext } from './contactFormState'
import GetInTouchForm from './GetInTouchForm'

export function ContactFormProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  return (
    <ContactFormContext.Provider value={() => setOpen(true)}>
      {children}
      {open && <GetInTouchForm onClose={() => setOpen(false)} />}
    </ContactFormContext.Provider>
  )
}

