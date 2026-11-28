import { SUPPORT } from "../../config/support";
import { resetConsent } from "../../utils/consent";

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
          O Salvô é um sistema on-line de gestão para oficinas mecânicas. Reúne em um só lugar clientes, veículos, ordens
          de serviço (com vistoria, diagnóstico e entrega), catálogo de serviços, orçamentos, agenda, estoque, fornecedores,
          financeiro, equipe e configurações da oficina. Funciona no computador, no tablet e no celular.
        </p>
        <p>
          O Salvô não é um emissor fiscal: não emite nota fiscal nem substitui o sistema contábil da oficina.
        </p>
      </Section>

      <Section title="2. Aceite">
        <ul className={list}>
          <li>
            Ao cadastrar a oficina, o responsável declara que pode representá-la e aceita estes Termos e a Política de
            Privacidade. Sem esse aceite, a conta não é criada.
          </li>
          <li>Quem entra com um acesso criado pela oficina também passa a seguir estes Termos.</li>
        </ul>
      </Section>

      <Section title="3. Perfis e permissões">
        <ul className={list}>
          <li>
            <strong>Administrador:</strong> quem cadastra a oficina. Tem acesso a tudo, cadastra a equipe e responde pelo
            uso que os usuários da oficina fazem do sistema.
          </li>
          <li>
            <strong>Funcionário e Vendedor:</strong> acessam só os módulos que o administrador marcar (Clientes, Veículos,
            OS, Orçamentos, Estoque, Agenda e Financeiro). Equipe e Configurações são exclusivos do administrador.
          </li>
          <li>
            O administrador pode mudar as permissões, redefinir a senha ou desativar um acesso a qualquer momento. Quem é
            desativado deixa de entrar, mas o que essa pessoa registrou continua no histórico.
          </li>
        </ul>
      </Section>

      <Section title="4. Senha e uso da conta">
        <ul className={list}>
          <li>Cada pessoa usa o próprio login. A senha é pessoal e não deve ser compartilhada.</li>
          <li>
            A senha temporária criada pelo administrador aparece uma única vez e precisa ser trocada no primeiro acesso.
            Use pelo menos 8 caracteres.
          </li>
          <li>
            Para entrar na conta de um funcionário (opção “Entrar como”), o administrador precisa digitar a senha desse
            funcionário. Para voltar à conta de administrador, precisa digitar a própria senha.
          </li>
          <li>
            Em computador de uso comum, saia da conta ao terminar e não marque “Lembrar meu e-mail neste computador”.
          </li>
          <li>Se suspeitar que alguém usou a sua senha, troque-a e avise o administrador ou o suporte.</li>
        </ul>
      </Section>

      <Section title="5. Dados dos clientes da oficina">
        <ul className={list}>
          <li>
            A oficina decide quais dados dos clientes cadastrar e para quê (é a <em>controladora</em>, pela LGPD). O Salvô
            guarda e processa esses dados apenas para prestar o serviço (é o <em>operador</em>).
          </li>
          <li>
            Cadastre só clientes que procuraram a oficina e use os dados deles apenas para o atendimento, para a garantia
            e para lembrar revisões.
          </li>
          <li>
            Orçamentos, avisos de OS e pedidos de compra enviados pelo WhatsApp abrem no aplicativo de quem está usando o
            sistema. A mensagem sai do WhatsApp da pessoa ou da oficina, não do Salvô. Respeite o cliente que pedir para não
            ser contatado.
          </li>
          <li>Mantenha sigilo sobre os dados de clientes que você vê no sistema.</li>
        </ul>
      </Section>

      <Section title="6. O que não é permitido">
        <ul className={list}>
          <li>Usar o sistema para fins ilegais ou fora das atividades da oficina.</li>
          <li>Cadastrar dados falsos, ou dados de pessoas sem relação com a oficina.</li>
          <li>Tentar acessar dados de outras oficinas, burlar permissões ou usar o login de outra pessoa sem autorização.</li>
          <li>Testar falhas de segurança sem autorização, copiar o sistema ou sobrecarregar os servidores.</li>
        </ul>
      </Section>

      <Section title="7. Registro de ações">
        <p>
          O sistema registra as ações importantes: quem criou, alterou, cancelou ou inativou um registro, em qual módulo e
          quando. O administrador consulta esse histórico em Equipe › Relatório de ações e pode exportá-lo. O registro serve
          para a segurança da oficina e para esclarecer dúvidas sobre o atendimento.
        </p>
      </Section>

      <Section title="8. Documentos e relatórios">
        <ul className={list}>
          <li>
            A OS, o comprovante de entrada do veículo, a proposta de orçamento, a ficha do veículo e o pedido de compra são
            montados com o que a oficina preencheu. As listas podem ser exportadas em planilha (CSV).
          </li>
          <li>
            Antes de entregar um documento ao cliente, a oficina deve conferir valores, descontos, prazos e garantia. A
            validade dos orçamentos e o desconto máximo são definidos pela própria oficina em Configurações.
          </li>
          <li>Ao exportar ou imprimir dados de clientes, a oficina passa a responder pela guarda dessas cópias.</li>
        </ul>
      </Section>

      <Section title="9. O que fica guardado no seu navegador">
        <p>
          Para funcionar, o Salvô guarda no navegador a sessão de acesso, as preferências de acessibilidade, o e-mail
          lembrado (se você marcar a opção), os avisos já lidos e alguns dados complementares ainda não enviados ao
          servidor, como rascunhos de cadastro. Por enquanto, a foto do veículo não é enviada ao servidor e vale só neste
          navegador. Limpar os dados do site apaga essas informações. As preferências só são guardadas se você permitir na
          faixa de privacidade (veja a Política de Privacidade).
        </p>
      </Section>

      <Section title="10. Serviços de terceiros">
        <p>
          O Salvô usa serviços de terceiros para funcionar: hospedagem, banco de dados e login; a consulta de endereço pelo
          CEP (ViaCEP); e o WhatsApp para abrir as mensagens. Esses serviços seguem as próprias regras de uso.
        </p>
      </Section>

      <Section title="11. Modo demonstração">
        <p>
          O modo demonstração usa dados de exemplo para quem quer conhecer o sistema. Nada do que é feito nele chega ao
          servidor, e algumas funções (como a equipe) são apenas simuladas. Não cadastre dados reais nesse modo.
        </p>
      </Section>

      <Section title="12. Plano, pagamento e cancelamento">
        <ul className={list}>
          <li>Depois do período de teste, o uso depende do pagamento do plano contratado.</li>
          <li>Se o pagamento atrasar, o acesso pode ser suspenso, com aviso no sistema pelo menos 10 dias antes.</li>
          <li>
            A oficina pode cancelar quando quiser. Até 30 dias depois do cancelamento, pode pedir uma cópia dos seus dados.
            Passado esse prazo, os dados são apagados, exceto o que a lei obriga a guardar.
          </li>
        </ul>
      </Section>

      <Section title="13. Disponibilidade e segurança da sessão">
        <p>
          Trabalhamos para manter o sistema no ar, mas podem acontecer pausas para manutenção ou falhas de internet e dos
          serviços de terceiros. Por segurança, a sessão expira depois de um tempo e é preciso entrar de novo. Por isso,
          salve o que estiver preenchendo antes de se afastar.
        </p>
      </Section>

      <Section title="14. Propriedade e responsabilidades">
        <ul className={list}>
          <li>O sistema, a marca e o visual do Salvô pertencem aos seus criadores. Os dados cadastrados pertencem à oficina.</li>
          <li>
            O Salvô não responde pelos preços cobrados, pelos serviços feitos nos veículos nem pelas decisões comerciais da
            oficina. Também não responde por perdas causadas por senha compartilhada ou mal guardada.
          </li>
        </ul>
      </Section>

      <Section title="15. Mudanças nestes Termos">
        <p>
          Quando estes Termos mudarem, a nova versão será avisada no sistema pelo menos 15 dias antes de valer. A data da
          versão atual fica no fim deste documento.
        </p>
      </Section>

      <Section title="16. Leis aplicáveis">
        <p>
          Valem as leis brasileiras, entre elas a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), o Marco Civil da
          Internet (Lei nº 12.965/2014) e, quando couber, o Código de Defesa do Consumidor. Eventuais disputas serão
          resolvidas no foro da comarca da oficina contratante.
        </p>
      </Section>

      <Section title="17. Contato">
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
          <li>
            <strong>Da sua conta:</strong> nome, e-mail, telefone, cargo, especialidades, perfil (administrador,
            funcionário ou vendedor) e módulos liberados. A senha fica com o serviço de login, nunca em texto puro.
          </li>
          <li><strong>Da oficina:</strong> nome, CNPJ (opcional), endereço e contatos usados nos documentos.</li>
          <li>
            <strong>Dos clientes da oficina:</strong> nome, CPF ou CNPJ, telefone (e se ele tem WhatsApp), e-mail,
            endereço, veículos (placa, chassi, quilometragem), histórico de serviços, vistorias, orçamentos e pagamentos
            cadastrados pela própria oficina.
          </li>
          <li>
            <strong>De uso:</strong> registro de ações importantes (quem criou, alterou, cancelou ou inativou um registro,
            em qual módulo e quando).
          </li>
        </ul>
      </Section>
      <Section title="2. Para que usamos">
        <ul className={list}>
          <li>Permitir o acesso ao sistema com segurança e respeitar as permissões de cada pessoa.</li>
          <li>Registrar e acompanhar o atendimento dos veículos, do orçamento à entrega e à garantia.</li>
          <li>Gerar documentos, avisos (como orçamentos perto de vencer e revisões previstas) e relatórios da própria oficina.</li>
          <li>Prestar suporte, cobrar o plano e cumprir obrigações legais.</li>
        </ul>
        <p>Não vendemos dados e não usamos os dados dos clientes da oficina para publicidade.</p>
        <p>
          As mensagens de WhatsApp são abertas no aplicativo de quem usa o sistema e enviadas pela oficina. Se um cliente
          pedir para não ser contatado, a oficina deve respeitar o pedido.
        </p>
      </Section>
      <Section title="3. Papéis de cada um (LGPD)">
        <p>
          A oficina decide quais dados dos seus clientes cadastrar e para quê (é a <em>controladora</em>). O Salvô guarda e
          processa esses dados em nome da oficina, apenas para prestar o serviço (é o <em>operador</em>).
        </p>
      </Section>
      <Section title="4. Onde os dados ficam">
        <p>
          Os dados ficam no Supabase (login e banco de dados), as telas são publicadas no Vercel e a API do sistema fica
          hospedada no Render. O acesso é
          protegido por login, senha e permissões, com conexão criptografada (HTTPS). Cada oficina só enxerga os próprios
          dados.
        </p>
        <p>
          A consulta de endereço pelo CEP vai ao ViaCEP, e a fonte das telas é carregada do Google Fonts. Esses serviços
          recebem só o CEP e o endereço de rede do navegador.
        </p>
        <p>
          No seu navegador ficam a sessão de acesso, as preferências de acessibilidade, o e-mail lembrado (se você marcar a
          opção), os avisos já lidos e dados complementares ainda não enviados ao servidor, como rascunhos de cadastro e a
          foto do veículo. Em computador compartilhado, saia da conta e limpe os dados do site.
        </p>
      </Section>
      <Section title="4.1. Cookies e suas preferências">
        <p>
          O Salvô não usa cookies de publicidade nem de rastreamento. Na primeira visita, uma faixa pergunta o que pode ser
          guardado no navegador:
        </p>
        <ul className={list}>
          <li>
            <strong>Só o essencial:</strong> apenas a sessão de acesso e os dados ainda não enviados ao servidor. Tamanho do
            texto, contraste e avisos lidos valem só até recarregar a página.
          </li>
          <li>
            <strong>Aceitar e continuar:</strong> também guarda essas preferências, para você não precisar escolher de novo.
          </li>
        </ul>
        <p>
          A escolha fica registrada com a data e pode ser mudada quando quiser.{" "}
          <button
            type="button"
            onClick={resetConsent}
            className="font-semibold text-blue-700 underline underline-offset-2 hover:text-blue-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            Rever minha escolha
          </button>
        </p>
      </Section>
      <Section title="5. Por quanto tempo">
        <p>
          Os dados ficam guardados enquanto a conta da oficina estiver ativa. Cadastros inativados continuam no histórico
          para que ordens de serviço, orçamentos, garantias e registros fiscais não percam informações. Depois do
          cancelamento, a oficina tem 30 dias para pedir uma cópia dos dados; passado esse prazo, eles são apagados,
          exceto o que a lei obriga a manter.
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
          O Salvô foi feito para ser usado por qualquer pessoa da oficina: no balcão ou no pátio, com pressa, com luz forte
          ou com as mãos ocupadas, e também por quem usa só o teclado, leitor de tela ou lupa, ou precisa de letras maiores
          e mais contraste.
        </p>
        <p>
          A referência é a norma ABNT NBR 17225:2025, com os critérios das diretrizes WCAG 2.2 (nível AA), como pede a Lei
          Brasileira de Inclusão (Lei nº 13.146/2015, art. 63). Em outubro de 2026, a equipe avaliou 28 itens da norma no
          computador e no celular: navegação só pelo teclado, leitor de tela, títulos, rótulos, mensagens de erro, cores e
          contraste. O sistema atende a norma em parte: as limitações conhecidas estão listadas abaixo.
        </p>
      </Section>

      <Section title="Ajustes que você mesmo faz">
        <ul className={list}>
          <li>
            <strong>A−</strong> e <strong>A+</strong> mudam o tamanho do texto (de 87,5% a 137,5%), o botão{" "}
            <strong>Contraste</strong> liga o alto contraste e o botão de restaurar volta ao padrão. Os controles estão no
            login, no cadastro, na Central de Ajuda e nesta janela. A escolha vale para o sistema todo e fica salva neste
            navegador.
          </li>
          <li>
            O zoom do navegador nunca é bloqueado (Ctrl + e Ctrl − no computador, dois dedos no celular). Com até 200% de
            zoom, as telas se reorganizam sem cortar texto nem esconder funções.
          </li>
          <li>As telas funcionam com o celular ou o tablet em pé ou deitado.</li>
        </ul>
      </Section>

      <Section title="Uso pelo teclado">
        <ul className={list}>
          <li>Todas as funções podem ser feitas só com o teclado, e o item selecionado sempre ganha um contorno azul.</li>
          <li>A tecla Tab segue a ordem de leitura da tela: menu, cabeçalho com a busca, e depois o conteúdo.</li>
          <li>
            As janelas (pop-ups) levam o cursor para o primeiro campo, mantêm o Tab dentro delas, fecham com a tecla Esc e,
            ao fechar, devolvem o foco ao botão que as abriu.
          </li>
          <li>
            No quadro de OS, quem não pode arrastar um card usa o botão “Mover para outra etapa”, que funciona com clique,
            toque ou teclado. As fotos também podem ser escolhidas por botão, sem precisar arrastar.
          </li>
          <li>
            Atalhos na tela de OS: <strong>N</strong> abre uma nova OS e <strong>F</strong> vai para a busca. Os atalhos
            não funcionam enquanto você digita em um campo ou com uma janela aberta.
          </li>
          <li>No login e no cadastro, o link “Ir para o formulário” leva direto aos campos.</li>
        </ul>
      </Section>

      <Section title="Leitor de tela">
        <ul className={list}>
          <li>
            A página está marcada como português do Brasil, para o leitor de tela pronunciar certo. Cada tela tem um único
            título principal e áreas identificadas (menu, cabeçalho e conteúdo), para pular direto para cada uma.
          </li>
          <li>
            Os botões só com ícone têm nome falado, com o item a que se referem (ex.: “Abrir OS #1042”). Os ícones
            decorativos são ignorados pelo leitor de tela.
          </li>
          <li>As listas são tabelas com cabeçalho de coluna, e a paginação diz em que página você está.</li>
          <li>
            Os gráficos do Dashboard têm descrição falada, e os mesmos números aparecem em texto ao lado (legenda, receita,
            despesas e saldo).
          </li>
          <li>Avisos de confirmação e mensagens de erro são lidos automaticamente, sem você precisar procurá-los.</li>
        </ul>
      </Section>

      <Section title="Formulários sem complicação">
        <ul className={list}>
          <li>Todo campo tem um rótulo visível. A busca e os filtros, que não têm rótulo na tela, têm nome falado pelo leitor de tela.</li>
          <li>
            Os erros aparecem por escrito logo abaixo do campo e dizem como corrigir (ex.: “Placa inválida. Ex.: ABC-1D23
            ou ABC-1234.”).
          </li>
          <li>Placa, CPF/CNPJ, telefone, CEP e quilometragem são formatados enquanto você digita, e o CEP preenche o endereço.</li>
          <li>
            O sistema evita que você digite de novo o que já sabe: o orçamento aprovado vira OS com cliente, veículo,
            serviços e peças, e as peças sugeridas entram junto com o serviço.
          </li>
          <li>
            Antes de inativar, excluir, cancelar ou entregar, o sistema pede confirmação. Cancelar uma OS ou recusar um
            orçamento exige motivo.
          </li>
        </ul>
      </Section>

      <Section title="Cores e tempo">
        <ul className={list}>
          <li>
            As situações (etapa da OS, prioridade, atraso, nível do estoque, pago ou vencido) aparecem sempre com texto, e
            não só com cor.
          </li>
          <li>
            Nenhuma tarefa tem limite de tempo. Os avisos de confirmação somem depois de 4 segundos, mas o resultado continua
            na tela, e você pode fechar o aviso antes.
          </li>
        </ul>
      </Section>

      <Section title="Limitações conhecidas">
        <ul className={list}>
          <li>Ainda não há tradução para Libras dentro do sistema.</li>
          <li>
            Nas telas internas não há link “Pular para o conteúdo”. Quem usa leitor de tela pode ir direto ao conteúdo
            principal pelas áreas da página.
          </li>
          <li>Os atalhos de uma tecla (N e F, na tela de OS) ainda não podem ser desligados nem trocados.</li>
          <li>
            Por segurança, a sessão expira depois de um tempo e o sistema volta ao login. O que não foi salvo se perde.
          </li>
          <li>
            Os documentos impressos (OS, comprovante de entrada, orçamento, ficha do veículo e pedido de compra) seguem o
            formato do papel e podem ser menos práticos no leitor de tela do que as telas do sistema.
          </li>
          <li>
            As preferências de texto e contraste ficam salvas só no navegador em que foram escolhidas. Em outro computador
            ou celular, é preciso escolher de novo.
          </li>
        </ul>
      </Section>

      <Section title="Encontrou alguma barreira?">
        <p>
          Conte o que aconteceu, em qual tela e, se puder, qual recurso você usa (leitor de tela, lupa, só teclado...).
          Também dá para relatar pela Central de Ajuda, em “Relatar um problema”. Respondemos e corrigimos o quanto antes.
        </p>
        <Contact />
      </Section>
    </>
  );
}
