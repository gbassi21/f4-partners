import { IMGS } from './site';

export type Solution = {
  slug: string; num: string; title: string; short: string; eyebrow: string; h1: string; sub: string;
  seoTitle: string; seoDesc: string; image: string; note: string;
  benefits: [string, string][]; process: [string, string][]; faqs: [string, string][];
};

export const solutions: Solution[] = [
  {
    slug: 'gestao-patrimonial', num: '01', title: 'Gestão Patrimonial', image: IMGS.city,
    short: 'MFO fee-only a partir de US$ 100 mil: visão consolidada, alocação e governança.',
    eyebrow: 'Gestão Patrimonial', h1: 'MFO fee-only a partir de US$ 100 mil',
    sub: 'Gestão integrada do patrimônio da família, com consultoria independente, visão consolidada e total transparência de custos.',
    seoTitle: 'Gestão Patrimonial | MFO Fee-Only a partir de US$ 100K — F4 Partners',
    seoDesc: 'Multi Family Office fee-only a partir de US$ 100 mil: visão consolidada, política de investimentos e governança, sem comissões.',
    note: 'Conteúdo informativo. Não constitui recomendação de investimento. Rentabilidade passada não garante resultados futuros.',
    benefits: [['Visão consolidada', 'Todos os ativos, no Brasil e no exterior, em um único relatório.'], ['Política de investimentos', 'Objetivos, riscos e liquidez formalizados e revisados periodicamente.'], ['Seleção independente', 'Comparação objetiva de gestores, fundos e custodiantes.'], ['Redução de custos', 'Revisão de taxas e eliminação de comissões ocultas.'], ['Coordenação de especialistas', 'Advogados, contadores e bancos trabalhando de forma alinhada.'], ['Relatórios claros', 'Acompanhamento regular com indicadores de risco e retorno.']],
    process: [['Diagnóstico', 'Levantamento completo de ativos, passivos e objetivos.'], ['Política', 'Definição da estratégia e da alocação-alvo.'], ['Implementação', 'Execução com as melhores instituições, sem conflito.'], ['Monitoramento', 'Relatórios e reuniões periódicas de revisão.']],
    faqs: [['Qual o patrimônio mínimo para ser cliente da F4?', 'Atendemos famílias a partir de US$ 100 mil em patrimônio financeiro, até perfis Ultra High Net Worth.'], ['O que significa ser fee-only?', 'Somos remunerados apenas pelo cliente, por meio de honorários contratuais. Não recebemos comissões, rebates ou retrocessões.'], ['A F4 custodia meus recursos?', 'Não. Seus ativos permanecem em seu nome nas instituições financeiras escolhidas.'], ['A F4 garante rentabilidade?', 'Não. Nenhuma consultoria idônea pode garantir retornos; investimentos envolvem riscos.']]
  },
  {
    slug: 'internacionalizacao', num: '02', title: 'Internacionalização', image: IMGS.sky,
    short: 'Proteção patrimonial em USD, EUR e CHF, com estrutura e conformidade.',
    eyebrow: 'Internacionalização', h1: 'Proteção patrimonial em USD, EUR e CHF',
    sub: 'Diversifique moeda e jurisdição com estruturas conformes, declaradas e planejadas para a realidade da sua família.',
    seoTitle: 'Internacionalização Patrimonial | USD, EUR e CHF — F4 Partners',
    seoDesc: 'Proteja seu patrimônio em USD, EUR e CHF com estruturas internacionais conformes, transparentes e coordenadas por consultoria independente.',
    note: 'Conteúdo informativo, sem aconselhamento jurídico ou tributário individual. Consulte seus assessores antes de decidir.',
    benefits: [['Diversificação cambial', 'Redução da dependência de uma única moeda e economia.'], ['Jurisdições de qualidade', 'Contas e estruturas em centros financeiros reconhecidos.'], ['Conformidade total', 'Alinhamento com a declaração à Receita Federal e ao Banco Central.'], ['Acesso global', 'Mercados, ativos e soluções indisponíveis localmente.'], ['Proteção patrimonial', 'Mitigação de riscos políticos, cambiais e regulatórios.'], ['Custos otimizados', 'Comparação independente de bancos e plataformas.']],
    process: [['Análise', 'Avaliação de objetivos, risco cambial e implicações fiscais.'], ['Estrutura', 'Definição de contas, veículos e jurisdições.'], ['Abertura', 'Acompanhamento do onboarding com instituições.'], ['Gestão', 'Consolidação e monitoramento contínuo.']],
    faqs: [['Ter patrimônio no exterior é legal?', 'Sim, desde que corretamente declarado ao Banco Central (CBE) e à Receita Federal, conforme os limites e regras vigentes.'], ['Posso investir em dólar, euro e franco suíço?', 'Sim. Estruturamos alocações multimoeda de acordo com seu perfil e objetivos.'], ['A F4 abre a conta por mim?', 'Acompanhamos todo o processo junto às instituições, mas a titularidade é sempre sua.'], ['Como funciona a tributação?', 'Depende da estrutura e do perfil. A Lei 14.754/23 alterou a tributação de aplicações no exterior; valide o seu caso com assessoria tributária.']]
  },
  {
    slug: 'planejamento-sucessorio', num: '03', title: 'Planejamento Sucessório', image: IMGS.glass,
    short: 'Holdings, governança familiar e os efeitos da Lei 14.754/23.',
    eyebrow: 'Planejamento Sucessório', h1: 'Holdings e Lei 14.754/23',
    sub: 'Organize a transmissão do patrimônio com eficiência, segurança jurídica e harmonia familiar.',
    seoTitle: 'Planejamento Sucessório | Holdings e Lei 14.754/23 — F4 Partners',
    seoDesc: 'Planejamento sucessório com holdings patrimoniais, governança familiar e análise da Lei 14.754/23, em coordenação com especialistas jurídicos.',
    note: 'Conteúdo informativo, sem aconselhamento jurídico ou tributário. Cada caso exige avaliação profissional específica.',
    benefits: [['Holding patrimonial', 'Estrutura para centralizar bens e facilitar a sucessão.'], ['Governança familiar', 'Acordos e regras que preservam a harmonia entre gerações.'], ['Eficiência tributária', 'Redução de custos e burocracia do inventário.'], ['Segurança jurídica', 'Documentos alinhados com advogados especializados.'], ['Continuidade dos negócios', 'Transição planejada da gestão empresarial.'], ['Revisão da Lei 14.754/23', 'Avaliação dos impactos nas estruturas existentes.']],
    process: [['Mapeamento', 'Patrimônio, famílias, regimes de bens e objetivos.'], ['Desenho', 'Modelo de holding, doações e acordos.'], ['Execução', 'Implementação com jurídico e contábil.'], ['Revisão', 'Atualização conforme mudanças legais e familiares.']],
    faqs: [['Holding vale a pena para todos?', 'Não. Depende do volume e da composição patrimonial, dos custos e dos objetivos. Fazemos análise individual.'], ['O que mudou com a Lei 14.754/23?', 'A lei trouxe nova tributação para aplicações financeiras no exterior e entidades controladas, impactando diversas estruturas.'], ['A F4 elabora os documentos jurídicos?', 'Coordenamos o processo com advogados e contadores especializados; os documentos são elaborados por esses profissionais.'], ['Quanto tempo leva?', 'Em geral, de 2 a 6 meses, conforme a complexidade.']]
  },
  {
    slug: 'consorcios-estrategicos', num: '04', title: 'Consórcios Estratégicos', image: IMGS.tower,
    short: 'Alavancagem patrimonial planejada, com disciplina e análise de risco.',
    eyebrow: 'Consórcios Estratégicos', h1: 'Alavancagem patrimonial planejada',
    sub: 'Utilize o consórcio de forma estratégica para aquisição de bens e expansão patrimonial, com disciplina e análise de custos.',
    seoTitle: 'Consórcios Estratégicos | Alavancagem Patrimonial — F4 Partners',
    seoDesc: 'Consórcios estratégicos como ferramenta de alavancagem patrimonial planejada, sem juros e com análise independente de custos e riscos.',
    note: 'Alavancagem envolve riscos. Conteúdo informativo; não constitui recomendação. Avalie custos e prazos antes de contratar.',
    benefits: [['Sem juros', 'Custo baseado em taxas de administração, não em juros.'], ['Planejamento financeiro', 'Parcelas ajustadas ao fluxo de caixa da família.'], ['Aquisição de ativos', 'Imóveis, veículos e outros bens de forma programada.'], ['Uso do crédito', 'Cartas contempladas aplicadas a oportunidades definidas.'], ['Análise independente', 'Comparação objetiva de administradoras e taxas.'], ['Gestão de risco', 'Avaliação de prazos, contemplação e liquidez.']],
    process: [['Objetivo', 'Definição do bem ou meta e do horizonte.'], ['Simulação', 'Comparação de administradoras, taxas e prazos.'], ['Contratação', 'Acompanhamento da adesão e dos documentos.'], ['Acompanhamento', 'Estratégia de lances e gestão do grupo.']],
    faqs: [['Consórcio é uma forma de alavancagem?', 'Pode ser utilizado como crédito planejado, sem juros, mas a contemplação não é garantida em data certa.'], ['Há custos?', 'Sim: taxa de administração, fundo de reserva e seguro, que variam por administradora.'], ['A F4 recebe comissão da administradora?', 'Não. Mantemos o modelo fee-only e a análise independente.'], ['Quais os riscos?', 'Incerteza de prazo de contemplação, comprometimento de fluxo de caixa e variação do valor do bem.']]
  }
];

export const insightsList: [string, string][] = [
  ['Fee-only vs. comissionado: como identificar conflitos de interesse', 'Gestão'],
  ['Lei 14.754/23: o que muda para quem investe no exterior', 'Tributação'],
  ['Holding patrimonial: quando faz sentido e quando não faz', 'Sucessão'],
  ['Proteção em USD, EUR e CHF: por onde começar', 'Internacionalização'],
  ['Consórcio como ferramenta de planejamento patrimonial', 'Estratégia'],
  ['Governança familiar: preparando a próxima geração', 'Família']
];
