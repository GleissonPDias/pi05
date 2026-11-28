import { useEffect, useState } from "react";
import { ContrastIcon, RotateCcwIcon } from "lucide-react";
import { DEFAULT_PREFS, FONT_SCALES, loadAccessibility, saveAccessibility } from "../utils/accessibility";
import { cn } from "../utils/cn";

const control =
  "inline-flex h-8 min-w-8 items-center justify-center gap-1.5 rounded-lg border px-2 text-xs font-bold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-40";

/**
 * Controles de acessibilidade: diminuir/aumentar o texto e alto contraste.
 * A escolha vale para o sistema todo e fica salva neste navegador.
 * - showLabel: mostra o rótulo "Acessibilidade" antes dos botões
 */
function AccessibilityBar({ showLabel = true, className }) {
  const [prefs, setPrefs] = useState(loadAccessibility);

  // Mantém mais de uma barra na tela (ex.: login e ajuda) sincronizadas.
  useEffect(() => {
    const sync = (event) => setPrefs(event.detail);
    window.addEventListener("salvo:acessibilidade", sync);
    return () => window.removeEventListener("salvo:acessibilidade", sync);
  }, []);

  const update = (patch) => {
    const next = { ...prefs, ...patch };
    setPrefs(next);
    saveAccessibility(next);
  };

  const percent = FONT_SCALES[prefs.scale];
  const changed = prefs.scale !== DEFAULT_PREFS.scale || prefs.contrast;

  return (
    <div role="group" aria-label="Acessibilidade" className={cn("flex flex-wrap items-center gap-1.5", className)}>
      {showLabel && (
        <span className="mr-1 text-[11px] font-bold uppercase tracking-wide text-slate-600">Acessibilidade</span>
      )}
      <button
        type="button"
        onClick={() => update({ scale: prefs.scale - 1 })}
        disabled={prefs.scale === 0}
        aria-label="Diminuir o tamanho do texto"
        title="Diminuir texto"
        className={cn(control, "border-slate-300 bg-white text-slate-800 hover:bg-slate-50")}
      >
        A−
      </button>
      <button
        type="button"
        onClick={() => update({ scale: prefs.scale + 1 })}
        disabled={prefs.scale === FONT_SCALES.length - 1}
        aria-label="Aumentar o tamanho do texto"
        title="Aumentar texto"
        className={cn(control, "border-slate-300 bg-white text-slate-800 hover:bg-slate-50")}
      >
        A+
      </button>
      <button
        type="button"
        onClick={() => update({ contrast: !prefs.contrast })}
        aria-pressed={prefs.contrast}
        className={cn(
          control,
          prefs.contrast ? "border-slate-900 bg-slate-900 text-white" : "border-slate-300 bg-white text-slate-800 hover:bg-slate-50",
        )}
      >
        <ContrastIcon className="size-3.5" aria-hidden="true" />
        Contraste
      </button>
      {changed && (
        <button
          type="button"
          onClick={() => update(DEFAULT_PREFS)}
          aria-label="Restaurar o padrão de texto e contraste"
          title="Restaurar padrão"
          className={cn(control, "border-transparent text-slate-600 hover:bg-slate-100")}
        >
          <RotateCcwIcon className="size-3.5" aria-hidden="true" />
        </button>
      )}
      <span className="sr-only" aria-live="polite">
        Texto em {percent}%{prefs.contrast ? ", alto contraste ativado" : ""}.
      </span>
    </div>
  );
}

export default AccessibilityBar;
