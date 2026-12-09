export type SocioItem = {
  nome: string;
  cargo: string;
  fotoUrl: string;
  resumo: string;
  formacaoOuRegistro?: string;
};

export type DepoimentoItem = {
  nome: string;
  cidadeOuPerfil: string;
  texto: string;
  autorizadoPorEscrito: boolean;
};

export type PaginaConteudo = {
  slug: string;
  num: string;
  diagramType: 'internacional' | 'patrimonio' | 'consorcio' | 'seguros' | 'educacao' | 'sobre' | 'institucional';
  imagemId: string;
  tituloMenu: string;
  seoTitulo: string;
  seoDescricao: string;
  chapeu: string;
  titulo: string;
  palavraDourada?: string;
  subtitulo: string;
  aberturaParagrafos: string[];
  secaoPontosChapeu?: string;
  secaoPontosTitulo?: string;
  pontosPrincipais: [string, string][];
  secaoProcessoTitulo?: string;
  comoAjudamos: [string, string][];
  oQueNaoFazemos?: string[];
  riscosECuidados: string[];
  perguntas: [string, string][];
  foraDoMenu?: boolean;
};

export type SiteData = {
  config: {
    nomeEmpresa: string;
    razaoSocialOuIdentificacao: string;
    canalPrivacidadeEmail: string;
    whatsappNumero: string;
    whatsappMensagem: string;
    textoBotaoPrincipal: string;
    textoBotaoWhatsapp: string;
    linkAgendaExterna: string;
    linkAreaCliente: string;
    emailRecebimentoWeb3Forms: string;
    googleAnalyticsId: string;
    avisoRiscosFixo: string;
  };
  home: {
    heroChapeu: string;
    heroTitulo: string;
    heroSubtitulo: string;
    heroApoio: string;
    heroCtaPrincipal: string;
    heroCtaSecundario: string;
    heroMicrocopy: string;
    ideiaCentralMarca: string;
    contextoChapeu: string;
    contextoTitulo: string;
    contextoParagrafos: string[];
    contextoCta: string;
    oQueFazChapeu: string;
    oQueFazTitulo: string;
    oQueFazTexto: string;
    beneficios: [string, string][];
    naPraticaItens: [string, string][];
    comoFuncionaChapeu: string;
    comoFuncionaTitulo: string;
    passo1Titulo: string;
    passo1Texto: string;
    passo2Titulo: string;
    passo2Texto: string;
    passo3Titulo: string;
    passo3Texto: string;
    comoFuncionaCta: string;
    diferenciaisChapeu: string;
    diferenciaisTitulo: string;
    diferenciais: [string, string][];
    perfilChapeu: string;
    perfilSecaoTitulo: string;
    paraQuemETitulo: string;
    paraQuemEItens: string[];
    paraQuemNaoETitulo: string;
    paraQuemNaoEItens: string[];
    sobreChapeu: string;
    sobreTitulo: string;
    sobreParagrafos: string[];
    sobreCta: string;
    videoTitulo: string;
    videoEmbedUrl: string;
    socios: SocioItem[];
    exibirPremioExness: boolean;
    premioExnessTitulo: string;
    premioExnessTexto: string;
    premioExnessComprovanteUrl: string;
    depoimentos: DepoimentoItem[];
    faixaServicosChapeu: string;
    faixaServicosTitulo: string;
    faixaServicosSubtitulo: string;
    faixaServicos: {
      slug: string;
      num: string;
      diagramType: 'patrimonio' | 'consorcio' | 'seguros' | 'educacao';
      titulo: string;
      descricao: string;
      cta: string;
    }[];
    perguntasHome: [string, string][];
    chamadaFinalTitulo: string;
    chamadaFinalTexto: string;
    chamadaFinalMicrocopy: string;
  };
  paginas: Record<string, PaginaConteudo>;
};

