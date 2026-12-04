// Todo o conteúdo da página fica aqui. Para atualizar textos, números ou
// cargos, edite este arquivo — o layout se ajusta sozinho.

export const WHATSAPP_URL =
  "https://wa.me/5547992811804?text=" +
  encodeURIComponent("Olá! Gostaria de conversar sobre meu negócio.");
export const INSTAGRAM_URL = "https://instagram.com/rafaestima";
export const LINKEDIN_URL = "https://www.linkedin.com/in/rafael-estima-553169161/";

export const NAV_LINKS = [
  { href: "#trajetoria", label: "Trajetória" },
  { href: "#resultados", label: "Resultados" },
  { href: "#atuacao", label: "Atuação" },
  { href: "#metodo", label: "Método" },
  { href: "#depoimentos", label: "Depoimentos" },
];

export const STATS = [
  { value: "17+", label: "anos em gestão, operações e estratégia" },
  { value: "120+", label: "unidades sob liderança" },
  { value: "R$ 270 mi+", label: "de faturamento anual no ecossistema liderado" },
  { value: "300+", label: "profissionais de saúde formados gestores" },
];

// Linha do tempo: início e fim no formato [ano, mês]. `end: null` = atual.
export const TIMELINE_START = 2009;
export const TIMELINE_END = 2026;
export const AXIS_YEARS = [2009, 2012, 2016, 2020, 2024, 2026];

export const CAREER = [
  {
    brand: "Clínicas União",
    role: "Gestor de Clínicas",
    period: "2009 – 2024",
    start: [2009, 1],
    end: [2024, 1],
    text: "Gestão de clínicas, equipes e atendimento. Implantação e expansão de unidades, processos e controle de resultados.",
  },
  {
    brand: "Oral Unic",
    role: "Administração e Operações",
    period: "2016 – 2024",
    start: [2016, 7],
    end: [2024, 1],
    text: "Consolidação e expansão da rede odontológica: implantação, padronização operacional e indicadores.",
  },
  {
    brand: "Face Unic",
    role: "Head de Franchising",
    period: "2020 – 2022",
    start: [2020, 7],
    end: [2022, 3],
    text: "Estruturação do franchising e do modelo de expansão, com suporte à implantação das unidades.",
  },
  {
    brand: "Lisô Laser",
    role: "CEO",
    period: "2022 – 2024",
    start: [2022, 5],
    end: [2024, 1],
    text: "Gestão do negócio de estética: equipes, processos, performance comercial e crescimento.",
  },
  {
    brand: "We Scale Franchising",
    role: "Liderança Executiva",
    period: "2024",
    start: [2024, 1],
    end: [2024, 9],
    text: "Aceleração e estruturação de negócios franqueáveis e integração de operações.",
  },
  {
    brand: "Holding de Saúde",
    role: "CEO",
    period: "2024 – 2025",
    start: [2024, 1],
    end: [2025, 8],
    highlight: true,
    text: "Direção do ecossistema com mais de 120 unidades e faturamento anual superior a R$ 270 milhões. P&L, governança, orçamento e líderes.",
  },
  {
    brand: "PIB Education",
    role: "Diretor Executivo e professor",
    period: "2026",
    start: [2026, 2],
    end: [2026, 12],
    text: "Operações acadêmicas e corporativas, estratégia, novos produtos e docência na graduação.",
  },
];

export const AREAS = [
  {
    title: "Crescimento com rentabilidade",
    forWhom:
      "Para empresas que faturam, mas ainda não têm previsibilidade, margem ou geração consistente de caixa.",
    topics: ["P&L e leitura financeira", "Margem, precificação e modelo de negócio", "Metas, indicadores e caixa"],
  },
  {
    title: "Expansão e escala",
    forWhom: "Para empresas que precisam crescer sem perder controle, cultura e qualidade operacional.",
    topics: ["Expansão de unidades", "Estrutura organizacional", "Padronização e governança"],
  },
  {
    title: "Turnaround e reorganização",
    forWhom: "Para empresas que precisam recuperar clareza, eficiência e capacidade de execução.",
    topics: ["Diagnóstico estratégico", "Plano de ação de 90 dias", "Gestão de crises e acompanhamento"],
  },
  {
    title: "Saúde, franchising, educação e serviços",
    forWhom:
      "Para operações que buscam mais resultado financeiro, retenção, recorrência e maturidade de gestão.",
    topics: ["Rentabilidade de unidades e redes", "Estratégia comercial e experiência", "Equipes, indicadores e performance"],
  },
];

