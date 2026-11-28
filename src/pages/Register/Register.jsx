import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { CheckCircle2Icon, EyeIcon, EyeOffIcon, UserPlusIcon } from "lucide-react";
import logo from "../../assets/brand/logo-salvo.png";
import AuthLayout from "../../components/auth/AuthLayout";
import Button from "../../components/ui/Button";
import Checkbox from "../../components/ui/Checkbox";
import TextField from "../../components/ui/TextField";
import { useAuth } from "../../hooks/useAuth";
import { maskCpfCnpj, maskPhone } from "../../utils/masks";
import { isValidCpfCnpj, isValidEmail, isValidPhone } from "../../utils/validators";

function Register() {
  const { status, register } = useAuth();
  const navigate = useNavigate();

  const [nomeOficina, setNomeOficina] = useState("");
  const [nomeUsuario, setNomeUsuario] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [telefone, setTelefone] = useState("");
  const [cnpj, setCnpj] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [error, setError] = useState("");
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (status === "authenticated") {
    return <Navigate to="/" replace />;
  }

  const validate = () => {
    const found = {};
    if (!nomeOficina.trim()) found.nomeOficina = "Informe o nome da oficina.";
    if (!nomeUsuario.trim()) found.nomeUsuario = "Informe o seu nome.";
    if (!email.trim()) found.email = "Informe o e-mail.";
    else if (!isValidEmail(email)) found.email = "Informe um e-mail válido.";
    if (!password) found.password = "Informe a senha.";
    else if (password.length < 6) found.password = "A senha deve ter no mínimo 6 caracteres.";
    if (telefone.trim() && !isValidPhone(telefone)) found.telefone = "Informe um telefone com DDD.";
    if (cnpj.trim() && !isValidCpfCnpj(cnpj)) found.cnpj = "Informe um CPF/CNPJ válido.";
    if (!accepted) found.accepted = "Para criar a conta, aceite os Termos de Uso e a Política de Privacidade.";
    return found;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccessMessage("");

    const found = validate();
    setErrors(found);
    if (Object.keys(found).length) return;

    setSubmitting(true);
    const result = await register({
      nomeOficina: nomeOficina.trim(),
      nomeUsuario: nomeUsuario.trim(),
      email: email.trim(),
      password,
      telefone: telefone.trim() ? telefone.trim() : null,
      cnpj: cnpj.trim() ? cnpj.trim() : null,
    });
    setSubmitting(false);

    if (!result.ok) {
      setError(
        result.error?.message ||
          "Não foi possível concluir o cadastro. Verifique os dados e tente novamente.",
      );
      return;
    }

    if (result.autoLogin) {
      navigate("/", { replace: true });
    } else {
      setSuccessMessage(
        "Oficina cadastrada com sucesso! Verifique sua caixa de entrada para confirmar o e-mail antes de acessar.",
      );
    }
  };

  return (
    <AuthLayout
      headline="Comece a organizar sua oficina hoje."
      description="Crie a conta da oficina, cadastre a equipe e tenha OS, orçamentos, agenda, estoque e financeiro no mesmo lugar."
    >
      {({ openDoc }) => (
        <div className="w-full max-w-md">
          <div className="mb-6 inline-flex rounded-2xl bg-sidebar px-4 py-3 lg:hidden">
            <img src={logo} alt="Salvô — Gestão para oficina" className="h-12 w-auto" />
          </div>

          <h2 className="text-3xl font-black tracking-tight text-slate-900">Cadastre sua oficina</h2>
          <p className="mt-1 text-sm text-slate-600">
            Preencha os dados abaixo. Você será o administrador e poderá cadastrar a equipe depois.
          </p>

          {successMessage ? (
            <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-center">
              <CheckCircle2Icon className="mx-auto size-10 text-emerald-600" />
              <h3 className="mt-3 text-base font-bold text-emerald-950">
                Cadastro realizado!
              </h3>
              <p className="mt-2 text-sm text-emerald-800">{successMessage}</p>
              <Link
                to="/login"
                className="mt-6 inline-flex items-center justify-center rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700"
              >
                Ir para o login
              </Link>
            </div>
          ) : (
            <form noValidate onSubmit={handleSubmit} className="mt-6 space-y-4">
              <TextField
                label="Nome da Oficina"
                type="text"
                placeholder="Ex.: Auto Mecânica Silva"
                value={nomeOficina}
                onChange={(event) => setNomeOficina(event.target.value)}
                error={errors.nomeOficina}
                required
              />

              <TextField
                label="Seu Nome Completo"
                type="text"
                autoComplete="name"
                placeholder="Ex.: Carlos Silva"
                value={nomeUsuario}
                onChange={(event) => setNomeUsuario(event.target.value)}
                error={errors.nomeUsuario}
                required
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <TextField
                  label="Telefone / WhatsApp"
                  type="tel"
                  placeholder="(11) 99999-9999"
                  value={telefone}
                  onChange={(event) => setTelefone(maskPhone(event.target.value))}
                  error={errors.telefone}
                />
                <TextField
                  label="CNPJ (opcional)"
                  type="text"
                  placeholder="00.000.000/0001-00"
                  value={cnpj}
                  onChange={(event) => setCnpj(maskCpfCnpj(event.target.value))}
                  error={errors.cnpj}
                />
              </div>

              <TextField
                label="E-mail de acesso"
                type="email"
                autoComplete="username"
                placeholder="voce@suaoficina.com"
                value={email}
                onChange={(event) => setEmail(event.target.value.trim())}
                error={errors.email}
                required
              />

              <TextField
                label="Senha de acesso"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="Mínimo de 6 caracteres"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                error={errors.password}
                required
                trailing={
                  <button
                    type="button"
                    onClick={() => setShowPassword((value) => !value)}
                    aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                    className="pointer-events-auto text-slate-500 hover:text-slate-700"
                  >
                    {showPassword ? (
                      <EyeOffIcon className="size-4" />
                    ) : (
                      <EyeIcon className="size-4" />
                    )}
                  </button>
                }
              />

              <div>
                <Checkbox
                  checked={accepted}
                  onChange={(event) => {
                    setAccepted(event.target.checked);
                    setErrors((current) => ({ ...current, accepted: undefined }));
                  }}
                  aria-invalid={errors.accepted ? true : undefined}
                  aria-describedby={errors.accepted ? "aceite-erro" : undefined}
                  className="text-sm"
                >
                  Li e aceito os{" "}
                  <button
                    type="button"
                    onClick={() => openDoc("termos", { onAccept: () => setAccepted(true) })}
                    className="rounded font-semibold text-blue-700 underline underline-offset-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  >
                    Termos de Uso
                  </button>{" "}
                  e a{" "}
                  <button
                    type="button"
                    onClick={() => openDoc("privacidade", { onAccept: () => setAccepted(true) })}
                    className="rounded font-semibold text-blue-700 underline underline-offset-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  >
                    Política de Privacidade
                  </button>
                  .
                </Checkbox>
                {errors.accepted && (
                  <p id="aceite-erro" role="alert" className="mt-1 text-xs font-medium text-red-600">
                    {errors.accepted}
                  </p>
                )}
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700"
                >
                  {error}
                </p>
              )}

              <Button
                type="submit"
                icon={UserPlusIcon}
                fullWidth
                disabled={submitting}
              >
                {submitting ? "Cadastrando oficina..." : "Cadastrar oficina"}
              </Button>
            </form>
          )}

          <p className="mt-8 border-t border-slate-200 pt-6 text-center text-sm text-slate-700">
            Já tem uma oficina cadastrada?{" "}
            <Link to="/login" className="font-bold text-blue-700 underline-offset-4 hover:underline">
              Fazer login
            </Link>
          </p>
        </div>
      )}
    </AuthLayout>
  );
}

export default Register;
