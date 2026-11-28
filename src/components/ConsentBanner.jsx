import { useEffect, useId, useRef, useState } from "react";
import { ShieldCheckIcon } from "lucide-react";
import Button from "./ui/Button";
import LegalModal from "./legal/LegalModal";
import { CONSENT_EVENT, getConsent, saveConsent } from "../utils/consent";

const linkButton =
  "rounded font-semibold text-blue-700 underline underline-offset-2 hover:text-blue-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500";

/**
 * Faixa de privacidade e cookies (LGPD), exibida na primeira visita em qualquer
 * tela (login, cadastro ou sistema) até a pessoa fazer uma escolha.
 * Não é um pop-up: não prende o foco e não bloqueia o uso da tela.
 */
function ConsentBanner() {
  const titleId = useId();
  const [consent, setConsent] = useState(getConsent);
  const [doc, setDoc] = useState(null);
  const bannerRef = useRef(null);

  useEffect(() => {
    const sync = () => setConsent(getConsent());
    window.addEventListener(CONSENT_EVENT, sync);
    return () => window.removeEventListener(CONSENT_EVENT, sync);
  }, []);

  // Reserva espaço no fim da página para a faixa não cobrir botões e rodapés.
  useEffect(() => {
    const banner = bannerRef.current;
    if (!banner) return undefined;
    const reserve = () => {
      document.body.style.paddingBottom = `${banner.offsetHeight}px`;
    };
    reserve();
    const observer = new ResizeObserver(reserve);
    observer.observe(banner);
    return () => {
      observer.disconnect();
      document.body.style.paddingBottom = "";
    };
  }, [consent]);

  if (consent && !doc) return null;

  return (
    <>
      {!consent && (
        <section
          ref={bannerRef}
          aria-labelledby={titleId}
          className="consent-banner fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white px-4 py-4 shadow-[0_-8px_24px_rgba(15,23,42,0.12)] sm:px-6"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex gap-3">
              <ShieldCheckIcon className="mt-0.5 size-6 shrink-0 text-blue-700" aria-hidden="true" />
              <div className="space-y-1 text-sm leading-relaxed text-slate-700">
                <h2 id={titleId} className="font-bold text-slate-900">
                  Privacidade e cookies
                </h2>
                <p>
                  O Salvô não usa cookies de publicidade nem de rastreamento. No seu navegador guardamos o essencial para o
                  sistema funcionar (sua sessão de acesso) e, se você permitir, suas preferências: tamanho do texto,
                  contraste e avisos já lidos. Os dados pessoais são tratados conforme a LGPD (Lei nº 13.709/2018).
                </p>
                <p>
                  Saiba mais na{" "}
                  <button type="button" onClick={() => setDoc("privacidade")} className={linkButton}>
                    Política de Privacidade
                  </button>{" "}
                  e nos{" "}
                  <button type="button" onClick={() => setDoc("termos")} className={linkButton}>
                    Termos de Uso
                  </button>
                  .
                </p>
              </div>
            </div>
            <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end lg:shrink-0">
              <Button variant="soft" size="lg" onClick={() => saveConsent("essenciais")} className="w-full sm:w-auto">
                Só o essencial
              </Button>
              <Button size="lg" onClick={() => saveConsent("todos")} className="w-full sm:w-auto">
                Aceitar e continuar
              </Button>
            </div>
          </div>
        </section>
      )}
      {doc && <LegalModal doc={doc} onClose={() => setDoc(null)} />}
    </>
  );
}

export default ConsentBanner;
