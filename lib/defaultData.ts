export type SocioItem = {
  nome: string;
  cargo: string;
  fotoUrl: string;
  resumo: string;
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
  imagemId: string;
  tituloMenu: string;
  seoTitulo: string;
  seoDescricao: string;
  chapeu: string;
  titulo: string;
  palavraDourada?: string;
  subtitulo: string;
  pontosPrincipais: [string, string][];
  comoAjudamos: [string, string][];
  riscosECuidados: string[];
  perguntas: [string, string][];
  foraDoMenu?: boolean;
};

export type SiteData = {
  config: {
    nomeEmpresa: string;
    whatsappNumero: string;
    whatsappMensagem: string;
    textoBotaoWhatsapp: string;
    linkAgendaExterna: string;
    linkAreaCliente: string;
    emailRecebimentoWeb3Forms: string;
    googleAnalyticsId: string;
    avisoRiscosFixo: string;
  };
  home: {
    bloco1ProblemaTitulo: string;
    bloco1ProblemaTexto: string;
    heroChapeu: string;
    heroTitulo: string;
    heroSubtitulo: string;
    teseFrase: string;
    passo1Titulo: string;
    passo1Texto: string;
    passo2Titulo: string;
    passo2Texto: string;
    passo3Titulo: string;
    passo3Texto: string;
    fraseApoioPassos: string;
    paraQuemETitulo: string;
    paraQuemEItens: string[];
    paraQuemNaoETitulo: string;
    paraQuemNaoEItens: string[];
    provaTitulo: string;
    provaSubtitulo: string;
    videoTitulo: string;
    videoEmbedUrl: string;
    socios: SocioItem[];
    exibirPremioExness: boolean;
    premioExnessTitulo: string;
    premioExnessTexto: string;
    premioExnessComprovanteUrl: string;
    depoimentos: DepoimentoItem[];
    chamadaFinalTitulo: string;
    chamadaFinalTexto: string;
    faixaServicosTitulo: string;
    faixaServicosSubtitulo: string;
    faixaServicos: {
      slug: string;
      num: string;
      imagemId: string;
      titulo: string;
      descricao: string;
    }[];
  };
  paginas: Record<string, PaginaConteudo>;
};

