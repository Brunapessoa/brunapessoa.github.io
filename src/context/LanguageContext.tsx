import { createContext } from "react"


type languageContextType = {
    language: string,
    setLanguage: (lang: string) => void,
    translations: { [key:string]: string }
}

export const LanguageContext = createContext<languageContextType | null> (null) 

