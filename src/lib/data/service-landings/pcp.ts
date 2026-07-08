import type { ServiceLandingPage } from "@/types/service-landing";

/**
 * Sistemas de Controle de Produção (PCP)
 * Copy orientada a conversão para indústrias que precisam sair da planilha
 * e ganhar visibilidade real do chão de fábrica.
 * O aplicativo e o painel são o centro da entrega, mas a página comunica
 * o método completo em volta deles. Processo desenhado com a equipe,
 * importação de estruturas, controle de terceirização, roteiros por função
 * e adoção acompanhada no chão de fábrica.
 * Restrição de estilo: sem dois pontos e sem hífen em toda a copy visível.
 */
export const pcpLanding: ServiceLandingPage = {
  slug: "pcp",
  meta: {
    title: "Sistemas de Controle de Produção | Sistemas Elevate",
    description:
      "Aplicativo e painel de produção com um método completo em volta. Processo desenhado com sua equipe, importação de estruturas, controle de terceirização e roteiros por função documentados no sistema.",
  },
  hero: {
    badge: "SYS//PROD",
    headline: "Sua fábrica produz todo dia. O controle ainda está na planilha.",
    subheadline:
      "O aplicativo e o painel são o coração do projeto. Em volta deles entregamos o desenho do processo com sua equipe, os roteiros de cada função e a importação do que você já tem em planilha, ERP ou projeto de engenharia. A produção passa a rodar com dono, prazo e visibilidade real.",
    microProof:
      "Metal mecânica · Usinagem · Montagem · Manufatura · Serviços industriais",
    primaryCta: "Falar no WhatsApp",
    secondaryCta: "Ver como funciona",
    backgroundImage: "/fundo.jpeg",
    backgroundVideo: "/ASCII_vegetation_growing_digitally_202606062000.mp4",
    terminalLabel: "PROD.STATUS",
    terminalLines: [
      "$ estrutura_importada ....... do seu projeto",
      "$ ordens_producao ........... com dono e prazo",
      "$ chao_de_fabrica ........... em tempo real",
      "$ terceirizacao ............. rastreada",
      "$ roteiros_por_funcao ....... documentados",
      "$ painel_gerencial .......... no ar",
    ],
  },
  trustBar: [
    "Processo desenhado junto com sua equipe",
    "Importação do que você já usa hoje",
    "Roteiros e procedimentos dentro do sistema",
    "Implantação em fases com piloto",
    "Suporte depois da implantação",
  ],
  problem: {
    kicker: "// o problema",
    title: "Cada ordem no escuro custa prazo, retrabalho e cliente.",
    subtitle:
      "Quando o trabalho não tem dono, prazo nem registro, o atraso aparece tarde demais. A cobrança vira conversa e memória, e a fábrica apaga incêndio o dia inteiro.",
    pains: [
      {
        title: "Planilha que ninguém confia",
        description:
          "Ordens espalhadas em Excel, grupos de WhatsApp e anotações na bancada. Cada setor vê um número diferente e ninguém sabe o que realmente está em produção.",
      },
      {
        title: "Trabalho sem dono e sem prazo",
        description:
          "A tarefa existe, mas não tem responsável nem data combinada. Quando atrasa, a cobrança vira discussão de quem disse o quê, porque não há processo definido nem registro para sustentar.",
      },
      {
        title: "O que sai da fábrica some da vista",
        description:
          "Corte, usinagem e beneficiamento vão para o terceiro sem registro de saída nem previsão de retorno. O item desaparece do controle e trava a entrega sem ninguém perceber a tempo.",
      },
    ],
  },
  transformation: {
    kicker: "// antes e depois",
    title: "A mesma fábrica, com produção visível de ponta a ponta.",
    beforeLabel: "Como está hoje",
    afterLabel: "Como fica com a Elevate",
    before: [
      "Ordens em planilha, WhatsApp e papel na bancada",
      "Tarefa sem dono definido e cobrança na base da conversa",
      "Projeto pronto na engenharia e produção começando no improviso",
      "Peça no terceiro sem registro de saída nem previsão de volta",
      "Conhecimento de cada função na cabeça de quem faz",
    ],
    after: [
      "Ordens centralizadas com responsável e prazo definidos",
      "Estrutura importada da engenharia virando plano de produção",
      "Apontamento rápido dentro do próprio fluxo do trabalho",
      "Terceirização com saída, retorno e tempo fora registrados",
      "Roteiros e procedimentos documentados dentro do sistema",
    ],
  },
  benefits: {
    kicker: "// o que você ganha",
    title: "O aplicativo é o centro. O método em volta é o que faz o controle acontecer.",
    subtitle:
      "Software sozinho não cria processo. Por isso cada projeto sai com quatro entregas que se sustentam juntas.",
    items: [
      {
        title: "Aplicativo e painel que a fábrica usa todo dia",
        description:
          "Ordens com responsável e prazo, apontamento simples para quem opera e um painel que mostra o que está no prazo, atrasado ou parado. Gestão e chão de fábrica enxergam a mesma produção.",
        metric: "Visibilidade em tempo real",
      },
      {
        title: "Processo desenhado antes do sistema entrar no ar",
        description:
          "Definimos com sua equipe quem faz o quê, quando e como se cobra. O processo não fica num manual na gaveta. Ele mora no caminho que o trabalho percorre dentro do sistema.",
        metric: "Regras claras para operar e cobrar",
      },
      {
        title: "Roteiros e procedimentos que ficam na empresa",
        description:
          "Cada função com seu passo a passo documentado dentro do sistema. O conhecimento deixa de morar só na cabeça de quem faz e quem chega aprende pelo roteiro, não pela tentativa.",
        metric: "Conhecimento vira patrimônio",
      },
      {
        title: "Importação do que você já tem",
        description:
          "Estruturas de produto, projetos de engenharia, planilhas e dados do ERP entram no sistema sem redigitação. A produção começa planejada a partir do que já existe na sua operação.",
        metric: "Nada de começar do zero",
      },
    ],
  },
  howItWorks: {
    kicker: "// como funciona",
    title: "Três etapas. Você valida cada uma antes da próxima.",
    subtitle:
      "Começamos pequeno e validamos o maior risco primeiro. Nada de sistema bonito que ninguém usa no chão de fábrica.",
    steps: [
      {
        step: "01",
        title: "Diagnóstico e desenho do processo",
        description:
          "Mapeamos o fluxo produtivo, testamos a importação com um dado real da sua operação e desenhamos o processo mínimo com quem vive a fábrica. Só então fechamos escopo e prazo com precisão.",
      },
      {
        step: "02",
        title: "Construção validada",
        description:
          "Desenvolvemos ordens, apontamento, terceirização e painel em entregas parciais. Sua equipe valida tela e fluxo antes de qualquer coisa ir para a fábrica.",
      },
      {
        step: "03",
        title: "Implantação e adoção",
        description:
          "Piloto em um recorte da operação, treinamento e presença no início do uso. Acompanhamos até o processo pegar de verdade e os roteiros ficarem documentados.",
      },
    ],
    cta: "Quero mapear minha operação",
  },
  deliverables: {
    kicker: "// o que está incluído",
    title: "Do diagnóstico à adoção, em etapas claras.",
    subtitle:
      "Cada fase tem entrega definida. Você sabe o que recebe e valida antes de avançar para a próxima.",
    items: [
      {
        step: "01",
        title: "Mapeamento e desenho do processo",
        description:
          "Entendemos como a produção funciona hoje e definimos com sua equipe quem faz o quê, quando e como se cobra, antes de desenhar qualquer tela.",
      },
      {
        step: "02",
        title: "Validação com dado real",
        description:
          "Testamos a importação de estruturas e planilhas com um projeto de verdade da sua operação antes de construir o resto. O maior risco técnico é validado primeiro.",
      },
      {
        step: "03",
        title: "Desenvolvimento em entregas parciais",
        description:
          "Construímos ordens, apontamento, terceirização e painel com telas objetivas, validadas por quem opera a cada entrega.",
      },
      {
        step: "04",
        title: "Piloto no chão de fábrica",
        description:
          "Rodamos com um recorte da operação, coletamos o feedback de quem usa e refinamos fluxo e tela até ficar natural.",
      },
      {
        step: "05",
        title: "Roteiros e procedimentos documentados",
        description:
          "Registramos dentro do sistema o passo a passo de cada função, construído junto com quem faz o trabalho no dia a dia.",
      },
      {
        step: "06",
        title: "Treinamento e acompanhamento da adoção",
        description:
          "Capacitamos a equipe, entregamos a documentação e ficamos presentes no início da operação para o uso pegar de verdade.",
      },
    ],
  },
  capabilities: {
    kicker: "// capacidades",
    title: "O que compõe um controle de produção que a fábrica adota de verdade.",
    subtitle:
      "Não é um aplicativo de apontamento. É cada peça que conecta planejamento, execução e cobrança na sua operação.",
    items: [
      {
        title: "Importação de estruturas e dados",
        description:
          "A lista do que precisa ser fabricado entra a partir do projeto de engenharia, do ERP ou da planilha. A produção nasce planejada, sem redigitação.",
      },
      {
        title: "Ordens com responsável e prazo",
        description:
          "Emissão, priorização e sequenciamento de ordens. Nenhum trabalho entra na fábrica sem dono e sem data. A cobrança passa a ter base.",
      },
      {
        title: "Apontamento no chão de fábrica",
        description:
          "Iniciou, apontou. Terminou, apontou. Telas simples e leitura de código na própria ordem impressa. O registro acontece dentro do fluxo do trabalho, não no fim do dia.",
      },
      {
        title: "Controle de terceirização",
        description:
          "Saída, retorno e tempo fora registrados. Você sabe o que está em cada terceiro, há quanto tempo e o que está travando a entrega da máquina.",
      },
      {
        title: "Roteiros e procedimentos por função",
        description:
          "O jeito certo de fazer cada etapa documentado dentro do sistema. Treinamento mais rápido e conhecimento que não sai pela porta quando alguém sai.",
      },
      {
        title: "Painéis e indicadores gerenciais",
        description:
          "Entregas no prazo, ordens paradas, tempo em terceiro e produtividade disponíveis quando você precisa, sem montar planilha na véspera da reunião.",
      },
    ],
  },
  audience: {
    kicker: "// para quem é",
    title: "Honestidade antes de você gastar seu tempo.",
    subtitle:
      "Cada linha é uma situação real. Veja em qual lado você está.",
    notLabel: "Talvez não seja a hora",
    forLabel: "Faz muito sentido",
    notFor: [
      "Você busca ERP genérico de prateleira sem adaptar ao chão de fábrica",
      "A operação não tem tempo para validar fluxo e participar do mapeamento",
      "O volume de produção ainda não justifica sair do controle manual",
      "A expectativa é implantar tudo de uma vez sem piloto",
      "Planilha e WhatsApp já dão visibilidade suficiente para o seu tamanho",
    ],
    for: [
      "Sua fábrica perde prazo porque ninguém vê a produção em tempo real",
      "A tarefa não tem dono nem prazo e cobrar virou desgaste",
      "O que vai para a terceirização some do controle até voltar",
      "O conhecimento da produção mora na cabeça de poucas pessoas",
      "Você quer processo e sistema crescendo juntos, em fases realistas",
    ],
  },
  socialProof: {
    kicker: "// quem já confiou",
    title: "Sistema de produção de verdade roda na operação, não no slide.",
    subtitle:
      "Não é promessa de software. É plataforma em uso, integrada ao dia a dia de quem produz.",
    cases: [
      {
        label: "CASE_01",
        title: "Sistemas Elevate",
        problem:
          "Operação interna espalhada em ferramentas desconectadas, sem visão única de projetos, tarefas e entregas.",
        solution:
          "Plataforma própria com gestão de projetos, inventário, propostas e acompanhamento operacional integrado ao fluxo da fábrica de software.",
        result:
          "Um sistema que organiza a produção interna e prova capacidade técnica na prática.",
        tags: ["Next.js", "Operação integrada", "B2B"],
      },
      {
        label: "CASE_02",
        title: "Indústria metal mecânica",
        problem:
          "Ordens em planilha, fila mal sequenciada e atraso descoberto só na expedição.",
        solution:
          "PCP sob medida com ordens centralizadas, apontamento por etapa e painel de prazo para gestão e chão de fábrica.",
        result:
          "Visibilidade em tempo real. O sistema ainda está em uso três anos depois.",
        tags: ["PCP", "Chão de fábrica", "Em produção"],
      },
      {
        label: "CASE_03",
        title: "Operação com alto mix de produtos",
        problem:
          "Muitas ordens simultâneas, prioridade definida no feeling e ERP desconectado da fábrica.",
        solution:
          "Sequenciamento por capacidade, integração com pedido e indicadores de lead time e cumprimento.",
        result:
          "Fila organizada, menos ociosidade e decisão baseada em dado, não em achismo.",
        tags: ["Capacidade", "Sequenciamento", "KPIs"],
      },
    ],
    metrics: [
      { value: "100%", label: "projetos sob medida, do zero" },
      { value: "Next.js", label: "stack moderna em produção" },
      { value: "24h", label: "resposta para iniciar a conversa" },
    ],
  },
  comparison: {
    kicker: "// comparativo",
    title: "Por que não resolver com planilha ou ERP genérico.",
    subtitle:
      "Cada atalho resolve um pedaço. A Elevate conecta processo, sistema e chão de fábrica num lugar só.",
    columns: [
      "Planilha e WhatsApp",
      "ERP genérico",
      "Sistemas Elevate",
    ],
    rows: [
      { label: "Visibilidade em tempo real do chão de fábrica", values: ["no", "partial", "yes"] },
      { label: "Ordens com responsável e prazo definidos", values: ["no", "partial", "yes"] },
      { label: "Processo desenhado junto com quem opera", values: ["no", "no", "yes"] },
      { label: "Controle do que sai para terceirização", values: ["no", "partial", "yes"] },
      { label: "Roteiros e procedimentos dentro do sistema", values: ["no", "partial", "yes"] },
      { label: "Importação do que já existe em planilha e engenharia", values: ["partial", "partial", "yes"] },
    ],
  },
  faq: {
    kicker: "// perguntas frequentes",
    title: "As dúvidas que aparecem antes de começar.",
    subtitle: "Se a sua não estiver aqui, é só chamar no WhatsApp.",
    items: [
      {
        question: "Vocês entregam só o aplicativo?",
        answer:
          "Não. O aplicativo e o painel são o centro, mas a entrega inclui o desenho do processo com sua equipe, os roteiros de cada função documentados no sistema e o acompanhamento da adoção no chão de fábrica. Software sozinho não cria processo.",
      },
      {
        question: "Preciso parar a produção para implantar?",
        answer:
          "Não. Começamos com piloto em um recorte da operação, ambiente de teste e treinamento gradual. A fábrica segue produzindo enquanto validamos cada fase.",
      },
      {
        question: "E os dados que já temos hoje?",
        answer:
          "Aproveitamos. Estruturas de produto, projetos de engenharia e planilhas são importados para dentro do sistema. Essa importação é validada com um dado real logo no início do projeto, antes de construirmos o resto.",
      },
      {
        question: "Vocês substituem nosso ERP?",
        answer:
          "Não substituímos. O sistema se conecta ao ERP, comercial e estoque que você já usa. Reduzimos digitação dobrada e damos a visibilidade que o ERP sozinho não entrega no chão de fábrica.",
      },
      {
        question: "A equipe do chão de fábrica vai usar mesmo?",
        answer:
          "Esse é o critério central do projeto. Telas e fluxo são validados com quem opera antes do piloto, o apontamento acontece dentro do próprio trabalho e ficamos presentes no início da operação. Sistema que ninguém usa não é entrega nossa.",
      },
      {
        question: "Como funciona o investimento?",
        answer:
          "Escopo fechado por fase, com entregáveis claros. Começamos por um diagnóstico curto que valida o maior risco e define escopo e prazo com precisão. Você só avança quando fizer sentido para a operação.",
      },
    ],
  },
  finalCta: {
    kicker: "// próximo passo",
    headline: "Sua fábrica já produz. Está na hora de parar de adivinhar o que está acontecendo.",
    subheadline:
      "Me conta como vocês controlam a produção hoje. Vamos desenhar juntos o processo e o sistema que funcionam no seu chão de fábrica.",
    cta: "Conversar sobre minha produção",
    riskReversal: "Conversamos sem compromisso · resposta em até 24h",
  },
  relatedServices: [
    {
      slug: "digitalizacao",
      label: "SYS//PRESENCE",
      name: "Presença Digital Corporativa",
      teaser: "Marca online à altura do que você entrega na prática.",
    },
    {
      slug: "integracao-automacao",
      label: "SYS//SYNC",
      name: "Integração e Automação",
      teaser: "PCP, ERP e máquina finalmente conversando entre si.",
    },
    {
      slug: "sistemas-sob-medida",
      label: "SYS//BUILD",
      name: "Desenvolvimento Sob Medida",
      teaser: "Os fluxos que nenhum pacote pronto cobre.",
    },
  ],
};