export const FORMATS = [
  {
    title: "Mentoria estratégica",
    text: "Direcionamento, método e acompanhamento para empresários e sócios tomarem decisões relevantes com mais clareza.",
    fit: "Crescimento, reorganização de prioridades e maturidade de gestão.",
  },
  {
    title: "Advisory executivo",
    text: "Atuação próxima à liderança para apoiar decisões estratégicas, estruturar projetos e acompanhar resultados.",
    fit: "Expansão, governança, reestruturação e performance.",
  },
  {
    title: "Palestras e imersões",
    text: "Conteúdo aplicado para empresários, equipes, lideranças e comunidades empresariais.",
    fit: "Margem, execução, expansão, cultura de performance e liderança.",
  },
  {
    title: "Projetos especiais",
    text: "Projetos sob medida para desafios específicos: expansão, estrutura comercial, novos produtos ou performance operacional.",
    fit: "Escopo definido, objetivos claros, cronograma e entregas mensuráveis.",
  },
];

export const METHOD = [
  {
    title: "Diagnóstico",
    text: "Entendimento do negócio, do cenário atual, dos desafios prioritários, indicadores, gargalos e oportunidades.",
  },
  {
    title: "Direcionamento",
    text: "Definição das prioridades estratégicas, objetivos, metas e decisões que precisam ser tomadas.",
  },
  {
    title: "Plano de execução",
    text: "Um plano prático, com responsáveis, indicadores, cronograma e rotina de acompanhamento.",
  },
  {
    title: "Acompanhamento",
    text: "Apoio à liderança para manter o foco, ajustar rotas e garantir que as decisões saiam do papel.",
  },
];

export const VIDEOS = [
  "Kd41bvF2T10",
  "jQ6XXO6P-1U",
  "3I5Zsl_-9KI",
  "B4ZPbTX_jNs",
  "Fg3w6_DRdrM",
  "4Ek4TcvRDW8",
];

// ---------- Rafael em números ----------
// `current: true` marca a dimensão ATUAL de uma rede (não o período em que
// Rafael esteve à frente). Esses números aparecem em outra cor, com a etiqueta
// "hoje". Os faturamentos não devem ser somados: são períodos distintos.

export const RESULTS_INTRO = {
  title: "Rafael em números",
  tagline: "Experiência comprovada. Resultados mensuráveis. Geração de valor.",
  text: "Mais de duas décadas de experiência profissional, com uma trajetória marcada pela construção, validação, transformação e escala de negócios. Liderou operações com faturamento anual de centenas de milhões de reais e participou da construção de redes que hoje superam R$ 1 bilhão em faturamento anual. Sua atuação combina visão estratégica, capacidade de execução e experiência como empreendedor e investidor, da concepção do MVP à gestão de operações de grande porte.",
};

export const INDICATORS = [
  { value: "20+ anos", label: "Experiência profissional" },
  { value: "16 anos", label: "Trajetória no mesmo grupo empresarial" },
  { value: "R$ 1 bilhão+", label: "Faturamento anual atual de rede que ajudou a construir", current: true },
  { value: "R$ 270 milhões", label: "Faturamento anual de holding sob sua liderança" },
  { value: "120+ unidades", label: "Portfólio sob gestão executiva" },
  { value: "30+ negócios", label: "Analisados e estruturados para escala" },
  { value: "23 unidades", label: "Participações societárias com posterior exit" },
  { value: "483%", label: "Crescimento da rede Clínicas União em cinco anos" },
];

