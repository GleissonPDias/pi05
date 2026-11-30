import { useId, useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import {
  ArrowRightIcon,
  EyeIcon,
  EyeOffIcon,
  KeyRoundIcon,
  LockIcon,
  MailIcon,
  MonitorPlayIcon,
  UserCogIcon,
  UsersIcon,
} from "lucide-react";
import AuthLayout from "../../components/auth/AuthLayout";
import Button from "../../components/ui/Button";
import Checkbox from "../../components/ui/Checkbox";
import Modal, { ModalBody, ModalFooter, ModalHeader } from "../../components/ui/Modal";
import TextField from "../../components/ui/TextField";
import { SUPPORT, supportWhatsappLink } from "../../config/support";
import { useAuth } from "../../hooks/useAuth";
import logo from "../../assets/brand/logo-salvo.png";

const REMEMBER_KEY = "salvo.login.email.v1";

function readRememberedEmail() {
  try {
    return localStorage.getItem(REMEMBER_KEY) ?? "";
  } catch {
    return "";
  }
}

function rememberEmail(email) {
  try {
    if (email) localStorage.setItem(REMEMBER_KEY, email);
    else localStorage.removeItem(REMEMBER_KEY);
  } catch {
    // Sem armazenamento: apenas não lembra o e-mail.
  }
}

/** Orientação de troca de senha (a senha é redefinida pelo administrador ou pelo suporte). */
function ForgotPasswordModal({ onClose }) {
  const titleId = useId();
  return (
    <Modal onClose={onClose} labelledBy={titleId} size="md">
      <ModalHeader
        icon={KeyRoundIcon}
        titleId={titleId}
        title="Esqueceu a senha?"
        subtitle="Veja quem pode liberar uma nova senha para você."
        onClose={onClose}
      />
      <ModalBody className="space-y-3">
        <div className="flex gap-3 rounded-xl border border-slate-200 p-4">
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-blue-100 text-blue-700">
            <UsersIcon className="size-4" aria-hidden="true" />
          </span>
          <div className="text-sm text-slate-700">
            <p className="font-bold text-slate-900">Sou funcionário da oficina</p>
            <p>
              Peça ao administrador para gerar uma senha temporária em <strong>Equipe → Redefinir senha</strong>. No
              primeiro acesso, o sistema pede para você criar uma senha nova.
            </p>
          </div>
        </div>
        <div className="flex gap-3 rounded-xl border border-slate-200 p-4">
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-emerald-100 text-emerald-700">
            <UserCogIcon className="size-4" aria-hidden="true" />
          </span>
          <div className="text-sm text-slate-700">
            <p className="font-bold text-slate-900">Sou o dono / administrador</p>
            <p>
              Fale com o suporte pelo WhatsApp {SUPPORT.whatsappLabel} ou pelo e-mail {SUPPORT.email}, informando o e-mail
              da conta e o nome da oficina.
            </p>
          </div>
        </div>
      </ModalBody>
      <ModalFooter>
        <Button variant="soft" size="lg" onClick={onClose} className="w-full sm:w-auto">
          Fechar
        </Button>
        <a
          href={supportWhatsappLink("Olá! Esqueci a senha da minha conta no Salvô.")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-800 px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-1 sm:w-auto"
        >
          Falar com o suporte
          <span className="sr-only">(abre o WhatsApp em nova aba)</span>
        </a>
      </ModalFooter>
    </Modal>
  );
}

/**
 * Tela de login.
 * - "Entrar" usa `POST /auth/login` + `GET /auth/me`.
 * - "Conhecer no modo demonstração" usa dados de exemplo, sem chamar a API.
 */
function Login() {
  const { status, login, loginDemo } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || "/";

  const [email, setEmail] = useState(readRememberedEmail);
  const [remember, setRemember] = useState(() => Boolean(readRememberedEmail()));
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [forgotOpen, setForgotOpen] = useState(false);

  if (status === "authenticated") {
    return <Navigate to={from} replace />;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    const found = {};
    if (!email.trim()) found.email = "Informe o e-mail.";
    if (!password) found.password = "Informe a senha.";
    setErrors(found);
    if (Object.keys(found).length) return;

    setSubmitting(true);
    const result = await login(email.trim(), password);
    setSubmitting(false);

    if (!result.ok) {
      const message = result.error?.message || "";
      if (message.toLowerCase().includes("credenciais inv")) {
        setError("Credenciais inválidas. Verifique o e-mail e a senha.");
      } else {
        setError(message || "Não foi possível entrar. Confira o e-mail e a senha e tente novamente.");
      }
      return;
    }
    rememberEmail(remember ? email.trim() : "");
    navigate(from, { replace: true });
  };

  const handleDemo = () => {
    loginDemo();
    navigate(from, { replace: true });
  };

  return (
    <AuthLayout
      headline="Toda a operação da sua oficina em um só lugar."
      description="Ordens de serviço, clientes, veículos, orçamentos, agenda, estoque e financeiro organizados num só sistema, do balcão ao pátio."
    >
      {() => (
        <div className="w-full max-w-md">
          <div className="mb-6 inline-flex rounded-2xl bg-sidebar px-4 py-3 lg:hidden">
            <img src={logo} alt="Salvô — Gestão para oficina" className="h-12 w-auto" />
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-800">
            <UsersIcon className="size-3.5" aria-hidden="true" />
            Acesso do dono e da equipe da oficina
          </span>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-900">Entrar na sua oficina</h2>
          <p className="mt-1 text-sm text-slate-600">Use o e-mail e a senha cadastrados para a sua conta.</p>

          <form noValidate onSubmit={handleSubmit} className="mt-6 space-y-4">
            <TextField
              label="E-mail"
              type="email"
              autoComplete="username"
              inputMode="email"
              placeholder="voce@suaoficina.com"
              leading={MailIcon}
              value={email}
              error={errors.email}
              onChange={(event) => {
                setEmail(event.target.value);
                setErrors((current) => ({ ...current, email: undefined }));
              }}
              required
            />

            <TextField
              label="Senha"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Sua senha"
              leading={LockIcon}
              value={password}
              error={errors.password}
              onChange={(event) => {
                setPassword(event.target.value);
                setErrors((current) => ({ ...current, password: undefined }));
              }}
              required
              labelAddon={
                <button
                  type="button"
                  onClick={() => setForgotOpen(true)}
                  className="shrink-0 rounded text-xs font-semibold text-blue-700 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  Esqueceu a senha?
                </button>
              }
              trailing={
                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                  aria-pressed={showPassword}
                  className="pointer-events-auto rounded text-slate-500 hover:text-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  {showPassword ? <EyeOffIcon className="size-4" /> : <EyeIcon className="size-4" />}
                </button>
              }
            />

            <Checkbox checked={remember} onChange={(event) => setRemember(event.target.checked)} className="text-sm">
              Lembrar meu e-mail neste computador
            </Checkbox>

            {error && (
              <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-700">
                {error}
              </p>
            )}

            <Button type="submit" size="lg" fullWidth disabled={submitting} className="shadow-sm">
              {submitting ? "Entrando..." : "Entrar na oficina"}
              {!submitting && <ArrowRightIcon className="size-4" aria-hidden="true" />}
            </Button>
          </form>

          <div className="my-6 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
            <span className="h-px flex-1 bg-slate-200" />
            ou conheça sem compromisso
            <span className="h-px flex-1 bg-slate-200" />
          </div>

          <Button type="button" variant="outline" size="lg" icon={MonitorPlayIcon} fullWidth onClick={handleDemo}>
            Entrar no modo demonstração
          </Button>
          <p className="mt-2 text-center text-xs text-slate-600">
            Dados de exemplo de clientes, OS, orçamentos e estoque. Nada é gravado.
          </p>

          <p className="mt-8 border-t border-slate-200 pt-6 text-center text-sm text-slate-700">
            Sua oficina ainda não usa o Salvô?{" "}
            <Link to="/cadastro" className="font-bold text-blue-700 underline-offset-4 hover:underline">
              Cadastre sua oficina
            </Link>
          </p>
          {forgotOpen && <ForgotPasswordModal onClose={() => setForgotOpen(false)} />}
        </div>
      )}
    </AuthLayout>
  );
}

export default Login;
