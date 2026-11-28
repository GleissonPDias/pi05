import { Acessibilidade, Privacidade, Termos } from "./LegalTexts";

/** Documentos exibidos no login, no cadastro e na Central de Ajuda. */
export const LEGAL_UPDATED_AT = "28 de novembro de 2026";

export const LEGAL_DOCUMENTS = {
  termos: {
    title: "Termos de Uso",
    subtitle: "Regras para a oficina e para cada pessoa da equipe usarem o Salvô.",
    Body: Termos,
  },
  privacidade: {
    title: "Política de Privacidade",
    subtitle: "Como tratamos os dados pessoais, de acordo com a LGPD.",
    Body: Privacidade,
  },
  acessibilidade: {
    title: "Acessibilidade",
    subtitle: "Recursos disponíveis, limitações conhecidas e como falar com a gente.",
    Body: Acessibilidade,
  },
};