export const CASES = [
  {
    name: "Clínicas União",
    area: "Expansão, operações e participação societária",
    metrics: [
      { value: "70", label: "unidades" },
      { value: "R$ 72 milhões", label: "por ano" },
      { value: "9", label: "unidades como sócio" },
    ],
    text: "Participação direta na expansão da rede de 12 para 70 clínicas em cinco anos, alcançando faturamento anual de R$ 72 milhões. Atuação em expansão, implantação, operações e marketing. Foi sócio de nove unidades, cujas participações foram posteriormente vendidas aos demais sócios no processo de exit. A rede cresceu 5,8 vezes no período.",
  },
  {
    name: "Oral Unic Implantes",
    area: "Construção, validação e franchising",
    metrics: [
      { value: "300+", label: "unidades atuais", current: true },
      { value: "R$ 1 bilhão+", label: "por ano, atual", current: true },
      { value: "14", label: "unidades como franqueado" },
    ],
    text: "Participação efetiva na construção e validação do modelo de negócio, desde o MVP até a estruturação da franqueadora. Após a validação da clínica, liderou operações e marketing, contribuindo para as bases de uma rede que hoje possui mais de 300 unidades e faturamento anual superior a R$ 1 bilhão. Foi franqueado de 14 unidades, posteriormente vendidas aos sócios no exit.",
  },
  {
    name: "Face Unic",
    area: "Spin-off, criação e escala de negócios",
    metrics: [
      { value: "28", label: "unidades" },
      { value: "R$ 30 milhões", label: "por ano" },
    ],
    text: "Liderou o spin-off da Oral Unic dedicado à Harmonização Orofacial (HOF). Construiu o negócio do zero, validou o modelo e estruturou sua expansão por franchising. A rede alcançou 28 unidades em operação e faturamento anual de R$ 30 milhões. A operação foi vendida no período pós-pandemia.",
  },
  {
    name: "Lisô Laser",
    area: "CEO | Validação e estruturação da franqueadora",
    metrics: [
      { value: "50+", label: "unidades atuais", current: true },
      { value: "R$ 60 milhões", label: "por ano, atuais", current: true },
    ],
    text: "Assumiu a liderança executiva do projeto de depilação a laser na fase de validação do modelo de negócio e, na sequência, estruturou a franqueadora e as bases para sua expansão. Atualmente, a rede possui mais de 50 unidades em operação e faturamento médio anual de R$ 60 milhões.",
  },
  {
    name: "Nicolau Neto Participações",
    area: "CEO | Gestão de holding, governança e M&A",
    metrics: [
      { value: "120+", label: "unidades de negócio" },
      { value: "R$ 270 milhões", label: "por ano" },
    ],
    text: "CEO de holding do segmento de saúde, com mais de 120 unidades de negócio e faturamento anual de R$ 270 milhões. Responsável pela gestão operacional, financeira, patrimonial e comercial, com foco em governança e geração de valor. Participou ativamente de negociações de compra e venda de clínicas e negócios de saúde.",
  },
  {
    name: "We Scale",
    area: "Aceleração e escalabilidade",
    metrics: [{ value: "30+", label: "negócios analisados" }],
    text: "Liderança executiva de projetos de aceleração empresarial, com atuação na análise, diagnóstico, organização e validação de modelos de negócio. Participou diretamente do desenvolvimento de MVPs e da preparação de mais de 30 negócios para escala por meio de redes próprias ou franquias.",
  },
  {
    name: "Esfera Health",
    area: "Consultoria estratégica e mentoria",
    metrics: [
      { value: "4", label: "estágios de maturidade" },
      { value: "3", label: "segmentos de atuação" },
    ],
    text: "Atuação em consultoria e mentoria de negócios nas fases de construção, validação, turnaround e escala. Projetos de profissionalização da gestão, reestruturação e crescimento nos segmentos de saúde, agronegócio e gestão condominial.",
  },
  {
    name: "PIB Education",
    area: "Liderança executiva | Educação e formação empresarial",
    metrics: [
      { value: "R$ 12 milhões", label: "por ano" },
      { value: "25%", label: "empreendedores" },
      { value: "25%", label: "sucessores" },
    ],
    text: "Liderança executiva de instituição de ensino superior voltada à formação de líderes, CEOs, empreendedores e sucessores, com faturamento anual de R$ 12 milhões. Desenvolveu iniciativas de pertencimento, engajamento e formação prática, contribuindo para que 25% dos alunos se tornassem empreendedores e outros 25% seguissem trajetórias de sucessão em empresas familiares.",
  },
];

export const SKILLS = [
  "Construção de negócios (Business Building)",
  "Validação de MVPs",
  "Crescimento e escala (Scale-up & Growth)",
  "Franchising",
  "Gestão executiva",
  "Governança corporativa",
  "Turnaround",
  "M&A e Exit",
  "Geração de valor",
];

export const CYCLE = ["Construção", "Validação", "Estruturação", "Escala", "Consolidação", "Monetização"];
