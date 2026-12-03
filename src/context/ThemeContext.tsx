import { createContext } from "react";

type ThemeContextType = {
    theme: string,
    toggleTheme: () => void //funcao que não retorna nada
}

export const ThemeContext = createContext<ThemeContextType | null> (null) 
// cria o contexto dizendo que o tipo dos dados vai ser ThemeContextType ou null
// (null) — define o valor padrão como null, que é o que qualquer componente vai receber se não houver um Provider acima dele na árvore


