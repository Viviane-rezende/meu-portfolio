import {
  createContext,
  useContext,
  useState,
} from "react";
import type { ReactNode } from "react";

type Idioma = "pt" | "en" | "es";

const traducoes = {
  pt: {
    inicio: "Início",
    sobreProjeto: "Sobre o projeto",
    descricao: "Descrição",
    contribuicao: "Minha contribuição",
    verCodigo: "Ver código no GitHub",
    funcionamento: "O projeto em funcionamento",
    anterior: "Imagem anterior",
    proxima: "Próxima imagem",
  },
  en: {
    inicio: "Home",
    sobreProjeto: "About the project",
    descricao: "Description",
    contribuicao: "My contribution",
    verCodigo: "View code on GitHub",
    funcionamento: "Project screenshots",
    anterior: "Previous image",
    proxima: "Next image",
  },
  es: {
    inicio: "Inicio",
    sobreProjeto: "Sobre el proyecto",
    descricao: "Descripción",
    contribuicao: "Mi contribución",
    verCodigo: "Ver código en GitHub",
    funcionamento: "Capturas del proyecto",
    anterior: "Imagen anterior",
    proxima: "Imagen siguiente",
  },
};

interface IdiomaContextValue {
  idioma: Idioma;
  alterarIdioma: (idioma: Idioma) => void;
  textos: (typeof traducoes)["pt"];
}

const IdiomaContext = createContext<
  IdiomaContextValue | undefined
>(undefined);

export function IdiomaProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [idioma, setIdioma] = useState<Idioma>("pt");

  function alterarIdioma(novoIdioma: Idioma) {
    setIdioma(novoIdioma);
    document.documentElement.lang =
      novoIdioma === "pt" ? "pt-BR" : novoIdioma;
  }

  return (
    <IdiomaContext.Provider
      value={{
        idioma,
        alterarIdioma,
        textos: traducoes[idioma],
      }}
    >
      {children}
    </IdiomaContext.Provider>
  );
}

export function useIdioma() {
  const contexto = useContext(IdiomaContext);

  if (!contexto) {
    throw new Error(
      "useIdioma deve estar dentro de IdiomaProvider."
    );
  }

  return contexto;
}