export const unsplashImg = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=75`;

export const DEFAULT_SITE_DATA: SiteData = {
  config: {
    nomeEmpresa: 'F4 Partners',
    whatsappNumero: '5511999999999',
    whatsappMensagem:
      'Olá! Vim pelo site da F4 Partners e gostaria de agendar a conversa gratuita de 20 minutos.',
    textoBotaoWhatsapp: 'Conversar no WhatsApp (20 min, sem custo)',
    linkAgendaExterna: '',
    linkAreaCliente: 'https://globallinkcapital.com.br',
    emailRecebimentoWeb3Forms: '',
    googleAnalyticsId: '',
    avisoRiscosFixo:
      'A F4 tem caráter educacional e não garante resultados. Ativos digitais e produtos de investimento envolvem riscos, incluindo perda parcial ou total do valor investido. A decisão é sempre do cliente.'
  },
  home: {
    bloco1ProblemaTitulo: 'Seu patrimônio está todo em real?',
    bloco1ProblemaTexto:
      'Muita gente que construiu um patrimônio ao longo de décadas se preocupa com a desvalorização da nossa moeda e com a instabilidade do Brasil, mas não sabe por onde começar com clareza, calma e segurança operacional.',
    heroChapeu: 'ORIENTAÇÃO EDUCACIONAL · 20 ANOS DE MERCADO FINANCEIRO',
    heroTitulo: 'Seu patrimônio não precisa depender só do real.',
    heroSubtitulo:
      'Orientação educacional, com 20 anos de mercado financeiro, para diversificar em dólar com clareza sobre os riscos. Explicação passo a passo, em português claro — a decisão é sempre sua.',
    teseFrase:
      'Construir levou uma vida inteira. Entender como diversificar em outra moeda deve ser simples, transparente e sempre sob o controle do seu próprio CPF.',
    passo1Titulo: 'Conversa e educação',
    passo1Texto:
      'Ouvimos o seu momento em uma conversa tranquila e explicamos, sem palavras complicadas, como funciona ter uma parte do patrimônio em dólar, quais são os custos e quais são os riscos reais.',
    passo2Titulo: 'Você abre suas contas, com nossa orientação em cada etapa',
    passo2Texto:
      'Mostramos o passo a passo na tela para que você mesmo abra suas contas, sempre exclusivamente no seu nome, com suas próprias senhas e sob o seu total controle.',
    passo3Titulo: 'Envio do dinheiro e uso do cartão, com nosso acompanhamento',
    passo3Texto:
      'Caminhamos ao seu lado para tirar todas as dúvidas práticas na hora de enviar recursos pelos canais oficiais e utilizar o cartão internacional em compras ou viagens.',
    fraseApoioPassos: 'A decisão é sempre sua.',
    paraQuemETitulo: 'Para quem é',
    paraQuemEItens: [
      'Tem patrimônio concentrado em real e quer entender, com calma e passo a passo, como diversificar uma parte em dólar.',
      'Valoriza atendimento humano, letras claras e explicação direta, com quem soma 20 anos de vivência no mercado financeiro.',
      'Faz questão de manter a titularidade das próprias contas, compreender os riscos e participar de cada decisão.'
    ],
    paraQuemNaoETitulo: 'Para quem não é',
    paraQuemNaoEItens: [
      'Busca ganho rápido, atalhos ou promessas de lucro fácil.',
      'Não aceita oscilações naturais de câmbio e de mercado ao longo do tempo.',
      'Não quer participar das decisões nem compreender onde está colocando o próprio dinheiro.'
    ],
    provaTitulo: 'Quem caminha ao seu lado em cada etapa',
    provaSubtitulo:
      'Duas décadas de trajetória real no mercado financeiro dedicadas a traduzir escolhas patrimoniais importantes para uma linguagem humana, clara e responsável.',
    videoTitulo: 'Uma palavra direta dos sócios para você',
    videoEmbedUrl: '',
    socios: [
      {
        nome: 'Leandro — Sócio Diretor',
        cargo: '20 anos de trajetória no mercado financeiro',
        fotoUrl: '',
        resumo:
          'Duas décadas acompanhando famílias e empresários brasileiros em diferentes ciclos econômicos, com foco em educação patrimonial, serenidade na tomada de decisão e transparência sobre riscos.'
      },
      {
        nome: 'Diretoria e Sócios — F4 Partners',
        cargo: 'Orientação educacional e acompanhamento próximo',
        fotoUrl: '',
        resumo:
          'Equipe sênior dedicada a explicar cada etapa operacional com paciência, clareza de custos e respeito absoluto ao ritmo e à autonomia de cada cliente.'
      }
    ],
    exibirPremioExness: false,
    premioExnessTitulo: "Reconhecimento Exness Connect '26",
    premioExnessTexto:
      'Participação e reconhecimento internacional no encontro Exness Connect 2026.',
    premioExnessComprovanteUrl: '',
    depoimentos: [
      {
        nome: 'Espaço reservado para relato autorizado',
        cidadeOuPerfil: 'Publicado somente mediante autorização assinada por escrito',
        texto:
          'Os depoimentos reais de clientes serão exibidos nesta seção após revisão jurídica e autorização formal por escrito.',
        autorizadoPorEscrito: false
      }
    ],
    chamadaFinalTitulo: 'Vamos conversar com calma por 20 minutos?',
    chamadaFinalTexto:
      'Sem custo, sem compromisso e sem siglas difíceis. Você tira suas dúvidas direto com quem tem 20 anos de mercado e decide no seu tempo.',
    faixaServicosTitulo: 'A F4 também ajuda com',
    faixaServicosSubtitulo:
      'Além da diversificação em dólar, apoiamos a organização completa da sua família em frentes complementares:',
    faixaServicos: [
      {
        slug: 'planejamento-patrimonial',
        num: '01',
        imagemId: 'photo-1486406146926-c627a92ad1ab',
        titulo: 'Planejamento patrimonial',
        descricao: 'Organizar o que você tem e pensar no que deixar para a família.'
      },
      {
        slug: 'consorcio',
        num: '02',
        imagemId: 'photo-1477959858617-67f85cf4f1df',
        titulo: 'Consórcio',
        descricao: 'Uma forma planejada de conquistar um bem, com as regras explicadas.'
      },
      {
        slug: 'seguros',
        num: '03',
        imagemId: 'photo-1480714378408-67cf0d13bc1b',
        titulo: 'Seguros',
        descricao: 'Proteção para você e para quem depende de você.'
      },
      {
        slug: 'educacao-financeira',
        num: '04',
        imagemId: 'photo-1497366216548-37526070297c',
        titulo: 'Educação financeira',
        descricao: 'Aprender com calma, no seu ritmo, a tomar decisões melhores.'
      }
    ]
  },
  paginas: {
    dolarizacao: {
      slug: 'dolarizacao',
      num: '00',
      imagemId: 'photo-1449824913935-59a10b8d2000',
      tituloMenu: 'Dolarização',
      seoTitulo: 'Dolarização Patrimonial: Como Funciona e Riscos | F4 Partners',
      seoDescricao:
        'Entenda em linguagem simples o que significa diversificar parte do patrimônio em dólar, como funciona o passo a passo e quais são os riscos.',
      chapeu: 'ORIENTAÇÃO EDUCACIONAL EM MOEDA FORTE',
      titulo: 'Como funciona a diversificação em dólar — com clareza sobre os riscos',
      palavraDourada: 'dólar',
      subtitulo:
        'Ter uma parte do patrimônio ligada ao dólar ajuda a não depender apenas da economia brasileira, mas exige compreensão clara sobre oscilações cambiais, regras fiscais e custos.',
      pontosPrincipais: [
        [
          'Por que olhar além do real',
          'Medicamentos, tecnologia, viagens e grande parte dos bens que consumimos acompanham o dólar. Conhecer alternativas em moeda estrangeira permite equilibrar o patrimônio construído ao longo da vida.'
        ],
        [
          'Contas sempre no seu próprio CPF',
          'A F4 jamais recebe nem movimenta valores da sua conta. Você aprende a abrir e operar contas diretamente em seu nome, mantendo 100% do controle e das senhas.'
        ],
        [
          'Acompanhamento humano em cada etapa',
          'Explicamos tudo sem pressa: documentação, envio por câmbio oficial autorizado pelo Banco Central, uso prático do cartão e organização dos comprovantes para o Imposto de Renda.'
        ],
        [
          'Clareza de custos antes de começar',
          'Mostramos antecipadamente como funcionam spreads cambiais, tarifas operacionais e impostos (como IOF e declaração anual) para que não haja surpresas.'
        ],
        [
          'Visão de longo prazo e serenidade',
          'Diversificar em moeda forte não é aposta de curto prazo: é uma decisão estrutural pensada com calma, respeitando sua reserva de liquidez no Brasil.'
        ],
        [
          'Liberdade total de decisão',
          'Nosso papel é estritamente educativo. A escolha de abrir conta, definir valores, enviar recursos ou interromper qualquer etapa é sempre sua.'
        ]
      ],
      comoAjudamos: [
        [
          'Conversa inicial gratuita (20 min)',
          'Ouvimos suas dúvidas e entendemos o seu momento, sem pedir dados sensíveis e sem pressão comercial.'
        ],
        [
          'Encontros de educação prática',
          'Apresentamos os conceitos essenciais, os riscos envolvidos e o funcionamento das plataformas e cartões.'
        ],
        [
          'Orientação na abertura das contas',
          'Acompanhamos você passo a passo enquanto você mesmo realiza o cadastro em seu próprio nome.'
        ],
        [
          'Suporte no envio e uso do cartão',
          'Esclarecemos dúvidas operacionais na primeira remessa e nas configurações de segurança do cartão.'
        ]
      ],
      riscosECuidados: [
        'Oscilação cambial: a cotação do dólar varia diariamente para cima e para baixo. Em períodos de valorização do real, o saldo convertido em reais pode apresentar redução.',
        'Riscos de mercado e de ativos: produtos financeiros e ativos digitais envolvem riscos próprios de oscilação e contraparte, podendo resultar em perda parcial ou total do valor investido.',
        'Conformidade cambial e tributária: todo envio ao exterior deve ocorrer exclusivamente por instituições autorizadas pelo Banco Central do Brasil e ser devidamente declarado à Receita Federal.',
        'Caráter estritamente educacional: a F4 Partners não garante resultados e não realiza gestão discricionária dos seus recursos. A decisão final é sempre do cliente.'
      ],
      perguntas: [
        [
          'Ter conta e patrimônio em dólar no exterior é permitido por lei?',
          'Sim, é perfeitamente legal para qualquer cidadão brasileiro, desde que as remessas sejam feitas por canais bancários/cambiais oficiais autorizados pelo Banco Central e declaradas anualmente no Imposto de Renda (e à declaração CBE do Banco Central quando aplicável).'
        ],
        [
          'A F4 pede minha senha ou movimenta o dinheiro por mim?',
          'Jamais. Você nunca entrega dinheiro à F4 nem compartilha senhas. Nosso trabalho é ensinar e acompanhar você para que opere com total segurança em seu próprio nome.'
        ],
        [
          'Existe promessa de ganho certo ao colocar parte em dólar?',
          'Não. Nenhuma moeda ou ativo financeiro oferece retorno certo. O dólar oscila e produtos de investimento possuem riscos — por isso explicamos cada cenário antes de você decidir.'
        ],
        [
          'Preciso saber inglês ou ser especialista em tecnologia?',
          'Não. Nossa orientação foi desenhada justamente para explicar cada tela em português claro, no seu ritmo e com toda a calma necessária.'
        ]
      ]
    },
    'planejamento-patrimonial': {
      slug: 'planejamento-patrimonial',
      num: '01',
      imagemId: 'photo-1486406146926-c627a92ad1ab',
      tituloMenu: 'Planejamento patrimonial',
      seoTitulo: 'Planejamento Patrimonial para a Família | F4 Partners',
      seoDescricao:
        'Organize o que você construiu ao longo da vida e prepare com calma o futuro da sua família.',
      chapeu: 'ORGANIZAÇÃO E LEGADO FAMILIAR',
      titulo: 'Organizar o que você tem e pensar no que deixar para a família',
      palavraDourada: 'família',
      subtitulo:
        'Uma visão clara e consolidada sobre seus bens, sua reserva de tranquilidade e a preparação para as próximas gerações, em harmonia com seus advogados e contadores.',
      pontosPrincipais: [
        [
          'Retrato organizado do patrimônio',
          'Ajudamos a reunir em um quadro limpo e compreensível tudo o que a família construiu: imóveis, reservas líquidas, aplicações e compromissos.'
        ],
        [
          'Liquidez para viver com tranquilidade',
          'Avaliamos a importância de manter reservas de acesso rápido para saúde, lazer e imprevistos na maturidade.'
        ],
        [
          'Preparação para filhos e netos',
          'Organizamos os pontos financeiros essenciais sobre sucessão para que você converse de forma objetiva com o advogado e o contador da família.'
        ]
      ],
      comoAjudamos: [
        ['Escuta dos objetivos da família', 'Conversamos sobre seu padrão de vida atual, planos para os próximos anos e cuidado com os herdeiros.'],
        ['Organização visual das informações', 'Estruturamos um panorama claro, sem planilhas confusas, facilitando o diálogo em família.'],
        ['Alinhamento com seus assessores legais', 'Respeitamos e apoiamos o trabalho técnico do seu advogado e do seu contador de confiança.']
      ],
      riscosECuidados: [
        'Atos jurídicos, societários, fiscais e testamentários são privativos de advogados e contadores habilitados; a atuação educativa da F4 não substitui parecer jurídico ou contábil.',
        'Alterações na legislação tributária e sucessória podem modificar regras e custos ao longo do tempo.'
      ],
      perguntas: [
        [
          'Preciso informar senhas ou números de contas bancárias?',
          'Nunca. Trabalhamos apenas com conversas estratégicas e organização das informações gerais que você desejar estruturar.'
        ],
        [
          'Meus filhos podem participar das reuniões?',
          'Sim. Quando faz sentido para os pais, incluir a família ajuda a criar alinhamento e responsabilidade entre as gerações.'
        ]
      ]
    },
    consorcio: {
      slug: 'consorcio',
      num: '02',
      imagemId: 'photo-1477959858617-67f85cf4f1df',
      tituloMenu: 'Consórcio',
      seoTitulo: 'Consórcio Planejado: Regras Explicadas com Clareza | F4 Partners',
      seoDescricao:
        'Entenda como funciona o consórcio para aquisição planejada de bens, taxas de administração, lances e prazos.',
      chapeu: 'AQUISIÇÃO PLANEJADA',
      titulo: 'Uma forma planejada de conquistar um bem, com as regras explicadas',
      palavraDourada: 'planejada',
      subtitulo:
        'Antes de aderir a qualquer grupo de consórcio, você merece enxergar com total transparência as taxas totais, os índices de reajuste e as regras reais de contemplação.',
      pontosPrincipais: [
        [
          'Regras explicadas linha por linha',
          'Detalhamos taxa de administração, fundo de reserva, seguro opcional e índice anual de atualização da carta e das parcelas.'
        ],
        [
          'Respeito ao seu fluxo mensal',
          'Avaliamos se a parcela cabe com conforto no orçamento, sem pressionar sua reserva de segurança.'
        ],
        [
          'Administradoras fiscalizadas',
          'Analisamos exclusivamente grupos geridos por administradoras autorizadas e supervisionadas pelo Banco Central do Brasil.'
        ]
      ],
      comoAjudamos: [
        ['Análise de prazo e objetivo', 'Verificamos se o seu projeto comporta o tempo natural de um grupo de consórcio sem urgência imediata.'],
        ['Comparação transparente de custos', 'Colocamos na ponta do lápis todas as taxas e regras contratuais antes de qualquer assinatura.'],
        ['Orientação em assembleias e lances', 'Explicamos o funcionamento histórico do grupo, modalidades de lance e etapas de faturamento do bem.']
      ],
      riscosECuidados: [
        'Sem data fixa de contemplação: em nenhum consórcio existe promessa de data certa para contemplação, seja por sorteio ou por oferta de lance.',
        'Correção periódica das parcelas: o crédito e as prestações sofrem reajuste anual pelo índice previsto em contrato (como INCC ou IPCA) para preservar o poder de compra do grupo.',
        'Regras de cancelamento: a desistência antecipada segue as condições contratuais e legais de restituição e eventuais redutores previstos na Lei dos Consórcios.'
      ],
      perguntas: [
        [
          'Existe promessa de ser contemplado nos primeiros meses?',
          'Não. Desconfie de qualquer promessa de data marcada. A contemplação ocorre apenas por sorteio oficial ou pelo maior lance vencedor conforme regras e saldo da assembleia.'
        ],
        [
          'Quais custos existem se o consórcio não cobra juros?',
          'Embora não haja juros remuneratórios, incidem taxa de administração diluída no prazo, fundo de reserva (quando previsto) e a atualização monetária anual da carta.'
        ]
      ]
    },
    seguros: {
      slug: 'seguros',
      num: '03',
      imagemId: 'photo-1480714378408-67cf0d13bc1b',
      tituloMenu: 'Seguros',
      seoTitulo: 'Seguros e Proteção Familiar | F4 Partners',
      seoDescricao:
        'Proteção financeira para você e para quem depende de você, com explicação clara de coberturas, prazos e carências.',
      chapeu: 'AMPARO E TRANQUILIDADE FAMILIAR',
      titulo: 'Proteção para você e para quem depende de você',
      palavraDourada: 'Proteção',
      subtitulo:
        'O seguro certo protege a dignidade da família e oferece liquidez rápida em momentos delicados — desde que cada cobertura, carência e exclusão seja compreendida com clareza.',
      pontosPrincipais: [
        [
          'Liquidez imediata para a família',
          'Recursos que amparam cônjuge e filhos rapidamente para despesas essenciais e custeio sucessório, sem depender do término de inventário.'
        ],
        [
          'Tradução completa da apólice',
          'Lemos junto com você coberturas em vida, invalidez, doenças graves, franquias, prazos de carência e riscos excluídos.'
        ],
        [
          'Dimensionamento sob medida',
          'Nem cobertura de menos que deixe a família desprotegida, nem custo excessivo fora da necessidade real do seu momento de vida.'
        ]
      ],
      comoAjudamos: [
        ['Estudo da necessidade de proteção', 'Mapeamos quem depende financeiramente de você e qual reserva traria verdadeira paz à família.'],
        ['Cotação em seguradoras reguladas', 'Comparamos opções sólidas devidamente registradas na SUSEP, por meio de corretagem habilitada.'],
        ['Revisão cuidadosa antes da adesão', 'Apoiamos o preenchimento fiel da declaração pessoal de saúde e a conferência das condições gerais.']
      ],
      riscosECuidados: [
        'Carências e riscos excluídos: toda apólice possui prazos de carência, limites etários e situações excluídas que devem ser lidos integralmente antes da contratação.',
        'Exatidão na declaração de saúde: informar dados médicos verdadeiros e completos é indispensável para preservar o direito da família à indenização.',
        'A intermediação de seguros segue estritamente a regulamentação da SUSEP e atuação de corretor habilitado.'
      ],
      perguntas: [
        [
          'Tenho cerca de 60 anos ou mais. Ainda consigo contratar proteção?',
          'Existem produtos específicos para diferentes faixas etárias e perfis de saúde. Cada seguradora aplica critérios próprios de aceitação médica, limites de capital e enquadramento tarifário.'
        ],
        [
          'O seguro de vida entra em inventário?',
          'Pela legislação brasileira (Art. 794 do Código Civil), o capital estipulado no seguro de vida não está sujeito às dívidas do segurado nem se considera herança para todos os efeitos de direito, sendo pago diretamente aos beneficiários indicados.'
        ]
      ]
    },
    'educacao-financeira': {
      slug: 'educacao-financeira',
      num: '04',
      imagemId: 'photo-1497366216548-37526070297c',
      tituloMenu: 'Educação financeira',
      seoTitulo: 'Educação Financeira no Seu Ritmo | F4 Partners',
      seoDescricao:
        'Aprenda com calma e em português simples a entender cenários, custos e riscos para tomar decisões melhores.',
      chapeu: 'CONHECIMENTO CLARO E SEM PRESSA',
      titulo: 'Aprender com calma, no seu ritmo, a tomar decisões melhores',
      palavraDourada: 'calma,',
      subtitulo:
        'Você não precisa decorar jargões em inglês nem acompanhar telas piscando para compreender o que acontece com o seu dinheiro e conversar de igual para igual com qualquer gerente.',
      pontosPrincipais: [
        [
          'Português direto e respeitoso',
          'Explicamos inflação, taxas de juros, câmbio, custos embutidos e diversificação com exemplos concretos da vida real.'
        ],
        [
          'Senso crítico para decidir sozinho',
          'Você aprende quais perguntas fazer antes de aceitar qualquer produto financeiro oferecido no mercado.'
        ],
        [
          'Encontros individuais ou com a família',
          'Sessões tranquilas adaptadas exatamente às suas dúvidas, podendo incluir cônjuge e filhos.'
        ]
      ],
      comoAjudamos: [
        ['Mapeamento das suas dúvidas', 'Ouvimos quais temas hoje geram insegurança ou parecem confusos no seu dia a dia financeiro.'],
        ['Conversas didáticas sob medida', 'Encontros objetivos e sem pressa, focados no entendimento prático dos conceitos e riscos.'],
        ['Resumos claros para consulta', 'Materiais síntese em letra grande e linguagem limpa para você revisar sempre que quiser.']
      ],
      riscosECuidados: [
        'As sessões possuem natureza estritamente educativa e didática, não constituindo análise ou recomendação individualizada de valores mobiliários.',
        'Todo produto financeiro envolve riscos, cabendo sempre ao cliente a decisão final sobre suas escolhas.'
      ],
      perguntas: [
        [
          'Não tenho facilidade com aplicativos. Vou conseguir acompanhar?',
          'Com toda certeza. Nosso método foi pensado justamente para ir passo a passo, repetindo quantas vezes for preciso e com total paciência.'
        ],
        [
          'Qual a duração da primeira conversa?',
          'A conversa inicial dura cerca de 20 minutos, é totalmente gratuita e serve para você conhecer nossa didática com calma.'
        ]
      ]
    },
    sobre: {
      slug: 'sobre',
      num: '05',
      imagemId: 'photo-1449824913935-59a10b8d2000',
      tituloMenu: 'Sobre nós',
      seoTitulo: 'Sobre Nós: Sócios e 20 Anos de Trajetória | F4 Partners',
      seoDescricao:
        'Conheça os sócios, os princípios e os 20 anos de trajetória no mercado financeiro da F4 Partners.',
      chapeu: 'QUEM SOMOS · 20 ANOS DE TRAJETÓRIA',
      titulo: 'Duas décadas de mercado financeiro a serviço da clareza e da sua autonomia',
      palavraDourada: 'clareza',
      subtitulo:
        'A F4 Partners une experiência sênior de mercado com atendimento próximo e humano — para que pessoas que construíram patrimônio em real possam diversificar entendendo cada passo e cada risco.',
      pontosPrincipais: [
        [
          'Clareza antes de qualquer passo',
          'Defendemos uma regra simples: ninguém deve colocar o patrimônio de uma vida inteira em algo cujos custos e riscos não tenham sido explicados em português claro.'
        ],
        [
          '20 anos de vivência real',
          'Atravessamos diferentes ciclos econômicos no Brasil e no mundo, trazendo maturidade, prudência e visão de longo prazo para cada conversa.'
        ],
        [
          'Autonomia inegociável do cliente',
          'Orientamos, educamos e acompanhamos de perto, mas as contas são sempre suas e a palavra final sobre o seu patrimônio pertence exclusivamente a você.'
        ]
      ],
      comoAjudamos: [
        ['Escuta atenta e sem pressa', 'Cada família tem uma história, um ritmo e um nível de conforto com oscilações que precisam ser respeitados.'],
        ['Transparência documental', 'Antes de qualquer contratação, explicamos por escrito o escopo educativo, os riscos e a forma de remuneração aplicável.'],
        ['Harmonia com seus profissionais', 'Dialogamos com respeito junto ao advogado e ao contador de confiança da sua família.']
      ],
      riscosECuidados: [
        'A F4 tem caráter educacional e não garante resultados. Ativos digitais e produtos de investimento envolvem riscos, incluindo perda parcial ou total do valor investido. A decisão é sempre do cliente.'
      ],
      perguntas: [
        [
          'Como agendar uma primeira conversa com os sócios ou equipe?',
          'Basta clicar no botão "Conversar no WhatsApp (20 min, sem custo)" ou escolher seu melhor período na página Agendar conversa.'
        ]
      ]
    },
    banker: {
      slug: 'banker',
      num: 'B1',
      imagemId: 'photo-1477959858617-67f85cf4f1df',
      tituloMenu: 'Parceria Institucional (Banker)',
      seoTitulo: 'Programa Institucional para Profissionais | F4 Partners',
      seoDescricao:
        'Página dedicada a profissionais do setor interessados em conhecer a atuação institucional da F4 Partners.',
      chapeu: 'ÁREA INSTITUCIONAL · PROFISSIONAIS',
      titulo: 'Atuação conjunta para profissionais que valorizam ética e visão de longo prazo',
      palavraDourada: 'ética',
      subtitulo:
        'Ambiente dedicado a profissionais de relacionamento que desejam conhecer nossa estrutura educativa, governança de atendimento e padrões de conformidade.',
      pontosPrincipais: [
        ['Metodologia educativa estruturada', 'Roteiros claros de apresentação, comunicação transparente de riscos e respeito ao perfil de cada família.'],
        ['Retaguarda sênior de 20 anos', 'Apoio técnico da diretoria em reuniões e esclarecimento de dúvidas operacionais.'],
        ['Rigor em conformidade', 'Observância estrita às diretrizes jurídicas e regulatórias em toda comunicação institucional.']
      ],
      comoAjudamos: [
        ['Conversa institucional reservada', 'Apresentação mútua de trajetória profissional, certificações e princípios de trabalho.'],
        ['Alinhamento jurídico e operacional', 'Detalhamento formal de escopo, regras de conduta e documentação exigida.'],
        ['Capacitação contínua', 'Integração às trilhas formativas internas e ao Método Aliança.']
      ],
      riscosECuidados: [
        'Página destinada exclusivamente ao relacionamento institucional com profissionais do setor. Condições e requisitos regulatórios são tratados em reunião privada.'
      ],
      perguntas: [],
      foraDoMenu: true
    },
    'metodo-alianca': {
      slug: 'metodo-alianca',
      num: 'B2',
      imagemId: 'photo-1486406146926-c627a92ad1ab',
      tituloMenu: 'Método Aliança',
      seoTitulo: 'Método Aliança — Formação Consultiva | F4 Partners',
      seoDescricao:
        'Conheça o Método Aliança de formação profissional e comunicação clara da F4 Partners.',
      chapeu: 'FORMAÇÃO PROFISSIONAL F4',
      titulo: 'Método Aliança: excelência no acompanhamento humano e comunicação sem jargões',
      palavraDourada: 'Aliança:',
      subtitulo:
        'Programa formativo voltado ao desenvolvimento da escuta ativa, postura ética e tradução clara de conceitos patrimoniais e de risco.',
      pontosPrincipais: [
        ['Didática centrada na pessoa', 'Como conduzir reuniões claras para que o cliente compreenda cenários e decida com verdadeira autonomia.'],
        ['Relacionamento de longo prazo', 'Construção de confiança sólida com famílias e empresários ao longo das gerações.'],
        ['Estudos de casos práticos', 'Simulações de atendimento, checklists de transparência e boas práticas de conformidade.']
      ],
      comoAjudamos: [
        ['Informações sobre próximas turmas', 'Entre em contato pelo WhatsApp para consultar o calendário e os pré-requisitos do programa.']
      ],
      riscosECuidados: [
        'Programa de capacitação profissional de finalidade exclusivamente educacional; não constitui promessa de ganhos comerciais ou resultados financeiros.'
      ],
      perguntas: [],
      foraDoMenu: true
    },
    cursos: {
      slug: 'cursos',
      num: 'B3',
      imagemId: 'photo-1497366216548-37526070297c',
      tituloMenu: 'Cursos F4',
      seoTitulo: 'Cursos e Trilhas Educacionais | F4 Partners',
      seoDescricao:
        'Trilhas educacionais da F4 Partners sobre organização patrimonial, diversificação em dólar e leitura de riscos.',
      chapeu: 'TRILHAS EDUCACIONAIS F4',
      titulo: 'Cursos F4: aprendizado estruturado para cuidar melhor do seu patrimônio',
      palavraDourada: 'aprendizado',
      subtitulo:
        'Módulos didáticos em linguagem acessível sobre organização financeira familiar, funcionamento do dólar e avaliação consciente de riscos.',
      pontosPrincipais: [
        ['Passo a passo do zero', 'Aulas gravadas e encontros ao vivo desenhados em letra clara e linguagem direta, sem pressa.'],
        ['Aplicação prática e responsável', 'Como organizar documentos, compreender taxas cambiais e manter controle total sobre suas contas.'],
        ['Espaço aberto para dúvidas', 'Acompanhamento próximo para que nenhuma pergunta fique sem resposta.']
      ],
      comoAjudamos: [
        ['Consulte os módulos disponíveis', 'Fale com nossa equipe no WhatsApp para conhecer a grade atual e o formato das aulas.']
      ],
      riscosECuidados: [
        'Todo o conteúdo dos cursos possui caráter estritamente educativo e informativo, não configurando recomendação de investimento nem promessa de rentabilidade.'
      ],
      perguntas: [],
      foraDoMenu: true
    }
  }
};
