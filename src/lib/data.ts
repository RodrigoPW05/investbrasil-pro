import {
  AreaChart,
  BarChart3,
  Bitcoin,
  BookOpen,
  Building2,
  Calculator,
  CandlestickChart,
  Coins,
  Crown,
  Gauge,
  Globe2,
  GraduationCap,
  Home,
  Landmark,
  Newspaper,
  LineChart,
  LockKeyhole,
  PiggyBank,
  ReceiptText,
  Search,
  ShieldCheck,
  TrendingUp,
  WalletCards
} from "lucide-react";
import type { Asset, ChartPoint, EducationTopic, NavItem, TaxRule } from "./types";

export const navItems: NavItem[] = [
  { href: "/", label: "Início", icon: Home },
  { href: "/dashboard", label: "Dashboard", icon: Gauge },
  { href: "/iniciante", label: "Iniciante", icon: GraduationCap },
  { href: "/avancado", label: "Avançado", icon: CandlestickChart },
  { href: "/gratuito", label: "Gratuito", icon: WalletCards },
  { href: "/premium", label: "Premium", icon: Crown },
  { href: "/noticias", label: "Notícias", icon: Newspaper },
  { href: "/simulador", label: "Simulador", icon: Calculator },
  { href: "/tributacao", label: "Tributação", icon: ReceiptText },
  { href: "/educacao", label: "Educação", icon: BookOpen },
  { href: "/crypto", label: "Cripto", icon: Bitcoin },
  { href: "/dividendos", label: "Dividendos", icon: Coins },
  { href: "/fiis", label: "FIIs", icon: Building2 },
  { href: "/macro", label: "Macro global", icon: Globe2 },
  { href: "/institucional", label: "Institucional", icon: Landmark }
];

export const assets: Asset[] = [
  { ticker: "PETR4", nome: "Petrobras PN", tipo: "Ação", preco: 38.42, variacao: 1.84, dividendYield: 13.7, risco: "Médio", setor: "Petróleo" },
  { ticker: "VALE3", nome: "Vale ON", tipo: "Ação", preco: 62.18, variacao: -0.72, dividendYield: 8.4, risco: "Médio", setor: "Mineração" },
  { ticker: "ITUB4", nome: "Itaú Unibanco PN", tipo: "Ação", preco: 34.91, variacao: 0.96, dividendYield: 6.1, risco: "Baixo", setor: "Bancos" },
  { ticker: "BBAS3", nome: "Banco do Brasil ON", tipo: "Ação", preco: 28.77, variacao: 1.42, dividendYield: 9.8, risco: "Médio", setor: "Bancos" },
  { ticker: "HGLG11", nome: "CSHG Logística", tipo: "FII", preco: 162.45, variacao: 0.34, dividendYield: 8.2, risco: "Baixo", setor: "Logística" },
  { ticker: "KNRI11", nome: "Kinea Renda Imobiliária", tipo: "FII", preco: 144.3, variacao: -0.18, dividendYield: 8.7, risco: "Baixo", setor: "Híbrido" },
  { ticker: "MXRF11", nome: "Maxi Renda", tipo: "FII", preco: 10.42, variacao: 0.1, dividendYield: 11.3, risco: "Médio", setor: "Papel" },
  { ticker: "BOVA11", nome: "iShares Ibovespa", tipo: "ETF", preco: 126.8, variacao: 1.12, dividendYield: 0, risco: "Médio", setor: "Índice" },
  { ticker: "IVVB11", nome: "S&P 500 Brasil", tipo: "ETF", preco: 318.5, variacao: 0.58, dividendYield: 0, risco: "Médio", setor: "Internacional" },
  { ticker: "BTC", nome: "Bitcoin", tipo: "Cripto", preco: 355000, variacao: 2.42, dividendYield: 0, risco: "Alto", setor: "Reserva digital" },
  { ticker: "ETH", nome: "Ethereum", tipo: "Cripto", preco: 18150, variacao: 1.94, dividendYield: 3.8, risco: "Alto", setor: "Smart contracts" }
];

