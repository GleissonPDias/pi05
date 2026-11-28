/**
 * Preferências de acessibilidade do usuário (tamanho do texto e alto contraste).
 *
 * Ficam guardadas neste navegador e valem para o sistema inteiro: o tamanho
 * muda a fonte base do <html> (todo o layout usa rem, então tudo acompanha) e o
 * contraste liga a classe `alto-contraste` (cores definidas no index.css).
 */

import { allowsPreferences } from "./consent";

const KEY = "salvo.acessibilidade.v1";

/** Escalas disponíveis para o texto (100% = padrão). */
export const FONT_SCALES = [87.5, 100, 112.5, 125, 137.5];
const DEFAULT_SCALE = 1;

export const DEFAULT_PREFS = { scale: DEFAULT_SCALE, contrast: false };

export function loadAccessibility() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "null");
    if (!saved) return DEFAULT_PREFS;
    const scale = Number.isInteger(saved.scale) && FONT_SCALES[saved.scale] ? saved.scale : DEFAULT_SCALE;
    return { scale, contrast: Boolean(saved.contrast) };
  } catch {
    return DEFAULT_PREFS;
  }
}

export function applyAccessibility(prefs) {
  const root = document.documentElement;
  const percent = FONT_SCALES[prefs.scale] ?? 100;
  root.style.fontSize = percent === 100 ? "" : `${percent}%`;
  root.classList.toggle("alto-contraste", Boolean(prefs.contrast));
}

export function saveAccessibility(prefs) {
  applyAccessibility(prefs);
  try {
    // Com "Só o essencial", a preferência vale só até recarregar a página.
    if (allowsPreferences()) localStorage.setItem(KEY, JSON.stringify(prefs));
  } catch {
    // Sem armazenamento (modo privado): a preferência vale só até recarregar.
  }
  window.dispatchEvent(new CustomEvent("salvo:acessibilidade", { detail: prefs }));
}
