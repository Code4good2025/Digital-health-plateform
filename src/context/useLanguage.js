import { useContext } from 'react'
import { LanguageContext } from './LanguageContextCore'

export function useLanguage() {
  return useContext(LanguageContext)
}
export default useLanguage