export const portfolioHistory: ChartPoint[] = [
  { mes: "Jan", carteira: 100000, ibovespa: 100000, dividendos: 820 },
  { mes: "Fev", carteira: 104800, ibovespa: 102400, dividendos: 910 },
  { mes: "Mar", carteira: 109200, ibovespa: 103100, dividendos: 1120 },
  { mes: "Abr", carteira: 113900, ibovespa: 105600, dividendos: 1040 },
  { mes: "Mai", carteira: 121400, ibovespa: 108300, dividendos: 1360 },
  { mes: "Jun", carteira: 128900, ibovespa: 109900, dividendos: 1420 },
  { mes: "Jul", carteira: 134200, ibovespa: 112500, dividendos: 1510 },
  { mes: "Ago", carteira: 141700, ibovespa: 114400, dividendos: 1680 },
  { mes: "Set", carteira: 147300, ibovespa: 116800, dividendos: 1740 },
  { mes: "Out", carteira: 156400, ibovespa: 119300, dividendos: 1830 },
  { mes: "Nov", carteira: 164900, ibovespa: 122200, dividendos: 1950 },
  { mes: "Dez", carteira: 174600, ibovespa: 126000, dividendos: 2160 }
];

export const beginnerTopics: EducationTopic[] = [
  { titulo: "Renda fixa", nivel: "Iniciante", resumo: "Investimentos com regra de remuneração conhecida no momento da aplicação.", detalhes: "Inclui Tesouro Direto, CDB, LCI, LCA e debêntures. É indicada para reserva de emergência, objetivos com prazo e previsibilidade." },
  { titulo: "Renda variável", nivel: "Iniciante", resumo: "Investimentos cujo preço oscila conforme mercado, lucros e expectativas.", detalhes: "Ações, FIIs, ETFs e criptomoedas podem subir ou cair. O investidor precisa respeitar prazo, diversificação e tolerância a risco." },
  { titulo: "Ações", nivel: "Iniciante", resumo: "Pequenas participações em empresas listadas na bolsa.", detalhes: "Ao comprar uma ação, você se torna sócio daquela empresa e pode ganhar com valorização e dividendos." },
  { titulo: "FIIs", nivel: "Iniciante", resumo: "Fundos imobiliários que investem em imóveis ou recebíveis do mercado imobiliário.", detalhes: "São populares para renda mensal, mas os rendimentos e cotas variam conforme vacância, juros, contratos e qualidade dos imóveis." },
  { titulo: "ETFs", nivel: "Iniciante", resumo: "Fundos negociados em bolsa que seguem índices ou cestas de ativos.", detalhes: "Facilitam diversificação em Ibovespa, S&P 500, Nasdaq, renda fixa e cripto com apenas um ticker." },
  { titulo: "Tesouro Direto", nivel: "Iniciante", resumo: "Títulos públicos emitidos pelo governo federal.", detalhes: "Há opções pós-fixadas, prefixadas e atreladas ao IPCA. São úteis para reserva, aposentadoria e metas de longo prazo." },
  { titulo: "IPCA", nivel: "Iniciante", resumo: "Índice oficial que mede a inflação ao consumidor no Brasil.", detalhes: "Quando um investimento paga IPCA + taxa, ele busca proteger o poder de compra e ainda entregar ganho real." },
  { titulo: "CDI", nivel: "Iniciante", resumo: "Referência de rentabilidade para muitos investimentos conservadores.", detalhes: "CDBs, LCIs, LCAs e fundos DI costumam render um percentual do CDI, como 100% ou 110% do CDI." },
  { titulo: "CDB", nivel: "Iniciante", resumo: "Título emitido por bancos para captar dinheiro de investidores.", detalhes: "Pode ter proteção do FGC dentro dos limites vigentes e pode render CDI, taxa prefixada ou inflação mais juros." },
  { titulo: "LCI e LCA", nivel: "Iniciante", resumo: "Títulos ligados ao crédito imobiliário e ao agronegócio.", detalhes: "Para pessoas físicas, costumam ser isentos de IR, mas exigem atenção ao prazo, liquidez e emissor." },
  { titulo: "Dolarização de patrimônio", nivel: "Intermediário", resumo: "Ter parte da carteira exposta ao dólar e a ativos internacionais.", detalhes: "Ajuda a reduzir dependência do Brasil e abre acesso a setores, moedas e empresas globais." },
  { titulo: "Staking", nivel: "Intermediário", resumo: "Bloqueio de criptoativos para ajudar uma rede e receber recompensas.", detalhes: "Pode gerar renda passiva em cripto, mas envolve riscos de rede, liquidez, custódia, preço e tributação." },
  { titulo: "Criptomoedas", nivel: "Iniciante", resumo: "Ativos digitais registrados em redes descentralizadas.", detalhes: "São voláteis e exigem estudo. Bitcoin, Ethereum, Solana e stablecoins têm propostas e riscos diferentes." },
  { titulo: "Bitcoin", nivel: "Iniciante", resumo: "Criptoativo escasso usado como reserva digital por parte do mercado.", detalhes: "Tem oferta limitada, alta volatilidade e não distribui dividendos. Seu preço depende de adoção, liquidez e narrativa macro." },
  { titulo: "Ethereum", nivel: "Intermediário", resumo: "Rede de contratos inteligentes usada por aplicações descentralizadas.", detalhes: "Permite DeFi, NFTs, tokens e staking. Seu risco inclui concorrência, regulação e mudanças tecnológicas." },
  { titulo: "Day trade", nivel: "Avançado", resumo: "Compra e venda no mesmo dia.", detalhes: "É uma operação de alto risco, exige disciplina e tem tributação específica, sem a isenção mensal de swing trade em ações." },
  { titulo: "Swing trade", nivel: "Intermediário", resumo: "Operação que dura mais de um dia e busca movimentos de curto ou médio prazo.", detalhes: "O investidor precisa controlar preço médio, custos, risco e imposto sobre lucro." },
  { titulo: "Buy and hold", nivel: "Iniciante", resumo: "Estratégia de comprar bons ativos e manter por muitos anos.", detalhes: "O foco é qualidade, reinvestimento de dividendos, crescimento de lucros e paciência." },
  { titulo: "Dividendos", nivel: "Iniciante", resumo: "Parte do lucro distribuída aos acionistas ou cotistas.", detalhes: "São importantes para renda passiva, mas não devem ser analisados sem lucro, dívida, caixa e sustentabilidade." },
  { titulo: "Renda passiva", nivel: "Iniciante", resumo: "Fluxo de renda gerado por ativos, sem depender diretamente do trabalho diário.", detalhes: "Pode vir de dividendos, juros, aluguéis, FIIs, renda fixa e, com cautela, staking." }
];

