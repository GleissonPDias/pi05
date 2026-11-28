/**
 * Consentimento de privacidade (LGPD) para o armazenamento no navegador.
 *
 * O Salvô não usa cookies. Ele guarda dados no armazenamento local do navegador:
 * - essenciais (sempre): sessão de acesso, modo de uso e dados ainda não enviados ao servidor;
 * - preferências (só se a pessoa permitir): tamanho do texto, contraste e avisos lidos.
 *
 * A escolha fica registrada com a data e a versão da política. Quando a versão
 * muda, a faixa de aviso volta a aparecer.
 */

const KEY = "salvo.consentimento.v1";

/** Atualize junto com a data da Política de Privacidade (legalDocuments.js). */
export const CONSENT_VERSION = "2026-11-28";

export const CONSENT_EVENT = "salvo:consentimento";

/** Chaves de preferência apagadas quando a pessoa escolhe "Só o essencial". */
const PREFERENCE_KEYS = ["salvo.acessibilidade.v1", "salvo.notifications.read.v1"];

export function getConsent() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "null");
    if (!saved || saved.version !== CONSENT_VERSION) return null;
    return saved.choice === "todos" || saved.choice === "essenciais" ? saved : null;
  } catch {
    return null;
  }
}

/**
 * Preferências podem ser guardadas, a menos que a pessoa tenha recusado.
 * (São funções que a própria pessoa aciona, como aumentar o texto.)
 */
export function allowsPreferences() {
  return getConsent()?.choice !== "essenciais";
}

function notify() {
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: getConsent() }));
}

/** choice: "todos" | "essenciais" */
export function saveConsent(choice) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ choice, version: CONSENT_VERSION, at: new Date().toISOString() }));
    if (choice === "essenciais") PREFERENCE_KEYS.forEach((key) => localStorage.removeItem(key));
  } catch {
    // Sem armazenamento (modo privado): a escolha vale só até recarregar.
  }
  notify();
}

/** Apaga a escolha para a faixa aparecer de novo (usado em "Rever minha escolha"). */
export function resetConsent() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // ignora
  }
  notify();
}
