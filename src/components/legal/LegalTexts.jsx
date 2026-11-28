import { SUPPORT } from "../../config/support";

/**
 * Textos legais: Termos de Uso, Política de Privacidade (LGPD) e Declaração de
 * Acessibilidade. Linguagem simples: o público é o dono da oficina e o mecânico.
 */

function Section({ title, children }) {
  return (
    <section className="space-y-2">
      <h3 className="text-sm font-bold text-slate-900">{title}</h3>
      <div className="space-y-2 text-sm leading-relaxed text-slate-700">{children}</div>
    </section>
  );
}

function Contact() {
  return (
    <p>
      E-mail: <a className="font-semibold text-blue-700 underline" href={`mailto:${SUPPORT.email}`}>{SUPPORT.email}</a> · WhatsApp:{" "}
      <a className="font-semibold text-blue-700 underline" href={`https://wa.me/${SUPPORT.whatsapp}`} target="_blank" rel="noopener noreferrer">
        {SUPPORT.whatsappLabel}
      </a>{" "}
      ({SUPPORT.hours.toLowerCase()}).
    </p>
  );
}

const list = "list-disc space-y-1 pl-5";

export function Termos() {
  return (
    <>
      <Section title="1. O que é o Salvô">
        <p>
          O Salvô é um sistema on-line de gestão para oficinas mecânicas. Ele organiza clientes, veículos, ordens de
          serviço, vistorias, orçamentos, agenda, estoque, equipe e financeiro da oficina. Ao criar uma conta ou entrar no
          sistema, você concorda com estes termos.
        </p>
      </Section>
      <Section title="2. Contas e acessos">
        <ul className={list}>
          <li>A conta da oficina é criada pelo dono (administrador), que responde pelos dados informados no cadastro.</li>
          <li>O administrador cadastra os funcionários e define o que cada um pode acessar. Cada pessoa deve usar o próprio login.</li>
          <li>Guarde sua senha com cuidado e não a compartilhe. Se suspeitar de uso indevido, troque a senha e avise o suporte.</li>
          <li>O administrador pode desativar o acesso de um funcionário a qualquer momento; o histórico de trabalho é mantido.</li>
        </ul>
      </Section>
      <Section title="3. Uso adequado">
        <ul className={list}>
          <li>Use o sistema apenas para as atividades da oficina e com dados verdadeiros.</li>
          <li>Só cadastre dados de clientes que tenham procurado a oficina, e use esses dados apenas para o atendimento.</li>
          <li>Não tente acessar dados de outras oficinas, burlar permissões ou sobrecarregar o sistema.</li>
        </ul>
      </Section>
      <Section title="4. Documentos gerados">
        <p>
          Ordens de serviço, comprovantes de entrada, orçamentos e pedidos de compra são gerados com as informações
          preenchidas pela oficina. A oficina é responsável por conferir valores, prazos e garantias antes de entregar
          qualquer documento ao cliente.
        </p>
      </Section>
      <Section title="5. Modo demonstração">
        <p>
          O modo demonstração usa dados de exemplo para quem quer conhecer o sistema. Nada do que é feito nele é gravado: ao
          recarregar a página, os dados voltam ao exemplo inicial.
        </p>
      </Section>
      <Section title="6. Disponibilidade e mudanças">
        <p>
          Trabalhamos para manter o sistema disponível, mas podem ocorrer pausas para manutenção ou falhas de conexão.
          Novas funções podem ser incluídas e estes termos podem ser atualizados; a data da última versão fica no fim deste
          documento.
        </p>
      </Section>
      <Section title="7. Privacidade">
        <p>O tratamento de dados pessoais segue a Política de Privacidade do Salvô e a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).</p>
      </Section>
      <Section title="8. Contato">
        <Contact />
      </Section>
    </>
  );
}

