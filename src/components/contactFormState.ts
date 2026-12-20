import { createContext, useContext } from 'react'

export const ContactFormContext = createContext<(() => void) | null>(null)

export function useOpenContactForm() {
  const open = useContext(ContactFormContext)
  if (!open) throw new Error('ContactFormProvider is missing')
  return open
}
