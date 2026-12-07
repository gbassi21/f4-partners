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
  tituloMenu: string;
  seoTitulo: string;
  seoDescricao: string;
  chapeu: string;
  titulo: string;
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
    avisoRascunhoJuridico: string;
  };
  home: {
    bloco1ProblemaTitulo: string;
    bloco1ProblemaTexto: string;
    heroTitulo: string;
    heroSubtitulo: string;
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
    faixaServicos: {
      slug: string;
      titulo: string;
      descricao: string;
    }[];
  };
  paginas: Record<string, PaginaConteudo>;
};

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
      'A F4 tem caráter educacional e não garante resultados. Ativos digitais e produtos de investimento envolvem riscos, incluindo perda parcial ou total do valor investido. A decisão é sempre do cliente.',
    avisoRascunhoJuridico:
      'Ambiente de revisão (rascunho): todos os textos estão em validação pela diretoria e assessoria jurídica antes da publicação definitiva.'
  },
  home: {
    bloco1ProblemaTitulo: 'Seu patrimônio está todo em real?',
    bloco1ProblemaTexto:
      'Muita gente se preocupa com a desvalorização e com a instabilidade do Brasil, mas não sabe por onde começar com clareza e calma.',
    heroTitulo: 'Seu patrimônio não precisa depender só do real',
    heroSubtitulo:
      'Orientação educacional, com 20 anos de mercado financeiro, para diversificar em dólar com clareza sobre os riscos.',
    passo1Titulo: 'Conversa e educação',
    passo1Texto:
      'Ouvimos o seu momento sem pressa e explicamos, em português claro, como funciona ter uma parte do patrimônio em dólar e quais são os riscos envolvidos.',
    passo2Titulo: 'Você abre suas contas, com nossa orientação em cada etapa',
    passo2Texto:
      'Mostramos o passo a passo na tela para que você mesmo abra suas contas, sempre no seu nome e sob o seu controle.',
    passo3Titulo: 'Envio do dinheiro e uso do cartão, com nosso acompanhamento',
    passo3Texto:
      'Tiramos suas dúvidas práticas na hora de fazer remessas e utilizar o cartão em compras ou viagens, respeitando o seu ritmo.',
    fraseApoioPassos: 'A decisão é sempre sua.',
    paraQuemETitulo: 'Para quem é',
    paraQuemEItens: [
      'Tem patrimônio em real e quer entender, passo a passo, como diversificar uma parte em dólar.',
      'Prefere explicação calma, letra clara e conversa direta, sem termos difíceis.',
      'Faz questão de manter o controle do próprio dinheiro e participar de cada decisão.'
    ],
    paraQuemNaoETitulo: 'Para quem não é',
    paraQuemNaoEItens: [
      'Busca ganho rápido ou promessas de lucro fácil.',
      'Não aceita oscilações naturais de moeda e de mercado.',
      'Não quer participar das decisões nem entender onde está investindo.'
    ],
    provaTitulo: 'Quem caminha ao seu lado',
    provaSubtitulo:
      'Mais de 20 anos de vivência no mercado financeiro dedicados a explicar escolhas importantes de forma simples e responsável.',
    videoTitulo: 'Assista a uma apresentação rápida (2 minutos)',
    videoEmbedUrl: '',
    socios: [
      {
        nome: 'Leandro — Sócio da F4 Partners',
        cargo: '20 anos de atuação no mercado financeiro',
        fotoUrl: '',
        resumo:
          'Trajetória construída no acompanhamento próximo de famílias brasileiras que buscam organizar e diversificar o patrimônio com serenidade, estudo e respeito às regras.'
      },
      {
        nome: 'Sócio Co-fundador — F4 Partners',
        cargo: 'Educação financeira e acompanhamento patrimonial',
        fotoUrl: '',
        resumo:
          'Foco em traduzir temas financeiros para uma linguagem simples, ajudando cada pessoa a compreender custos, prazos e riscos antes de dar qualquer passo.'
      }
    ],
    exibirPremioExness: false,
    premioExnessTitulo: "Reconhecimento Exness Connect '26",
    premioExnessTexto:
      'Participação e reconhecimento no encontro internacional Exness Connect 2026.',
    premioExnessComprovanteUrl: '',
    depoimentos: [
      {
        nome: 'Espaço reservado para depoimento autorizado',
        cidadeOuPerfil: 'Exibido somente após autorização assinada por escrito',
        texto:
          'Os relatos reais de clientes serão publicados aqui após revisão jurídica e autorização formal por escrito.',
        autorizadoPorEscrito: false
      }
    ],
    chamadaFinalTitulo: 'Tire suas dúvidas em uma conversa tranquila de 20 minutos',
    chamadaFinalTexto:
      'Sem custo, sem pressão e sem palavras complicadas. Você entende como funciona e decide com calma se faz sentido para o seu momento.',
    faixaServicosTitulo: 'A F4 também ajuda com',
    faixaServicos: [
      {
        slug: 'planejamento-patrimonial',
        titulo: 'Planejamento patrimonial',
        descricao: 'Organizar o que você tem e pensar no que deixar para a família.'
      },
      {
        slug: 'consorcio',
        titulo: 'Consórcio',
        descricao: 'Uma forma planejada de conquistar um bem, com as regras explicadas.'
      },
      {
        slug: 'seguros',
        titulo: 'Seguros',
        descricao: 'Proteção para você e para quem depende de você.'
      },
      {
        slug: 'educacao-financeira',
        titulo: 'Educação financeira',
        descricao: 'Aprender com calma, no seu ritmo, a tomar decisões melhores.'
      }
    ]
  },
  paginas: {
    dolarizacao: {
      slug: 'dolarizacao',
      tituloMenu: 'Dolarização',
      seoTitulo: 'Dolarização Patrimonial: Como Funciona e Riscos | F4 Partners',
      seoDescricao:
        'Entenda em linguagem simples o que significa diversificar parte do patrimônio em dólar, como funciona o passo a passo e quais são os riscos.',
      chapeu: 'ORIENTAÇÃO EDUCACIONAL',
      titulo: 'Como funciona a diversificação em dólar — com clareza sobre os riscos',
      subtitulo:
        'Ter uma parte do patrimônio ligada ao dólar ajuda a não depender apenas da economia brasileira, mas exige conhecimento sobre oscilações, regras fiscais e custos.',
      pontosPrincipais: [
        [
          'Por que considerar outra moeda',
          'Remédios, viagens, tecnologia e boa parte dos produtos do dia a dia sofrem influência do dólar. Conhecer alternativas em moeda estrangeira permite diversificar o patrimônio.'
        ],
        [
          'Titularidade sempre no seu nome',
          'A F4 não recebe valores da sua conta. Você aprende a abrir e operar contas em instituições reguladas diretamente em seu próprio CPF.'
        ],
        [
          'Passo a passo no seu ritmo',
          'Explicamos cada etapa com calma: documentação, câmbio oficial, funcionamento do cartão internacional e guarda de comprovantes para o Imposto de Renda.'
        ]
      ],
      comoAjudamos: [
        ['1. Conversa inicial gratuita (20 min)', 'Entendemos suas dúvidas e avaliamos se o acompanhamento educacional faz sentido para você.'],
        ['2. Encontros de orientação', 'Mostramos o funcionamento prático das contas, taxas de câmbio e cuidados operacionais.'],
        ['3. Acompanhamento de dúvidas', 'Você executa cada etapa com autonomia, contando com nosso suporte para esclarecer procedimentos.']
      ],
      riscosECuidados: [
        'Variação cambial: a cotação do dólar sobe e desce. Em períodos de queda do dólar frente ao real, o saldo convertido em reais pode diminuir.',
        'Riscos de mercado e de produtos: ativos financeiros e ativos digitais no exterior sofrem oscilações e podem gerar perda parcial ou total do valor aplicado.',
        'Obrigações fiscais e cambiais: recursos no exterior precisam ser enviados por canais oficiais autorizados pelo Banco Central e declarados corretamente à Receita Federal.',
        'Autonomia do cliente: a F4 atua de forma estritamente educacional. A escolha final de abrir conta, enviar valores ou contratar qualquer produto é sempre sua.'
      ],
      perguntas: [
        [
          'Enviar dinheiro para o exterior é legal?',
          'Sim, desde que o envio seja feito por instituições autorizadas a operar câmbio pelo Banco Central e informado na sua declaração anual de Imposto de Renda (e ao Banco Central, quando atingir os limites legais).'
        ],
        [
          'A F4 movimenta o meu dinheiro por mim?',
          'Não. Todas as contas ficam exclusivamente no seu nome e somente você tem senha e autorização para movimentar seus recursos.'
        ],
        [
          'Existe promessa de ganho certo em dólar?',
          'Não. Moedas e produtos financeiros oscilam para cima e para baixo, e não há qualquer garantia de rentabilidade.'
        ]
      ]
    },
    'planejamento-patrimonial': {
      slug: 'planejamento-patrimonial',
      tituloMenu: 'Planejamento patrimonial',
      seoTitulo: 'Planejamento Patrimonial para a Família | F4 Partners',
      seoDescricao:
        'Organize o que você construiu ao longo da vida e prepare com calma o futuro da sua família.',
      chapeu: 'ORGANIZAÇÃO E FAMÍLIA',
      titulo: 'Organizar o que você tem e pensar no que deixar para a família',
      subtitulo:
        'Uma visão clara sobre seus bens, sua reserva de tranquilidade e a organização para as próximas gerações, em diálogo com seus advogados e contadores.',
      pontosPrincipais: [
        [
          'Visão organizada do patrimônio',
          'Reunimos em um quadro simples e fácil de ler tudo o que a família possui: aplicações, imóveis, reservas de curto prazo e compromissos.'
        ],
        [
          'Planejamento para os filhos e netos',
          'Ajudamos a organizar as perguntas certas sobre sucessão e partilha para levar ao advogado e ao contador de confiança da sua família.'
        ],
        [
          'Reserva de liquidez para imprevistos',
          'Avaliamos a importância de manter recursos de fácil acesso para saúde, emergências e despesas da família.'
        ]
      ],
      comoAjudamos: [
        ['1. Escuta da realidade familiar', 'Conversamos sobre os objetivos de vida, renda na aposentadoria e prioridades dos herdeiros.'],
        ['2. Organização das informações', 'Montamos um resumo claro para facilitar a tomada de decisão da família.'],
        ['3. Alinhamento com especialistas legais', 'Trabalhamos em respeito às orientações do seu advogado e do seu contador.']
      ],
      riscosECuidados: [
        'Questões jurídicas e tributárias exigem parecer de advogado e contador habilitados; a orientação da F4 não substitui assessoria jurídica ou contábil.',
        'Mudanças na legislação tributária podem alterar custos de transmissão de bens ao longo do tempo.'
      ],
      perguntas: [
        [
          'Preciso expor senhas bancárias para organizar meu patrimônio?',
          'Nunca. Jamais pedimos senhas ou códigos de movimentação. Trabalhamos apenas com conversas e organização das informações que você desejar compartilhar.'
        ],
        [
          'A F4 faz testamento ou abertura de empresas?',
          'Não. Atos jurídicos e contábeis são exclusivos de advogados e contadores. Nós ajudamos você a entender os conceitos financeiros para conversar melhor com esses profissionais.'
        ]
      ]
    },
    consorcio: {
      slug: 'consorcio',
      tituloMenu: 'Consórcio',
      seoTitulo: 'Consórcio Planejado: Regras Explicadas com Clareza | F4 Partners',
      seoDescricao:
        'Entenda como funciona o consórcio para aquisição planejada de bens, taxas de administração, lances e prazos.',
      chapeu: 'COMPRA PLANEJADA',
      titulo: 'Uma forma planejada de conquistar um bem, com as regras explicadas',
      subtitulo:
        'Antes de entrar em qualquer grupo de consórcio, é fundamental compreender taxas, reajustes das parcelas e como funcionam os sorteios e lances.',
      pontosPrincipais: [
        [
          'Sem letras miúdas',
          'Explicamos de forma transparente a taxa de administração, o fundo de reserva, o seguro e os índices que reajustam a carta e a parcela anualmente.'
        ],
        [
          'Adequação ao seu orçamento mensal',
          'Analisamos se a parcela cabe com folga no seu fluxo mensal sem comprometer sua reserva de emergência.'
        ],
        [
          'Comparação criteriosa',
          'Avaliamos somente administradoras autorizadas e fiscalizadas pelo Banco Central do Brasil.'
        ]
      ],
      comoAjudamos: [
        ['1. Definição do objetivo e prazo', 'Avaliamos se você tem pressa ou se pode aguardar o prazo natural de maturação do grupo.'],
        ['2. Leitura completa das regras', 'Conferimos juntos taxas totais, critérios de reajuste e regras de utilização do crédito.'],
        ['3. Acompanhamento após adesão', 'Orientamos sobre assembleias, ofertas de lance e documentação na contemplação.']
      ],
      riscosECuidados: [
        'Sem data fixa de contemplação: em nenhum consórcio existe promessa de data exata para ser contemplado, seja por sorteio ou por lance.',
        'Reajuste das parcelas: o valor da carta e das parcelas sofre correção periódica pelo índice previsto em contrato (como INCC ou IPCA).',
        'Comprometimento financeiro: desistir do grupo antes do encerramento está sujeito às regras contratuais de devolução e eventuais descontos previstos em lei.'
      ],
      perguntas: [
        [
          'Posso ter certeza de que serei contemplado no primeiro mês?',
          'Não. A contemplação depende exclusivamente de sorteio ou de o seu lance ser o vencedor na assembleia do grupo, conforme o saldo disponível.'
        ],
        [
          'Consórcio tem juros?',
          'Não há cobrança de juros remuneratórios, mas existem custos obrigatórios como taxa de administração, eventual fundo de reserva e correção monetária anual.'
        ]
      ]
    },
    seguros: {
      slug: 'seguros',
      tituloMenu: 'Seguros',
      seoTitulo: 'Seguros e Proteção Familiar | F4 Partners',
      seoDescricao:
        'Proteção financeira para você e para quem depende de você, com explicação clara de coberturas, prazos e carências.',
      chapeu: 'PROTEÇÃO FAMILIAR',
      titulo: 'Proteção para você e para quem depende de você',
      subtitulo:
        'Um bom seguro serve para trazer paz à família em momentos delicados — desde que você conheça exatamente o que está coberto e o que não está.',
      pontosPrincipais: [
        [
          'Proteção de renda e amparo familiar',
          'Avaliação da necessidade real de proteção em caso de imprevistos de saúde, invalidez ou falecimento, gerando liquidez rápida aos beneficiários.'
        ],
        [
          'Explicação clara da apólice',
          'Traduzimos cada cláusula importante: capital segurado, franquias, prazos de carência e riscos excluídos.'
        ],
        [
          'Revisão periódica',
          'Conforme os filhos crescem e o patrimônio muda, revisamos se a cobertura continua adequada ao momento da família.'
        ]
      ],
      comoAjudamos: [
        ['1. Levantamento das necessidades', 'Calculamos quanto a família precisaria para manter o padrão de vida diante de um imprevisto.'],
        ['2. Comparação de opções reguladas', 'Apresentamos alternativas em seguradoras devidamente registradas na SUSEP.'],
        ['3. Conferência da proposta', 'Lemos juntos as condições gerais e declarações de saúde antes da contratação.']
      ],
      riscosECuidados: [
        'Carências e exclusões: todo contrato de seguro possui prazos de carência e situações não cobertas que precisam ser lidas antes da assinatura.',
        'Declaração de saúde verdadeira: preencher o questionário de saúde com total exatidão é indispensável para preservar o direito à indenização.',
        'A comercialização de seguros observa as normas da SUSEP e a atuação de corretor devidamente habilitado.'
      ],
      perguntas: [
        [
          'Pessoa com mais de 60 anos pode contratar seguro de vida?',
          'Existem modalidades específicas no mercado conforme idade e perfil de saúde, cada uma com limites de cobertura, custos e regras próprias de aceitação pela seguradora.'
        ],
        [
          'A indenização do seguro costuma ser rápida?',
          'Uma vez entregue a documentação completa exigida na apólice e aprovada a regulação do sinistro pela seguradora, o pagamento segue o prazo regulamentar sem depender do fim do inventário.'
        ]
      ]
    },
    'educacao-financeira': {
      slug: 'educacao-financeira',
      tituloMenu: 'Educação financeira',
      seoTitulo: 'Educação Financeira no Seu Ritmo | F4 Partners',
      seoDescricao:
        'Aprenda com calma e em português simples a entender cenários, custos e riscos para tomar decisões melhores.',
      chapeu: 'APRENDIZADO CLARO',
      titulo: 'Aprender com calma, no seu ritmo, a tomar decisões melhores',
      subtitulo:
        'Você não precisa dominar siglas em inglês nem passar o dia olhando gráficos para cuidar bem do que levou décadas para construir.',
      pontosPrincipais: [
        [
          'Linguagem simples e respeitosa',
          'Explicamos inflação, juros, câmbio, custos bancários e diversificação com exemplos do dia a dia.'
        ],
        [
          'Encontros individuais ou em família',
          'Sessões educativas pensadas também para incluir cônjuges e filhos na conversa sobre o patrimônio familiar.'
        ],
        [
          'Autonomia para dizer sim ou não',
          'Nosso objetivo é que você entenda o suficiente para avaliar qualquer proposta que receba no mercado com senso crítico.'
        ]
      ],
      comoAjudamos: [
        ['1. Diagnóstico das principais dúvidas', 'Você nos conta quais assuntos financeiros hoje geram mais insegurança.'],
        ['2. Trilha personalizada de conversas', 'Organizamos encontros objetivos focados apenas no que é útil para a sua realidade.'],
        ['3. Material de apoio simples', 'Entregamos resumos claros em letra grande para consulta sempre que precisar.']
      ],
      riscosECuidados: [
        'O conteúdo educacional tem finalidade estritamente didática e informativa, não configurando recomendação individualizada de compra ou venda de valores mobiliários.',
        'Todo investimento envolve riscos, e a decisão final cabe sempre ao próprio investidor.'
      ],
      perguntas: [
        [
          'Preciso entender de informática ou aplicativos complicados?',
          'Não. Conduzimos cada explicação passo a passo, na velocidade em que você se sentir totalmente confortável.'
        ],
        [
          'Posso participar junto com meu esposo(a) ou filhos?',
          'Sim, inclusive incentivamos que a família participe junta para alinhar expectativas e cuidados.'
        ]
      ]
    },
    sobre: {
      slug: 'sobre',
      tituloMenu: 'Sobre nós',
      seoTitulo: 'Sobre Nós: Sócios e Trajetória | F4 Partners',
      seoDescricao:
        'Conheça os sócios e os 20 anos de trajetória no mercado financeiro da F4 Partners.',
      chapeu: 'NOSSA HISTÓRIA',
      titulo: '20 anos de mercado financeiro a serviço da clareza e do respeito ao seu patrimônio',
      subtitulo:
        'A F4 Partners nasceu para atender pessoas que construíram seu patrimônio com trabalho de uma vida inteira e desejam orientação séria, calma e transparente.',
      pontosPrincipais: [
        [
          'Clareza acima de tudo',
          'Acreditamos que ninguém deve colocar dinheiro naquilo que não compreendeu por inteiro — inclusive os riscos e os custos.'
        ],
        [
          'Atendimento humano e próximo',
          'Em vez de sistemas automáticos de atendimento ou aplicativos confusos, priorizamos conversa direta com quem tem duas décadas de experiência real.'
        ],
        [
          'Respeito à sua autonomia',
          'Mostramos caminhos, explicamos prós e contras e caminhamos juntos, mas a palavra final sobre o seu dinheiro é sempre sua.'
        ]
      ],
      comoAjudamos: [
        ['Experiência comprovada', 'Duas décadas acompanhando diferentes ciclos econômicos no Brasil e no exterior.'],
        ['Transparência sobre remuneração', 'Antes de qualquer contratação, explicamos por escrito e com clareza como a F4 é remunerada em cada frente de atuação.'],
        ['Diálogo com seus profissionais', 'Atuamos em harmonia com o contador e o advogado de confiança da sua família.']
      ],
      riscosECuidados: [
        'A F4 tem caráter educacional e não garante resultados. Ativos digitais e produtos de investimento envolvem riscos, incluindo perda parcial ou total do valor investido.'
      ],
      perguntas: [
        [
          'Como funciona o primeiro contato com a F4?',
          'É uma conversa inicial de 20 minutos pelo WhatsApp ou por vídeo, sem nenhum custo e sem compromisso, apenas para nos conhecermos e ouvirmos suas dúvidas.'
        ]
      ]
    },
    banker: {
      slug: 'banker',
      tituloMenu: 'Parceria Comercial (Banker)',
      seoTitulo: 'Programa para Profissionais e Parceiros | F4 Partners',
      seoDescricao:
        'Página dedicada a profissionais do mercado interessados em conhecer a atuação institucional da F4 Partners.',
      chapeu: 'ÁREA INSTITUCIONAL — PROFISSIONAIS',
      titulo: 'Atuação em parceria com profissionais de relacionamento',
      subtitulo:
        'Se você já atua no atendimento de famílias e empresários e valoriza educação patrimonial ética, transparência e visão de longo prazo, converse com a nossa diretoria.',
      pontosPrincipais: [
        ['Metodologia estruturada', 'Processos claros de atendimento educativo, documentação e acompanhamento próximo do cliente.'],
        ['Suporte técnico em reuniões', 'Apoio de especialistas sêniores com 20 anos de mercado em conversas mais complexas.'],
        ['Ética e conformidade', 'Rigor no cumprimento das normas regulatórias e clareza na comunicação de riscos.']
      ],
      comoAjudamos: [
        ['1. Conversa confidencial', 'Apresentação mútua de trajetória profissional, certificações e valores de trabalho.'],
        ['2. Alinhamento institucional', 'Detalhamento das regras de atuação, conformidade jurídica e escopo permitido.'],
        ['3. Integração e capacitação', 'Acesso aos treinamentos internos e rotinas de acompanhamento da F4.']
      ],
      riscosECuidados: [
        'Página destinada exclusivamente a profissionais do setor. Condições comerciais e requisitos regulatórios são apresentados em reunião privada após verificação cadastral.'
      ],
      perguntas: [],
      foraDoMenu: true
    },
    'metodo-alianca': {
      slug: 'metodo-alianca',
      tituloMenu: 'Método Aliança',
      seoTitulo: 'Método Aliança — Formação Profissional | F4 Partners',
      seoDescricao:
        'Conheça o Método Aliança de desenvolvimento e atendimento consultivo da F4 Partners.',
      chapeu: 'FORMAÇÃO PROFISSIONAL',
      titulo: 'Método Aliança: relacionamento duradouro baseado em confiança e clareza',
      subtitulo:
        'Programa voltado a profissionais que desejam aprimorar a escuta ativa, a comunicação simples e o acompanhamento responsável de clientes.',
      pontosPrincipais: [
        ['Comunicação sem jargões', 'Como traduzir temas complexos para que o cliente realmente compreenda e decida com segurança.'],
        ['Visão de longo prazo', 'Construção de relacionamentos éticos e duradouros com famílias empresárias.'],
        ['Encontros práticos', 'Estudos de situações reais de atendimento e postura profissional.']
      ],
      comoAjudamos: [
        ['Solicite o programa completo', 'Converse pelo WhatsApp para receber o calendário das próximas turmas e pré-requisitos.']
      ],
      riscosECuidados: [
        'Programa de capacitação profissional de caráter estritamente educacional; não promete resultados comerciais ou ganhos financeiros.'
      ],
      perguntas: [],
      foraDoMenu: true
    },
    cursos: {
      slug: 'cursos',
      tituloMenu: 'Cursos F4',
      seoTitulo: 'Cursos e Programas Educacionais | F4 Partners',
      seoDescricao:
        'Cursos e trilhas de educação financeira da F4 Partners para quem deseja aprender com calma e clareza.',
      chapeu: 'TRILHAS EDUCACIONAIS',
      titulo: 'Cursos F4: conhecimento prático para cuidar melhor do seu patrimônio',
      subtitulo:
        'Aulas claras e objetivas sobre organização patrimonial, diversificação em moeda estrangeira e leitura de riscos.',
      pontosPrincipais: [
        ['Didática passo a passo', 'Aulas pensadas para quem quer aprender do zero, sem pressa e sem termos complicados.'],
        ['Foco na vida real', 'Como avaliar custos, entender riscos cambiais e organizar documentos fiscais.'],
        ['Encontros tira-dúvidas', 'Espaço aberto para perguntar e revisar cada conteúdo com tranquilidade.']
      ],
      comoAjudamos: [
        ['Consulte turmas abertas', 'Fale conosco no WhatsApp para saber quais módulos estão com inscrições abertas.']
      ],
      riscosECuidados: [
        'Cursos com finalidade exclusivamente educativa. Nenhuma aula constitui recomendação individual de investimento ou promessa de retorno.'
      ],
      perguntas: [],
      foraDoMenu: true
    }
  }
};
