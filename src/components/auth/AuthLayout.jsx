import { useState } from "react";
import {
  AccessibilityIcon,
  CalendarClockIcon,
  ClipboardListIcon,
  FileTextIcon,
  LifeBuoyIcon,
  MessageCircleIcon,
  MonitorSmartphoneIcon,
  ShieldCheckIcon,
  UsersIcon,
} from "lucide-react";
import logo from "../../assets/brand/logo-salvo.png";
import { SUPPORT, supportWhatsappLink } from "../../config/support";
import AccessibilityBar from "../AccessibilityBar";
import LegalModal from "../legal/LegalModal";

/** O que o Salvô realmente entrega hoje (sem promessas que o sistema não tem). */
const FEATURES = [
  {
    icon: MessageCircleIcon,
    color: "bg-emerald-500/15 text-emerald-300 ring-emerald-400/30",
    title: "Orçamentos pelo WhatsApp",
    text: "Envie a proposta com o PDF e transforme em OS assim que o cliente aprovar.",
  },
  {
    icon: ClipboardListIcon,
    color: "bg-blue-500/15 text-blue-300 ring-blue-400/30",
    title: "Pátio, vistoria e estoque integrados",
    text: "Quadro das OS por etapa, mapa de avarias na entrada e alerta de peças em falta.",
  },
  {
    icon: CalendarClockIcon,
    color: "bg-violet-500/15 text-violet-300 ring-violet-400/30",
    title: "Agenda, financeiro e avisos",
    text: "Horários por mecânico e box, contas a receber e a pagar e alerta de orçamento vencendo.",
  },
];

const HIGHLIGHTS = [
  { icon: UsersIcon, text: "Acesso do dono e da equipe" },
  { icon: MonitorSmartphoneIcon, text: "Computador e celular" },
  { icon: ShieldCheckIcon, text: "Dados tratados conforme a LGPD" },
];

const footerLink =
  "inline-flex items-center gap-1.5 rounded text-slate-300 underline-offset-4 hover:text-white hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400";

/**
 * Estrutura das telas de Login e Cadastro: painel da marca à esquerda, área do
 * formulário à direita (com acessibilidade e suporte no topo) e rodapé com
 * Acessibilidade, Termos de Uso e Política de Privacidade.
 */
function AuthLayout({ headline, description, children }) {
  const [legal, setLegal] = useState(null);
  const openDoc = (doc, options = {}) => setLegal({ doc, ...options });

  return (
    <div className="flex min-h-screen flex-col bg-page">
      <a
        href="#conteudo-acesso"
        className="sr-only z-50 rounded-lg bg-blue-700 px-4 py-2 text-sm font-bold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Ir para o formulário
      </a>

      <div className="grid flex-1 lg:grid-cols-2">
        <aside
          aria-label="Sobre o Salvô"
          className="auth-brand relative hidden flex-col gap-10 overflow-hidden bg-gradient-to-br from-[#1b3a6b] via-sidebar to-[#0f1a2b] px-10 py-10 text-white lg:flex xl:px-14"
        >
          <div aria-hidden="true" className="absolute -right-32 -top-32 size-96 rounded-full bg-blue-500/25 blur-3xl" />
          <div aria-hidden="true" className="absolute -bottom-32 -left-24 size-80 rounded-full bg-emerald-500/10 blur-3xl" />

          <img src={logo} alt="Salvô — Gestão para oficina" className="relative h-20 w-auto self-start rounded-xl" />

          <div className="relative my-auto max-w-xl space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl font-black leading-tight tracking-tight xl:text-5xl">{headline}</h1>
              <p className="text-base leading-relaxed text-slate-200">{description}</p>
            </div>

            <ul className="space-y-3">
              {FEATURES.map(({ icon: Icon, color, title, text }) => (
                <li key={title} className="flex gap-4 rounded-xl border border-white/10 bg-white/5 p-4">
                  <span className={`grid size-10 shrink-0 place-items-center rounded-lg ring-1 ${color}`}>
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-white">{title}</span>
                    <span className="block text-sm text-slate-300">{text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <ul className="relative flex flex-wrap gap-x-6 gap-y-2 border-t border-white/10 pt-6 text-xs text-slate-300">
            {HIGHLIGHTS.map(({ icon: Icon, text }) => (
              <li key={text} className="inline-flex items-center gap-1.5">
                <Icon className="size-4 text-emerald-300" aria-hidden="true" />
                {text}
              </li>
            ))}
          </ul>
        </aside>

        <main className="flex flex-col px-5 py-6 sm:px-10">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
            <AccessibilityBar />
            <a
              href={supportWhatsappLink("Olá! Preciso de ajuda para acessar o Salvô.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded text-xs font-semibold text-slate-700 hover:text-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <LifeBuoyIcon className="size-4" aria-hidden="true" />
              Precisa de ajuda?
              <span className="sr-only">(abre o WhatsApp do suporte em nova aba)</span>
            </a>
          </div>

          <div id="conteudo-acesso" tabIndex={-1} className="flex flex-1 items-center justify-center py-8 focus:outline-none">
            {children({ openDoc })}
          </div>
        </main>
      </div>

      <footer className="auth-footer bg-[#0f1a2b] px-5 py-5 text-xs text-slate-300 sm:px-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <nav aria-label="Informações legais e acessibilidade">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              <li>
                <button type="button" onClick={() => openDoc("acessibilidade")} className={footerLink}>
                  <AccessibilityIcon className="size-4" aria-hidden="true" />
                  Acessibilidade
                </button>
              </li>
              <li>
                <button type="button" onClick={() => openDoc("termos")} className={footerLink}>
                  <FileTextIcon className="size-4" aria-hidden="true" />
                  Termos de Uso
                </button>
              </li>
              <li>
                <button type="button" onClick={() => openDoc("privacidade")} className={footerLink}>
                  <ShieldCheckIcon className="size-4" aria-hidden="true" />
                  Privacidade e LGPD
                </button>
              </li>
              <li>
                <a href={`mailto:${SUPPORT.email}`} className={footerLink}>
                  <LifeBuoyIcon className="size-4" aria-hidden="true" />
                  Suporte
                </a>
              </li>
            </ul>
          </nav>
          <p className="text-slate-400">© {new Date().getFullYear()} Salvô · Gestão automotiva para oficinas mecânicas</p>
        </div>
      </footer>

      {legal && <LegalModal doc={legal.doc} onAccept={legal.onAccept} onClose={() => setLegal(null)} />}
    </div>
  );
}

export default AuthLayout;