export const taxRules: TaxRule[] = [
  { categoria: "Ações - swing trade", aliquota: "15% sobre lucro", isencao: "Vendas de ações até R$ 20 mil no mês podem ser isentas.", responsabilidade: "Investidor apura e paga DARF quando houver imposto.", alerta: "Prejuízos podem ser compensados com lucros futuros da mesma classe." },
  { categoria: "Ações - day trade", aliquota: "20% sobre lucro", isencao: "Não há isenção mensal.", responsabilidade: "Investidor apura DARF; há IRRF simbólico retido na fonte.", alerta: "Separe day trade de operações comuns no controle de imposto." },
  { categoria: "FIIs", aliquota: "20% sobre lucro na venda", isencao: "Não há isenção de R$ 20 mil para venda de cotas.", responsabilidade: "Investidor paga DARF sobre ganho de capital.", alerta: "Rendimentos mensais de FIIs podem ser isentos se cumprirem requisitos legais." },
  { categoria: "ETFs", aliquota: "15% ou regra específica conforme tipo", isencao: "Em geral, não há isenção mensal para ETFs.", responsabilidade: "Investidor apura e paga DARF.", alerta: "ETFs internacionais via B3 seguem regras brasileiras do produto negociado." },
  { categoria: "Criptomoedas", aliquota: "Ganho de capital progressivo", isencao: "Alienações mensais até R$ 35 mil podem ser isentas para pessoa física.", responsabilidade: "Investidor declara e recolhe imposto quando aplicável.", alerta: "Operações em exchanges estrangeiras e DeFi exigem controle detalhado." },
  { categoria: "Renda fixa", aliquota: "Tabela regressiva de IR, quando tributável", isencao: "LCI, LCA, CRI, CRA e alguns produtos podem ser isentos para pessoa física.", responsabilidade: "Normalmente a instituição retém IR na fonte.", alerta: "Mesmo com retenção automática, os saldos e rendimentos entram na declaração anual." },
  { categoria: "Investimentos internacionais", aliquota: "Regras de exterior e ganho de capital", isencao: "Depende do tipo de ativo, jurisdição e regra vigente.", responsabilidade: "Investidor deve declarar bens, rendimentos e ganhos.", alerta: "Dividendos no exterior podem sofrer retenção no país de origem." },
  { categoria: "Staking", aliquota: "Pode envolver rendimento e ganho de capital", isencao: "Depende da natureza da operação e do volume alienado.", responsabilidade: "Investidor precisa registrar recebimentos, preço de aquisição e venda.", alerta: "Guarde histórico de transações, carteira, exchange, taxas e comprovantes." }
];