export const unsplashImg = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=75`;

export const DEFAULT_SITE_DATA: SiteData = {
  config: {
    nomeEmpresa: 'F4 Partners',
    razaoSocialOuIdentificacao: 'F4 Partners Consultoria e Educação Patrimonial (dados societários completos sujeitos à validação contratual)',
    canalPrivacidadeEmail: 'contato@f4partners.com.br',
    whatsappNumero: '5511999999999',
    whatsappMensagem:
      'Olá! Vim pelo site da F4 Partners e gostaria de agendar uma conversa inicial de 20 minutos.',
    textoBotaoPrincipal: 'Agendar conversa inicial',
    textoBotaoWhatsapp: 'Falar pelo WhatsApp',
    linkAgendaExterna: '',
    linkAreaCliente: 'https://globallinkcapital.com.br',
    emailRecebimentoWeb3Forms: '',
    googleAnalyticsId: '',
    avisoRiscosFixo:
      'As informações deste site têm caráter informativo e educacional, não constituindo oferta, promessa de rentabilidade nem recomendação individualizada de valores mobiliários, câmbio, seguros ou consórcios. Alternativas financeiras envolvem riscos, inclusive de perda parcial ou total do capital.'
  },
  home: {
    heroChapeu: 'ORIENTAÇÃO PATRIMONIAL E EDUCAÇÃO FINANCEIRA',
    heroTitulo: 'Seu patrimônio merece uma visão além das fronteiras.',
    heroSubtitulo:
      'Entenda como diversificar parte do seu patrimônio internacionalmente, com orientação clara, compreensão dos riscos e acompanhamento em cada etapa.',
    heroApoio:
      'A F4 Partners transforma assuntos financeiros complexos em decisões mais compreensíveis. Você aprende, avalia as possibilidades e mantém o controle das suas escolhas.',
    heroCtaPrincipal: 'Agendar uma conversa inicial',
    heroCtaSecundario: 'Entender como funciona',
    heroMicrocopy: 'Conversa inicial de 20 minutos, sem custo e sem compromisso.',
    ideiaCentralMarca:
      'Patrimônio se constrói com tempo. Decisões patrimoniais merecem clareza, visão de longo prazo e autonomia.',

    contextoChapeu: 'O contexto patrimonial',
    contextoTitulo: 'Uma vida inteira construindo patrimônio merece decisões bem compreendidas.',
    contextoParagrafos: [
      'Ao longo dos anos, você construiu reservas, conquistou bens e organizou planos para a família.',
      'Em algum momento, pode surgir uma pergunta importante: faz sentido manter todo o patrimônio concentrado em uma única moeda e em um único ambiente econômico?',
      'A resposta não é igual para todos.',
      'O primeiro passo é compreender as alternativas, os custos, os riscos e o papel que cada decisão pode ter no seu planejamento.'
    ],
    contextoCta: 'Conheça nossa abordagem',

    oQueFazChapeu: 'O que a F4 faz',
    oQueFazTitulo: 'Orientação para entender. Acompanhamento para avançar.',
    oQueFazTexto:
      'A F4 Partners ajuda pessoas e famílias a compreender alternativas de diversificação internacional e organização patrimonial. Nosso trabalho é explicar o funcionamento das opções, os custos envolvidos e os riscos que precisam ser considerados, sempre em linguagem acessível. Você participa de cada etapa e toma suas decisões com autonomia.',
    beneficios: [
      [
        'Clareza antes de decidir',
        'Entenda como cada alternativa funciona, quais custos existem e quais riscos precisam ser considerados.'
      ],
      [
        'Acompanhamento próximo',
        'Tenha apoio para compreender etapas operacionais e esclarecer dúvidas ao longo do processo.'
      ],
      [
        'Autonomia sobre suas escolhas',
        'As decisões são suas. O papel da F4 é ajudar você a compreender melhor as possibilidades.'
      ]
    ],
    naPraticaItens: [
      [
        'O que acontece na 1ª conversa',
        'Em 20 minutos, ouvimos suas dúvidas, apresentamos nossa abordagem e alinhamos se o escopo da F4 faz sentido para o seu momento — sem solicitar valores patrimoniais sensíveis.'
      ],
      [
        'O que está incluído',
        'Sessões didáticas sobre diversificação cambial, leitura de custos operacionais e spreads, compreensão de riscos e apoio educativo nas etapas práticas.'
      ],
      [
        'O que não está incluído',
        'A F4 não recebe recursos de clientes, não solicita senhas, não executa ordens em seu nome e não substitui pareceres jurídicos, contábeis ou tributários.'
      ],
      [
        'Escopo e remuneração',
        'Antes de qualquer contratação, apresentamos formalmente o escopo do atendimento, as condições comerciais aplicáveis e eventuais vínculos institucionais.'
      ]
    ],

    comoFuncionaChapeu: 'Como funciona',
    comoFuncionaTitulo: 'Um processo claro, do primeiro entendimento ao uso prático.',
    passo1Titulo: 'Conversa inicial',
    passo1Texto:
      'Entendemos suas dúvidas, seu momento e o que você deseja compreender. A conversa é objetiva, sem pressão e sem necessidade de compartilhar informações patrimoniais sensíveis.',
    passo2Titulo: 'Educação e orientação',
    passo2Texto:
      'Explicamos conceitos, alternativas, custos, riscos e procedimentos relevantes para que você possa avaliar as possibilidades com mais clareza.',
    passo3Titulo: 'Acompanhamento',
    passo3Texto:
      'Se você decidir avançar, orientamos a compreensão das etapas operacionais, respeitando os limites do nosso serviço e a sua autonomia.',
    comoFuncionaCta: 'Quero entender o processo',

    diferenciaisChapeu: 'Por que a F4',
    diferenciaisTitulo: 'Experiência que explica. Relação que respeita.',
    diferenciais: [
      [
        'Experiência de mercado',
        'Duas décadas de trajetória no mercado financeiro, com vivência em diferentes ciclos econômicos.'
      ],
      [
        'Linguagem acessível',
        'Assuntos complexos explicados de forma direta, sem jargões desnecessários.'
      ],
      [
        'Transparência',
        'Custos, riscos, escopo de atuação e condições de atendimento apresentados antes de qualquer decisão.'
      ],
      [
        'Atendimento humano',
        'Uma relação próxima, com espaço para perguntas e respeito ao ritmo de cada pessoa.'
      ],
      [
        'Autonomia',
        'Você compreende o que está fazendo e mantém a responsabilidade pelas próprias decisões.'
      ]
    ],

    perfilChapeu: 'Alinhamento de expectativas',
    perfilSecaoTitulo: 'Uma orientação para quem valoriza patrimônio, clareza e visão de longo prazo.',
    paraQuemETitulo: 'Para quem é',
    paraQuemEItens: [
      'Pessoas e famílias que construíram patrimônio e desejam compreender alternativas de diversificação.',
      'Quem valoriza explicações claras e atendimento próximo.',
      'Quem prefere tomar decisões com informação, prudência e autonomia.',
      'Quem deseja conhecer os custos e riscos antes de avançar.'
    ],
    paraQuemNaoETitulo: 'Para quem não é',
    paraQuemNaoEItens: [
      'Quem procura retorno garantido.',
      'Quem busca ganhos rápidos ou especulação de curto prazo.',
      'Quem espera que outra pessoa decida sem compreender o processo.',
      'Quem não aceita os riscos inerentes às alternativas financeiras.'
    ],

    sobreChapeu: 'Sobre a F4',
    sobreTitulo: 'Experiência de mercado com uma forma mais humana de explicar.',
    sobreParagrafos: [
      'A F4 Partners nasceu da convicção de que decisões patrimoniais importantes não deveriam depender de explicações confusas ou de pressa comercial.',
      'Com 20 anos de trajetória no mercado financeiro, nossa atuação combina experiência, educação e acompanhamento próximo.',
      'Acreditamos que o cliente deve compreender o que está fazendo, conhecer os riscos e ter liberdade para decidir.'
    ],
    sobreCta: 'Conheça os sócios e nossa trajetória',

    videoTitulo: 'Apresentação institucional dos sócios',
    videoEmbedUrl: '',
    socios: [
      {
        nome: 'Leandro',
        cargo: 'Sócio-Diretor · 20 anos de atuação no mercado financeiro',
        fotoUrl: '',
        resumo:
          'Duas décadas acompanhando famílias e empresários em diferentes ciclos econômicos, com foco em educação patrimonial, leitura prudente de riscos e atendimento próximo.',
        formacaoOuRegistro: 'Trajetória executiva em relacionamento financeiro e educação patrimonial'
      }
    ],
    exibirPremioExness: false,
    premioExnessTitulo: "Reconhecimento Exness Connect '26",
    premioExnessTexto:
      'Participação e reconhecimento institucional no encontro internacional Exness Connect 2026.',
    premioExnessComprovanteUrl: '',
    depoimentos: [],

    faixaServicosChapeu: 'Outras soluções',
    faixaServicosTitulo: 'O patrimônio envolve mais do que investimentos.',
    faixaServicosSubtitulo:
      'Além da orientação sobre diversificação internacional, a F4 pode apoiar você em outras dimensões da organização patrimonial, conforme o escopo de cada serviço.',
    faixaServicos: [
      {
        slug: 'planejamento-patrimonial',
        num: '01',
        diagramType: 'patrimonio',
        titulo: 'Planejamento patrimonial',
        descricao: 'Organize uma visão mais clara dos bens, objetivos, compromissos e planos familiares.',
        cta: 'Conhecer planejamento patrimonial'
      },
      {
        slug: 'consorcio',
        num: '02',
        diagramType: 'consorcio',
        titulo: 'Consórcio',
        descricao: 'Compreenda regras, custos, reajustes e condições de contemplação antes de aderir.',
        cta: 'Entender consórcio'
      },
      {
        slug: 'seguros',
        num: '03',
        diagramType: 'seguros',
        titulo: 'Seguros',
        descricao: 'Avalie necessidades de proteção e conheça coberturas, condições e exclusões.',
        cta: 'Conhecer soluções de proteção'
      },
      {
        slug: 'educacao-financeira',
        num: '04',
        diagramType: 'educacao',
        titulo: 'Educação financeira',
        descricao: 'Aprenda conceitos financeiros e desenvolva mais segurança para avaliar decisões.',
        cta: 'Conhecer educação financeira'
      }
    ],

    perguntasHome: [
      [
        'O que acontece na conversa inicial de 20 minutos?',
        'Você apresenta suas principais dúvidas, conhece como funciona a abordagem educativa da F4 e avalia se existe aderência ao seu momento. Não há custo, não há obrigação de contratação e não solicitamos dados patrimoniais sensíveis.'
      ],
      [
        'A F4 recebe valores ou movimenta contas em meu nome?',
        'Não. A F4 não custodia recursos, não recebe transferências para investimento e não solicita senhas de acesso. Quaisquer operações que você decida realizar ocorrem sob sua titularidade e responsabilidade.'
      ],
      [
        'Como funciona a remuneração e o escopo da F4?',
        'O escopo exato de cada frente — orientação educacional, organização patrimonial ou encaminhamento a parceiros devidamente habilitados —, bem como a estrutura de remuneração e eventuais vínculos comerciais, são informados de forma transparente antes de qualquer contratação.'
      ],
      [
        'A F4 promete rentabilidade ou proteção cambial absoluta?',
        'Não. Moedas estrangeiras e alternativas financeiras estão sujeitas a oscilações e riscos de perda. Nosso papel é ajudar você a compreender cenários, custos e riscos antes de decidir.'
      ]
    ],

    chamadaFinalTitulo: 'Uma boa decisão começa com uma boa conversa.',
    chamadaFinalTexto:
      'Se você deseja compreender melhor suas possibilidades patrimoniais, converse com a F4. Em 20 minutos, você pode apresentar suas dúvidas, conhecer nossa abordagem e avaliar se faz sentido continuar.',
    chamadaFinalMicrocopy: 'Sem custo. Sem compromisso. Sem pressão para contratar.'
  },
  paginas: {
    dolarizacao: {
      slug: 'dolarizacao',
      num: '00',
      diagramType: 'internacional',
      imagemId: 'photo-1449824913935-59a10b8d2000',
      tituloMenu: 'Diversificação internacional',
      seoTitulo: 'Dolarização de patrimônio: custos e riscos | F4 Partners',
      seoDescricao:
        'Entenda o que é dolarização de patrimônio, quais custos e riscos considerar e como a F4 Partners orienta esse processo, sem promessa de rentabilidade.',
      chapeu: 'DIVERSIFICAÇÃO INTERNACIONAL',
      titulo: 'Dolarização de patrimônio: entenda como funciona e quais riscos considerar.',
      palavraDourada: 'patrimônio:',
      subtitulo:
        'Conheça as possibilidades de manter parte do patrimônio em moeda estrangeira, compreendendo custos, oscilações, obrigações e etapas operacionais.',
      aberturaParagrafos: [
        'A dolarização de patrimônio e a diversificação internacional são decisões que exigem compreensão.',
        'A exposição a outras moedas pode fazer parte de uma estratégia patrimonial, mas não elimina riscos nem garante resultados.',
        'Antes de avançar, é importante entender como funcionam a conversão cambial, as tarifas, os impostos aplicáveis, a liquidez e as regras relacionadas aos ativos mantidos no exterior.',
        'A F4 Partners ajuda você a compreender esses aspectos com clareza, para que possa avaliar as alternativas com autonomia.'
      ],
      secaoPontosChapeu: 'Conceito e avaliação',
      secaoPontosTitulo: 'O que compreender antes de expor parte do patrimônio a outra moeda',
      pontosPrincipais: [
        [
          'O que significa diversificar internacionalmente',
          'Consiste em alocar uma parcela planejada do patrimônio em moeda estrangeira ou em jurisdições fora do país de origem, reduzindo a concentração exclusiva em uma única economia.'
        ],
        [
          'Por que algumas famílias avaliam essa alternativa',
          'Viagens, planos familiares de longo prazo, consumo indexado ao câmbio e busca por equilíbrio entre diferentes ambientes econômicos levam famílias a estudar essa possibilidade com prudência.'
        ],
        [
          'Custos e conversão cambial',
          'Toda operação internacional pode envolver spread cambial, tarifas operacionais de remessa ou manutenção e tributos específicos (como IOF), que precisam ser calculados previamente.'
        ],
        [
          'Liquidez e horizonte de tempo',
          'A parcela destinada à diversificação internacional deve respeitar a reserva de liquidez em moeda local para despesas correntes e imprevistos no Brasil.'
        ],
        [
          'Obrigações declaratórias variáveis',
          'Ativos e contas no exterior estão sujeitos a regras específicas de declaração fiscal e cambial que variam conforme valores, datas-base e perfil tributário do titular.'
        ],
        [
          'Titularidade e controle do cliente',
          'Qualquer conta ou operação que você decida estruturar permanece sob sua titularidade e gestão direta, com plena visibilidade sobre documentos e comprovantes.'
        ]
      ],
      secaoProcessoTitulo: 'Como a F4 atua nesta jornada',
      comoAjudamos: [
        [
          'Conversa inicial (20 min, sem custo)',
          'Compreendemos suas dúvidas iniciais e verificamos o que você deseja avaliar, sem solicitar dados patrimoniais sensíveis.'
        ],
        [
          'Educação sobre conceitos, custos e riscos',
          'Explicamos de maneira estruturada o funcionamento do câmbio, spreads, tarifas, liquidez e fatores de risco.'
        ],
        [
          'Orientação sobre etapas operacionais',
          'Caso você decida prosseguir, apoiamos o entendimento da documentação, do uso das plataformas escolhidas por você e da organização de comprovantes.'
        ]
      ],
      oQueNaoFazemos: [
        'Não recebemos recursos financeiros de clientes nem realizamos intermediação ou custódia de valores.',
        'Não solicitamos senhas pessoais nem movimentamos contas em nome de terceiros.',
        'Não realizamos gestão discricionária de carteira nem prometemos rentabilidade ou proteção cambial garantida.',
        'Não emitimos parecer jurídico ou contábil — questões tributárias individuais devem ser confirmadas com contador ou advogado habilitado.'
      ],
      riscosECuidados: [
        'Oscilação cambial: taxas de câmbio variam para cima e para baixo. Em cenários de valorização do real frente à moeda estrangeira, o valor equivalente em reais pode diminuir.',
        'Riscos de mercado e de contraparte: alternativas financeiras e instituições no exterior possuem regras regulatórias próprias e riscos específicos, podendo ocorrer perda parcial ou total do capital.',
        'Conformidade cambial e fiscal: operações de câmbio devem observar as normas das instituições autorizadas a operar no mercado de câmbio, e o enquadramento fiscal deve ser verificado com profissional contábil habilitado.'
      ],
      perguntas: [
        [
          'O que é dolarização de patrimônio (diversificar em dólar)?',
          'Significa manter uma parcela do patrimônio referenciada em dólar norte-americano, de modo que suas reservas não fiquem 100% concentradas em uma única moeda. Não se trata de especulação de curto prazo, mas de organização patrimonial consciente dos riscos.'
        ],
        [
          'Quais são os principais riscos cambiais?',
          'A cotação do dólar oscila continuamente conforme fatores econômicos locais e globais. Não há garantia de valorização: se o real se valorizar no período em que você precisar converter recursos de volta, haverá redução do montante em reais.'
        ],
        [
          'Quais custos podem existir?',
          'Podem incidir spread cambial (diferença entre a cotação comercial de referência e a taxa efetiva da operação), IOF conforme a legislação vigente, eventuais tarifas de transferência internacional e custos operacionais das instituições utilizadas.'
        ],
        [
          'Como funcionam as remessas internacionais?',
          'As remessas devem ser realizadas diretamente pelo titular por meio de instituições financeiras ou corretoras de câmbio devidamente autorizadas a operar câmbio, com registro formal e emissão de comprovantes da operação.'
        ],
        [
          'Quais obrigações fiscais podem ser aplicáveis?',
          'As obrigações dependem do tipo de ativo, do montante mantido no exterior, da residência fiscal e das regras vigentes na data-base (como a Declaração de Ajuste Anual do IRPF e, quando atingidos os pisos específicos definidos pelo Banco Central, a declaração de Capitais Brasileiros no Exterior — CBE). Recomendamos confirmar seu enquadramento exato com contador ou tributarista habilitado.'
        ],
        [
          'A F4 movimenta meu dinheiro?',
          'Não. A F4 não recebe depósitos de clientes, não detém procuração para movimentar contas e nunca solicita senhas. Todas as decisões e execuções cabem exclusivamente ao titular.'
        ],
        [
          'A F4 recomenda ativos específicos?',
          'Nossa frente de educação e orientação foca na compreensão de conceitos, estruturas operacionais, custos e riscos. Atividades regulamentadas de análise ou consultoria individualizada de valores mobiliários seguem estritamente os limites e autorizações previstos pela regulamentação da CVM.'
        ],
        [
          'Como funciona a remuneração da F4?',
          'As condições comerciais do atendimento educativo, bem como a existência de qualquer vínculo institucional ou remuneração aplicável conforme o serviço contratado, são apresentadas de maneira clara e por escrito antes de qualquer compromisso.'
        ],
        [
          'A primeira conversa tem custo?',
          'Não. A conversa inicial de 20 minutos é gratuita e sem compromisso, destinada ao esclarecimento de dúvidas gerais e apresentação da nossa forma de trabalho.'
        ]
      ]
    },
    'planejamento-patrimonial': {
      slug: 'planejamento-patrimonial',
      num: '01',
      diagramType: 'patrimonio',
      imagemId: 'photo-1486406146926-c627a92ad1ab',
      tituloMenu: 'Planejamento patrimonial',
      seoTitulo: 'Planejamento Patrimonial Familiar | F4 Partners',
      seoDescricao:
        'Organize informações patrimoniais, objetivos familiares e próximos passos com uma abordagem clara e estruturada.',
      chapeu: 'PLANEJAMENTO PATRIMONIAL FAMILIAR',
      titulo: 'Organize seu patrimônio com uma visão mais clara do presente e do futuro.',
      palavraDourada: 'clara',
      subtitulo:
        'Uma abordagem estruturada para reunir informações patrimoniais, compreender objetivos familiares e preparar conversas mais produtivas com seus profissionais de confiança.',
      aberturaParagrafos: [
        'Ao longo da vida, o patrimônio se distribui entre imóveis, reservas, investimentos, negócios e compromissos familiares.',
        'Ter uma visão organizada desses elementos pode ajudar a compreender melhor o cenário atual e preparar decisões futuras.',
        'A F4 apoia esse processo de organização e educação patrimonial, respeitando o papel dos profissionais jurídicos, contábeis e financeiros habilitados.'
      ],
      secaoPontosChapeu: 'Diferenciais da organização',
      secaoPontosTitulo: 'Cinco frentes para enxergar o patrimônio com clareza',
      pontosPrincipais: [
        [
          'Visão consolidada do patrimônio',
          'Reunião estruturada das informações sobre bens imóveis, reservas financeiras, participações e obrigações em um panorama compreensível.'
        ],
        [
          'Organização de objetivos familiares',
          'Clareza sobre prioridades de curto, médio e longo prazo para o padrão de vida da família e projetos futuros.'
        ],
        [
          'Compreensão de liquidez e compromissos',
          'Leitura prática entre recursos disponíveis para uso imediato e ativos imobilizados, favorecendo decisões mais prudentes.'
        ],
        [
          'Preparação para conversas com assessores',
          'Organização prévia de dúvidas e documentos para tornar reuniões com advogados, contadores e instituições muito mais objetivas.'
        ],
        [
          'Respeito à autonomia da família',
          'Processo conduzido no ritmo dos titulares, com possibilidade de envolver cônjuge e herdeiros quando a família julgar oportuno.'
        ]
      ],
      secaoProcessoTitulo: 'Como conduzimos a organização',
      comoAjudamos: [
        ['Levantamento e escuta', 'Entendemos como o patrimônio está distribuído hoje e quais são as principais preocupações da família.'],
        ['Consolidação visual e didática', 'Organizamos um quadro claro de ativos, liquidez e objetivos, sem planilhas excessivamente técnicas.'],
        ['Pauta estruturada para especialistas', 'Preparamos os pontos que merecem validação formal junto aos seus assessores jurídicos, contábeis ou financeiros.']
      ],
      oQueNaoFazemos: [
        'Não elaboramos testamentos, contratos societários, holdings nem pareceres jurídicos ou tributários — atividades privativas de advogados e contadores habilitados.',
        'Não solicitamos senhas bancárias nem assumimos guarda ou administração de bens.'
      ],
      riscosECuidados: [
        'Limites de escopo: a atuação da F4 nesta frente é organizacional e educativa, não substituindo consultoria jurídica, sucessória, contábil ou de valores mobiliários.',
        'Mudanças legislativas: regras civis, sucessórias e tributárias podem sofrer alterações ao longo do tempo, exigindo revisão periódica com profissionais habilitados.'
      ],
      perguntas: [
        [
          'A F4 substitui o advogado ou o contador da minha família?',
          'Não. Nosso trabalho complementa e facilita o diálogo com esses profissionais, ajudando você a organizar informações e objetivos antes de formalizar qualquer instrumento jurídico ou contábil.'
        ],
        [
          'Preciso abrir extratos detalhados ou senhas na primeira conversa?',
          'Não. A conversa inicial não exige envio de extratos nem valores sensíveis. Mesmo durante o trabalho de organização, nunca solicitamos senhas de acesso.'
        ],
        [
          'Posso incluir cônjuge ou filhos nas conversas?',
          'Sim. A participação de familiares fica inteiramente a seu critério e costuma contribuir para alinhar expectativas com tranquilidade.'
        ]
      ]
    },
    consorcio: {
      slug: 'consorcio',
      num: '02',
      diagramType: 'consorcio',
      imagemId: 'photo-1477959858617-67f85cf4f1df',
      tituloMenu: 'Consórcio',
      seoTitulo: 'Consórcio: Custos, Regras e Contemplação | F4 Partners',
      seoDescricao:
        'Conheça taxas, reajustes, prazos e condições de contemplação antes de avaliar um consórcio.',
      chapeu: 'COMPRA PLANEJADA E REGRAS CLARAS',
      titulo: 'Consórcio: compreenda as regras antes de assumir um compromisso.',
      palavraDourada: 'regras',
      subtitulo:
        'Entenda custos, reajustes, prazos e condições de contemplação para avaliar se o consórcio faz sentido para seu objetivo.',
      aberturaParagrafos: [
        'O consórcio pode ser uma alternativa de aquisição planejada, mas exige atenção às regras do grupo e ao compromisso financeiro assumido.',
        'Antes de aderir, é importante compreender a taxa de administração, os reajustes, as condições de contemplação e as regras de cancelamento.',
        'A F4 ajuda você a analisar esses pontos com clareza, sem promessas de contemplação ou de resultados.'
      ],
      secaoPontosChapeu: 'Análise prévia',
      secaoPontosTitulo: 'O que precisa ficar claro antes de qualquer adesão',
      pontosPrincipais: [
        [
          'Composição completa dos custos',
          'Leitura detalhada da taxa de administração total e anualizada, fundo de reserva e eventuais seguros previstos no regulamento.'
        ],
        [
          'Critérios de reajuste anual',
          'Entendimento de como índices como INCC ou IPCA atualizam o valor da carta de crédito e também as parcelas mensais ao longo do grupo.'
        ],
        [
          'Regras reais de contemplação',
          'Compreensão de sorteios, modalidades de lance (livre, fixo ou embutido) e histórico de assembleias, sem criar expectativa de data certa.'
        ],
        [
          'Adequação ao orçamento familiar',
          'Avaliação prudente do peso da parcela no fluxo mensal para evitar desistências antecipadas e penalidades contratuais.'
        ]
      ],
      secaoProcessoTitulo: 'Como apoiamos sua análise',
      comoAjudamos: [
        ['Avaliação de objetivo e urgência', 'Verificamos se o seu prazo é compatível com a dinâmica sem data garantida do consórcio.'],
        ['Leitura comparativa do regulamento', 'Analisamos taxas, índice de correção, regras de lance e condições de uso do crédito em administradoras autorizadas pelo Banco Central.'],
        ['Esclarecimento sobre vínculos e contratação', 'Informamos com transparência as condições da administradora e eventual atuação de representante autorizado antes de qualquer assinatura.']
      ],
      riscosECuidados: [
        'Inexistência de data garantida: nenhuma administradora ou intermediário pode prometer contemplação em mês específico, nem por sorteio nem por lance.',
        'Variação das prestações: as parcelas são reajustadas periodicamente conforme o índice contratual do grupo, exigindo folga orçamentária.',
        'Desistência e cancelamento: o encerramento antecipado está sujeito às regras de restituição e eventuais redutores previstos em contrato e na Lei nº 11.795/2008.'
      ],
      perguntas: [
        [
          'Consórcio tem juros?',
          'O consórcio não cobra juros remuneratórios como um financiamento tradicional, mas possui custos obrigatórios — principalmente a taxa de administração e a correção monetária periódica do crédito e das parcelas.'
        ],
        [
          'Quais taxas são cobradas?',
          'Em geral incidem a taxa de administração diluída no prazo do grupo, o fundo de reserva (destinado à saúde financeira do grupo) e, quando contratado, o seguro prestamista, além de taxas operacionais previstas em regulamento.'
        ],
        [
          'Como funcionam os reajustes?',
          'Para manter o poder de compra da carta de crédito, o saldo e as parcelas são corrigidos periodicamente (geralmente a cada 12 assembleias) pelo índice definido no contrato, como INCC para imóveis ou IPCA/tabela do fabricante em outros segmentos.'
        ],
        [
          'Posso ser contemplado em uma data específica?',
          'Não. A contemplação depende exclusivamente de sorteio nas assembleias mensais ou da vitória em oferta de lance conforme as regras e disponibilidade de caixa do grupo. Qualquer promessa de data certa deve ser rejeitada.'
        ],
        [
          'O que acontece se eu desistir?',
          'O consorciado excluído continua concorrendo aos sorteios específicos de excluídos para devolução dos valores pagos (ou ao final do grupo), descontadas a taxa de administração proporcional e eventuais cláusulas penais previstas no contrato.'
        ],
        [
          'Como avaliar se a parcela cabe no orçamento?',
          'Recomendamos considerar não apenas a parcela inicial, mas também cenários de reajuste anual do índice do contrato e a preservação da sua reserva de emergência, sem comprometer despesas essenciais da família.'
        ]
      ]
    },
    seguros: {
      slug: 'seguros',
      num: '03',
      diagramType: 'seguros',
      imagemId: 'photo-1480714378408-67cf0d13bc1b',
      tituloMenu: 'Seguros',
      seoTitulo: 'Seguros e Proteção Patrimonial Familiar | F4 Partners',
      seoDescricao:
        'Compreenda coberturas, condições e riscos para avaliar alternativas de proteção financeira para sua família.',
      chapeu: 'PROTEÇÃO PATRIMONIAL E FAMILIAR',
      titulo: 'Proteção patrimonial começa por compreender o que sua família precisa.',
      palavraDourada: 'compreender',
      subtitulo:
        'Conheça alternativas de proteção, coberturas e condições para avaliar o que faz sentido para sua realidade.',
      aberturaParagrafos: [
        'Proteger a família envolve compreender responsabilidades, necessidades e riscos.',
        'Um seguro pode oferecer proteção financeira em determinadas situações, mas cada apólice possui condições, limites, carências e exclusões.',
        'A F4 ajuda a tornar essas informações mais claras para que você possa avaliar as alternativas com consciência.'
      ],
      secaoPontosChapeu: 'Compreensão da apólice',
      secaoPontosTitulo: 'Elementos que devem ser avaliados com atenção',
      pontosPrincipais: [
        [
          'Dimensionamento da necessidade real',
          'Avaliação das despesas familiares, compromissos financeiros e liquidez necessária em cenários imprevistos, evitando excessos ou lacunas.'
        ],
        [
          'Coberturas em vida e sucessórias',
          'Diferenciação clara entre coberturas por morte, invalidez, doenças graves, assistência e liquidez imediata aos beneficiários.'
        ],
        [
          'Carências, franquias e exclusões',
          'Leitura objetiva das condições gerais para compreender situações não cobertas, prazos de espera e critérios de reenquadramento etário.'
        ],
        [
          'Declaração pessoal de saúde',
          'Consciência sobre a importância do preenchimento exato e verdadeiro das informações médicas para resguardar a validade da apólice.'
        ]
      ],
      secaoProcessoTitulo: 'Como funciona essa avaliação',
      comoAjudamos: [
        ['Mapeamento de responsabilidades', 'Conversamos sobre quem depende de você, qual reserva já existe e qual objetivo a proteção deve cumprir.'],
        ['Explicação das condições técnicas', 'Traduzimos os termos das propostas (capital segurado, vigência, atualização e riscos excluídos) em linguagem direta.'],
        ['Encaminhamento regulado', 'Quando houver interesse na contratação, a intermediação ocorre estritamente por corretor de seguros habilitado perante a SUSEP, com transparência sobre vínculos e remuneração.']
      ],
      riscosECuidados: [
        'Condições gerais da apólice: todo contrato de seguro possui riscos excluídos, prazos de carência e regras de aceitação técnica definidas pela seguradora.',
        'Habilitação regulatória: a atividade de corretagem e intermediação de seguros é privativa de corretores habilitados e registrados na SUSEP, nos termos da legislação vigente.'
      ],
      perguntas: [
        [
          'Como calcular uma necessidade de proteção?',
          'Costuma-se considerar o custo anual de manutenção da família, o tempo necessário para reorganização financeira dos dependentes, eventuais despesas de transição sucessória e as reservas líquidas que a família já possui.'
        ],
        [
          'Quais coberturas existem?',
          'Variam conforme a seguradora e o produto, podendo incluir cobertura por falecimento, invalidez permanente total ou parcial, diagnóstico de doenças graves, diárias por incapacidade temporária e assistências específicas.'
        ],
        [
          'O que são carências e exclusões?',
          'Carência é o período inicial após a contratação durante o qual determinados eventos ainda não têm cobertura. Exclusões são situações expressamente previstas nas condições gerais para as quais não há pagamento de indenização.'
        ],
        [
          'Como comparar propostas?',
          'Além do valor mensal do prêmio, é fundamental comparar o capital segurado de cada cobertura, a regra de reajuste por faixa etária ou inflação, se o produto é temporário ou vitalício, as franquias e os riscos excluídos.'
        ],
        [
          'Quem pode intermediar a contratação?',
          'Exclusivamente corretores de seguros (pessoas físicas ou jurídicas) devidamente habilitados e registrados na SUSEP. Quando aplicável, identificamos formalmente o corretor responsável antes de qualquer proposta.'
        ],
        [
          'Como funciona a remuneração pela intermediação?',
          'No mercado segurador, a corretagem habilitada é usualmente remunerada por comissão já contemplada no prêmio comercial da apólice, conforme regulamentação aplicável — informação que é esclarecida com transparência ao cliente.'
        ]
      ]
    },
    'educacao-financeira': {
      slug: 'educacao-financeira',
      num: '04',
      diagramType: 'educacao',
      imagemId: 'photo-1497366216548-37526070297c',
      tituloMenu: 'Educação financeira',
      seoTitulo: 'Educação Financeira para Decisões Mais Conscientes | F4 Partners',
      seoDescricao:
        'Aprenda conceitos financeiros em linguagem clara e desenvolva autonomia para compreender custos, riscos e alternativas.',
      chapeu: 'EDUCAÇÃO FINANCEIRA APLICADA',
      titulo: 'Compreenda melhor o dinheiro. Decida com mais autonomia.',
      palavraDourada: 'autonomia.',
      subtitulo:
        'Aprenda conceitos financeiros importantes em conversas claras, práticas e adaptadas às suas dúvidas.',
      aberturaParagrafos: [
        'Você não precisa dominar o vocabulário do mercado financeiro para tomar decisões mais conscientes.',
        'A educação financeira ajuda a compreender conceitos como inflação, juros, câmbio, liquidez, custos e riscos.',
        'A F4 transforma esses assuntos em explicações práticas, para que você desenvolva mais segurança ao avaliar alternativas e conversar com profissionais do mercado.'
      ],
      secaoPontosChapeu: 'Benefícios diretos',
      secaoPontosTitulo: 'O que você desenvolve ao longo dos encontros',
      pontosPrincipais: [
        [
          'Aprender sem jargões',
          'Tradução de siglas e mecanismos do mercado financeiro para exemplos objetivos e compreensíveis.'
        ],
        [
          'Compreender conceitos do cotidiano',
          'Entendimento claro sobre poder de compra, inflação, taxas de juros, funcionamento do câmbio e liquidez.'
        ],
        [
          'Fazer perguntas melhores',
          'Repertório prático para questionar prazos, taxas embutidas e conflitos de interesse ao conversar com gerentes ou assessores.'
        ],
        [
          'Reconhecer custos e riscos',
          'Capacidade de identificar a relação entre retorno esperado, oscilação, liquidez e custos totais antes de decidir.'
        ],
        [
          'Desenvolver autonomia',
          'Mais segurança intelectual para participar ativamente das escolhas que envolvem o patrimônio da sua família.'
        ]
      ],
      secaoProcessoTitulo: 'Formato das conversas educativas',
      comoAjudamos: [
        ['Identificação das dúvidas reais', 'Partimos exatamente dos temas que você deseja compreender melhor, sem roteiros engessados.'],
        ['Encontros didáticos individuais ou familiares', 'Explicações estruturadas no seu ritmo, com espaço aberto para perguntas.'],
        ['Síntese prática para consulta', 'Material de apoio objetivo com os conceitos-chave abordados nos encontros.']
      ],
      riscosECuidados: [
        'Distinção regulatória (CVM): atividades de educação financeira destinam-se à transmissão de conhecimento técnico e conceitual, não envolvendo recomendação individualizada de títulos ou valores mobiliários.',
        'Autonomia do participante: toda decisão futura tomada pelo cliente a partir do aprendizado envolve avaliação própria e riscos inerentes ao mercado.'
      ],
      perguntas: [
        [
          'Qual a diferença entre educação financeira e consultoria de investimentos?',
          'A educação financeira ensina conceitos, funcionamento de mercados, leitura de custos e avaliação de riscos de forma didática. Já a consultoria ou análise de valores mobiliários envolve recomendação específica sobre ativos regulados e exige registro próprio perante a CVM.'
        ],
        [
          'Preciso ter conhecimento prévio de finanças?',
          'Não. Os encontros são adaptados ao seu ponto de partida, explicando cada conceito do zero com objetividade e respeito.'
        ],
        [
          'Posso participar junto com familiares?',
          'Sim. Encontros em família são uma excelente oportunidade para aproximar gerações em torno da educação patrimonial.'
        ]
      ]
    },
    sobre: {
      slug: 'sobre',
      num: '05',
      diagramType: 'sobre',
      imagemId: 'photo-1449824913935-59a10b8d2000',
      tituloMenu: 'Sobre a F4',
      seoTitulo: 'Sobre a F4 Partners | Experiência e Orientação Patrimonial',
      seoDescricao:
        'Conheça a trajetória, os valores e a abordagem da F4 Partners em educação e organização patrimonial.',
      chapeu: 'SOBRE A F4 PARTNERS',
      titulo: 'Experiência financeira construída ao longo de duas décadas. Relações guiadas por clareza e respeito.',
      palavraDourada: 'clareza',
      subtitulo:
        'A F4 Partners reúne experiência de mercado e uma forma próxima de orientar pessoas e famílias.',
      aberturaParagrafos: [
        'A F4 Partners reúne experiência de mercado e uma forma próxima de orientar pessoas e famílias.',
        'Ao longo de 20 anos de trajetória, acompanhamos diferentes cenários econômicos e aprendemos que decisões patrimoniais importantes exigem mais do que informação: exigem compreensão, prudência e confiança.',
        'Nosso compromisso é explicar com clareza, respeitar a autonomia de cada cliente e construir relações baseadas em transparência.'
      ],
      secaoPontosChapeu: 'Origem e princípios',
      secaoPontosTitulo: 'Os compromissos que orientam nossa atuação',
      pontosPrincipais: [
        [
          'Origem da F4 Partners',
          'Criada a partir da percepção prática de que muitas famílias construíram patrimônio relevante, mas recebiam explicações apressadas ou repletas de jargões na hora de avaliar alternativas internacionais e de organização.'
        ],
        [
          'Compreensão acima da pressa',
          'Nenhum movimento patrimonial precisa ser decidido por impulso. Priorizamos o entendimento completo de mecanismos, custos e riscos antes de qualquer passo.'
        ],
        [
          'Respeito à autonomia do titular',
          'Não substituímos a vontade do cliente nem movimentamos recursos em seu lugar. Fortalecemos sua capacidade de decidir com consciência.'
        ],
        [
          'Transparência sobre escopo, vínculos e remuneração',
          'Informamos com clareza onde começa e onde termina nossa atuação educativa e organizacional, como somos remunerados em cada serviço e quando uma demanda requer profissional habilitado específico.'
        ]
      ],
      secaoProcessoTitulo: 'Governança no relacionamento com o cliente',
      comoAjudamos: [
        ['Conversa inicial sem pressão comercial', 'Espaço gratuito de 20 minutos para apresentação mútua, escuta de dúvidas e verificação de aderência.'],
        ['Definição clara de escopo e condições', 'Apresentação transparente do formato de trabalho, limites regulatórios e remuneração aplicável antes de iniciar.'],
        ['Diálogo colaborativo com seus assessores', 'Atuação respeitosa ao lado de contadores, advogados e demais profissionais de confiança da família.']
      ],
      riscosECuidados: [
        'Limites regulatórios e transparência: a F4 Partners atua em orientação patrimonial e educação financeira nos limites do escopo contratado, sem custodiar valores de clientes nem prometer resultados financeiros.'
      ],
      perguntas: [
        [
          'Como funciona a remuneração e eventuais vínculos da F4 Partners?',
          'Em programas de educação e orientação patrimonial, a remuneração ocorre conforme proposta apresentada previamente ao cliente. Quando uma demanda envolver serviços regulados intermediados por parceiros ou corretores habilitados, os vínculos institucionais e a forma de remuneração são informados antes de qualquer contratação.'
        ],
        [
          'Como agendar uma conversa inicial com a equipe da F4?',
          'Você pode solicitar um horário diretamente na página Agendar conversa ou entrar em contato pelo WhatsApp para alinhar o melhor período.'
        ]
      ]
    },
    banker: {
      slug: 'banker',
      num: 'B1',
      diagramType: 'institucional',
      imagemId: 'photo-1477959858617-67f85cf4f1df',
      tituloMenu: 'Relacionamento Institucional',
      seoTitulo: 'Relacionamento Institucional para Profissionais | F4 Partners',
      seoDescricao:
        'Informações institucionais para profissionais do mercado interessados em conhecer a abordagem educativa da F4 Partners.',
      chapeu: 'RELACIONAMENTO INSTITUCIONAL',
      titulo: 'Diálogo institucional para profissionais que valorizam clareza, ética e visão de longo prazo.',
      palavraDourada: 'ética',
      subtitulo:
        'Espaço destinado a profissionais de relacionamento que desejam conhecer nossa metodologia educativa, padrões de governança e limites de atuação.',
      aberturaParagrafos: [
        'Mantemos diálogo aberto com profissionais que compartilham do compromisso com explicações transparentes, respeito à autonomia do cliente e observância rigorosa às normas aplicáveis.'
      ],
      pontosPrincipais: [
        ['Metodologia educativa estruturada', 'Processos claros de comunicação de custos, riscos e limites operacionais.'],
        ['Experiência sênior', 'Duas décadas de vivência prática no acompanhamento de famílias e empresários.'],
        ['Conformidade e transparência', 'Alinhamento formal sobre escopo regulatório, vínculos e responsabilidades de cada parte.']
      ],
      comoAjudamos: [
        ['Reunião institucional', 'Apresentação mútua de trajetória, habilitações profissionais e princípios de atuação.'],
        ['Alinhamento formal de escopo', 'Verificação jurídica e operacional das possibilidades de cooperação dentro das normas vigentes.']
      ],
      riscosECuidados: [
        'Página de caráter exclusivamente institucional voltada a profissionais. Qualquer parceria depende de validação prévia de habilitações e conformidade regulatória.'
      ],
      perguntas: [],
      foraDoMenu: true
    },
    'metodo-alianca': {
      slug: 'metodo-alianca',
      num: 'B2',
      diagramType: 'educacao',
      imagemId: 'photo-1486406146926-c627a92ad1ab',
      tituloMenu: 'Método Aliança',
      seoTitulo: 'Método Aliança — Formação em Comunicação Patrimonial | F4 Partners',
      seoDescricao:
        'Conheça o Método Aliança de formação em atendimento humano e comunicação financeira clara.',
      chapeu: 'FORMAÇÃO PROFISSIONAL F4',
      titulo: 'Método Aliança: formação para um atendimento patrimonial claro e centrado na pessoa.',
      palavraDourada: 'Aliança:',
      subtitulo:
        'Programa formativo voltado ao desenvolvimento da escuta ativa, postura ética e explicação acessível de conceitos financeiros e riscos.',
      aberturaParagrafos: [
        'O Método Aliança reúne boas práticas de comunicação e organização de atendimento para profissionais que desejam explicar temas patrimoniais sem jargões e sem pressão comercial.'
      ],
      pontosPrincipais: [
        ['Didática acessível', 'Como estruturar explicações compreensíveis que preservem a autonomia de decisão do cliente.'],
        ['Relacionamento de longo prazo', 'Postura prudente e transparente na construção de confiança ao longo do tempo.'],
        ['Boas práticas de conformidade', 'Atenção permanente aos limites regulatórios entre educação e atividades privativas.']
      ],
      comoAjudamos: [
        ['Informações sobre turmas', 'Entre em contato para consultar o calendário e o formato dos encontros formativos.']
      ],
      riscosECuidados: [
        'Programa de capacitação de natureza estritamente educacional; não confere habilitação regulatória nem constitui promessa de resultados comerciais.'
      ],
      perguntas: [],
      foraDoMenu: true
    },
    cursos: {
      slug: 'cursos',
      num: 'B3',
      diagramType: 'educacao',
      imagemId: 'photo-1497366216548-37526070297c',
      tituloMenu: 'Trilhas Educacionais',
      seoTitulo: 'Trilhas de Educação Financeira | F4 Partners',
      seoDescricao:
        'Módulos educativos sobre conceitos financeiros, organização patrimonial e leitura de riscos.',
      chapeu: 'TRILHAS EDUCACIONAIS F4',
      titulo: 'Trilhas educacionais para compreender conceitos financeiros com clareza.',
      palavraDourada: 'clareza.',
      subtitulo:
        'Módulos didáticos sobre organização patrimonial, funcionamento do câmbio e leitura consciente de custos e riscos.',
      aberturaParagrafos: [
        'Nossas trilhas organizam conceitos fundamentais em etapas progressivas, permitindo que você estude no seu tempo e formule perguntas mais conscientes.'
      ],
      pontosPrincipais: [
        ['Conteúdo progressivo', 'Módulos diretos, sem excesso de termos técnicos.'],
        ['Foco em compreensão de riscos', 'Leitura equilibrada de custos, liquidez e oscilações.'],
        ['Espaço para esclarecimento de dúvidas', 'Apoio didático para consolidar o entendimento dos conceitos.']
      ],
      comoAjudamos: [
        ['Consulta de disponibilidade', 'Agende uma conversa ou fale pelo WhatsApp para conhecer os módulos atuais.']
      ],
      riscosECuidados: [
        'Conteúdo exclusivamente educativo e informativo, sem recomendação de investimento nem promessa de retorno.'
      ],
      perguntas: [],
      foraDoMenu: true
    }
  }
};