export function Privacidade() {
  return (
    <>
      <Section title="1. Quais dados usamos">
        <ul className={list}>
          <li><strong>Da sua conta:</strong> nome, e-mail, telefone, cargo e perfil de acesso.</li>
          <li><strong>Da oficina:</strong> nome, CNPJ (opcional), endereço e contatos usados nos documentos.</li>
          <li>
            <strong>Dos clientes da oficina:</strong> nome, CPF ou CNPJ, telefone, e-mail, veículos, histórico de serviços,
            vistorias e orçamentos cadastrados pela própria oficina.
          </li>
          <li><strong>De uso:</strong> registro de ações importantes (quem criou, alterou ou cancelou um registro e quando).</li>
        </ul>
      </Section>
      <Section title="2. Para que usamos">
        <ul className={list}>
          <li>Permitir o acesso ao sistema com segurança e respeitar as permissões de cada pessoa.</li>
          <li>Registrar e acompanhar o atendimento dos veículos, do orçamento à entrega.</li>
          <li>Gerar documentos, avisos (como orçamentos perto de vencer) e relatórios da própria oficina.</li>
        </ul>
        <p>Não vendemos dados e não usamos os dados dos clientes da oficina para publicidade.</p>
      </Section>
      <Section title="3. Papéis de cada um (LGPD)">
        <p>
          A oficina decide quais dados dos seus clientes cadastrar e para quê (é a <em>controladora</em>). O Salvô guarda e
          processa esses dados em nome da oficina, apenas para prestar o serviço (é o <em>operador</em>).
        </p>
      </Section>
      <Section title="4. Onde os dados ficam">
        <p>
          Os dados ficam em serviços de hospedagem e banco de dados contratados para manter o sistema no ar, com acesso
          protegido por login e senha e conexão criptografada (HTTPS). Cada oficina só enxerga os próprios dados.
        </p>
        <p>
          No seu navegador ficam apenas a sessão de acesso e preferências (como tamanho do texto, contraste e avisos já
          lidos). Não usamos cookies de publicidade.
        </p>
      </Section>
      <Section title="5. Por quanto tempo">
        <p>
          Os dados ficam guardados enquanto a conta da oficina estiver ativa. Cadastros inativados continuam no histórico
          para que ordens de serviço e orçamentos antigos não percam informações. Ao encerrar a conta, a oficina pode pedir a
          exclusão dos dados, respeitando o que a lei obriga a manter.
        </p>
      </Section>
      <Section title="6. Seus direitos">
        <p>
          Pela LGPD (art. 18), você pode pedir para confirmar, acessar, corrigir, levar para outro serviço ou excluir seus
          dados, e saber com quem eles são compartilhados. Clientes de uma oficina devem fazer o pedido primeiro à própria
          oficina; nós ajudamos a oficina a atender.
        </p>
      </Section>
      <Section title="7. Contato sobre privacidade">
        <Contact />
      </Section>
    </>
  );
}

export function Acessibilidade() {
  return (
    <>
      <Section title="Nosso compromisso">
        <p>
          O Salvô foi construído para ser usado por qualquer pessoa da oficina, inclusive por quem usa teclado em vez de
          mouse, leitor de tela, lupa ou precisa de mais contraste. Seguimos como referência as diretrizes WCAG 2.1 (nível
          AA) e a norma ABNT NBR 17225.
        </p>
      </Section>
      <Section title="O que você encontra no sistema">
        <ul className={list}>
          <li>Botões <strong>A−</strong> e <strong>A+</strong> para diminuir ou aumentar o texto, e o modo <strong>Contraste</strong>. A escolha vale para o sistema todo e fica salva neste navegador.</li>
          <li>Uso completo pelo teclado, com o foco sempre visível (contorno azul) no item selecionado.</li>
          <li>Janelas (pop-ups) que mantêm o foco dentro delas, fecham com a tecla Esc e devolvem o foco ao botão que as abriu.</li>
          <li>Todos os campos com rótulo; erros de preenchimento aparecem por escrito, ao lado do campo, e são lidos pelo leitor de tela.</li>
          <li>Situações (pago, vencido, confirmado...) mostradas com texto, não só com cor.</li>
          <li>Botões de ícone com nome descritivo para o leitor de tela (ex.: “Editar cliente”).</li>
          <li>Telas que se ajustam ao celular e ao zoom do navegador sem esconder informações.</li>
          <li>Idioma da página definido como português do Brasil, para a pronúncia correta do leitor de tela.</li>
        </ul>
      </Section>
      <Section title="Limitações conhecidas">
        <ul className={list}>
          <li>Ainda não há tradução para Libras dentro do sistema.</li>
          <li>Os documentos impressos (OS, comprovante e orçamento) seguem o layout em papel e podem ser menos práticos para leitores de tela do que as telas do sistema.</li>
        </ul>
      </Section>
      <Section title="Encontrou alguma barreira?">
        <p>Conte para a gente o que aconteceu e em qual tela. Respondemos e corrigimos o quanto antes.</p>
        <Contact />
      </Section>
    </>
  );
}