export const macroCards = [
  { nome: "Federal Reserve", valor: "Juros altos por mais tempo", icon: LineChart, detalhe: "Impacta dólar, bolsas globais, crédito e apetite por risco." },
  { nome: "Banco Central Europeu", valor: "Inflação e crescimento fraco", icon: AreaChart, detalhe: "Afeta euro, títulos soberanos e empresas exportadoras." },
  { nome: "Banco Central do Brasil", valor: "Selic, IPCA e fiscal", icon: PiggyBank, detalhe: "Define grande parte do retorno esperado em renda fixa e bolsa local." },
  { nome: "SEC", valor: "Regulação de ETFs e cripto", icon: ShieldCheck, detalhe: "Influência direta sobre fundos, exchanges e liquidez institucional." },
  { nome: "MiCA", valor: "Marco regulatório europeu", icon: Globe2, detalhe: "Traz regras para stablecoins, prestadores de serviço e proteção ao investidor." },
  { nome: "FATF", valor: "Prevenção a lavagem de dinheiro", icon: Search, detalhe: "Afeta compliance de exchanges, custodiante e fluxos internacionais." }
];

export const premiumInstitutions = [
  "BlackRock",
  "Vanguard",
  "Goldman Sachs",
  "JP Morgan",
  "Morgan Stanley",
  "BTG Pactual"
];

export const cryptoIndicators = [
  { ativo: "Bitcoin", risco: "Alto", valorizacao: "+142% em 12m", tese: "Reserva digital, escassez programada e adoção institucional." },
  { ativo: "Ethereum", risco: "Alto", valorizacao: "+88% em 12m", tese: "Contratos inteligentes, staking e ecossistema DeFi." },
  { ativo: "Solana", risco: "Muito alto", valorizacao: "+210% em 12m", tese: "Alta performance, aplicações on-chain e grande volatilidade." },
  { ativo: "Stablecoins", risco: "Médio", valorizacao: "Atreladas ao dólar", tese: "Dolarização, liquidez e uso em estratégias conservadoras de cripto." },
  { ativo: "ETF de Bitcoin", risco: "Alto", valorizacao: "Segue BTC", tese: "Acesso regulado e operacionalmente mais simples ao Bitcoin." },
  { ativo: "ETF de Ethereum", risco: "Alto", valorizacao: "Segue ETH", tese: "Exposição à rede Ethereum via veículo tradicional." }
];

export const freeFeatures = [
  "Ações da B3",
  "Todos os FIIs",
  "Histórico de dividendos",
  "Dividendos futuros anunciados",
  "Crescimento desde IPO",
  "Gráficos históricos",
  "Simulador de juros compostos",
  "Educação financeira",
  "Criptomoedas e staking",
  "Renda fixa, ETFs e dolarização",
  "Pesquisa de ativos",
  "Dashboard moderno"
];

export const apiIntegrations = [
  { nome: "Brapi", uso: "Cotações, fundamentos e tickers brasileiros." },
  { nome: "Banco Central API", uso: "Selic, CDI, IPCA, câmbio e séries macroeconômicas." },
  { nome: "CoinGecko API", uso: "Preços, market cap, histórico e dados de criptoativos." },
  { nome: "Finnhub", uso: "Ações internacionais, notícias e calendário corporativo." },
  { nome: "Alpha Vantage", uso: "Séries históricas globais e indicadores técnicos." },
  { nome: "OpenAI API", uso: "Assistente de IA, resumo de mercado e educação personalizada." }
];

export const dividendRanking = assets
  .filter((asset) => asset.dividendYield > 0)
  .sort((a, b) => b.dividendYield - a.dividendYield);

export const fiiRanking = assets
  .filter((asset) => asset.tipo === "FII")
  .sort((a, b) => b.dividendYield - a.dividendYield);

export const marketSignals = [
  { label: "Patrimônio monitorado", value: "R$ 174.600", trend: "+18,4%" },
  { label: "Renda passiva anualizada", value: "R$ 22.480", trend: "+12,1%" },
  { label: "Yield médio da carteira", value: "8,9%", trend: "+0,7 p.p." },
  { label: "Exposição internacional", value: "24%", trend: "+4,0 p.p." }
];

export const professionalCharts = [
  { label: "Renda fixa", value: 34 },
  { label: "Ações BR", value: 26 },
  { label: "FIIs", value: 18 },
  { label: "Exterior", value: 14 },
  { label: "Cripto", value: 8 }
];

export const dashboardWidgets = [
  { titulo: "Radar de dividendos", descricao: "Próximos pagamentos, data com, data ex e recorrência.", icon: Coins },
  { titulo: "Análise de risco", descricao: "Volatilidade, concentração, liquidez e correlação entre ativos.", icon: BarChart3 },
  { titulo: "IA futura", descricao: "Estrutura preparada para explicar carteira, impostos e oportunidades.", icon: LockKeyhole },
  { titulo: "Alertas em tempo real", descricao: "Preço-alvo, fatos relevantes, juros, câmbio e cripto.", icon: TrendingUp }
];
