export type ProviderName =
  | "brapi"
  | "banco-central"
  | "coingecko"
  | "finnhub"
  | "alpha-vantage"
  | "openai";

type ApiProvider = {
  name: ProviderName;
  baseUrl: string;
  envKey?: string;
  enabled: boolean;
};

export const apiProviders: ApiProvider[] = [
  { name: "brapi", baseUrl: "https://brapi.dev/api", envKey: "BRAPI_TOKEN", enabled: false },
  { name: "banco-central", baseUrl: "https://api.bcb.gov.br/dados/serie/bcdata.sgs", enabled: false },
  { name: "coingecko", baseUrl: "https://api.coingecko.com/api/v3", envKey: "COINGECKO_API_KEY", enabled: false },
  { name: "finnhub", baseUrl: "https://finnhub.io/api/v1", envKey: "FINNHUB_API_KEY", enabled: false },
  { name: "alpha-vantage", baseUrl: "https://www.alphavantage.co/query", envKey: "ALPHA_VANTAGE_API_KEY", enabled: false },
  { name: "openai", baseUrl: "https://api.openai.com/v1", envKey: "OPENAI_API_KEY", enabled: false }
];

export type NormalizedAssetSearch = {
  ticker: string;
  name: string;
  type: string;
  price: number | null;
  changePercent: number | null;
  source: "brapi" | "mock";
};

export type MarketQuote = {
  symbol: string;
  name: string;
  category: "Ação" | "FII" | "ETF" | "Cripto" | "Moeda" | "Índice";
  price: number | null;
  currency: "BRL" | "USD";
  changePercent24h: number | null;
  source: "brapi" | "coingecko" | "mock";
  updatedAt: string;
};

export type MarketNews = {
  id: string;
  title: string;
  source: string;
  url: string;
  publishedAt: string;
  category: "Ações" | "Cripto" | "Macro" | "Brasil" | "Global";
  impact: "Alto" | "Médio" | "Baixo";
  summary: string;
  related: string[];
  provider: "finnhub" | "newsapi" | "mock";
};

export type PricePoint = {
  date: string;
  open: number | null;
  high: number | null;
  low: number | null;
  close: number;
  volume: number | null;
};

export type DividendEvent = {
  type: string;
  label: string;
  amount: number;
  approvedOn: string | null;
  lastDatePrior: string | null;
  paymentDate: string | null;
  status: "Pago" | "Em aberto" | "Sem data";
};

export type NormalizedAssetDetails = {
  ticker: string;
  name: string;
  currency: string;
  price: number | null;
  change: number | null;
  changePercent: number | null;
  marketCap: number | null;
  volume: number | null;
  dayHigh: number | null;
  dayLow: number | null;
  fiftyTwoWeekHigh: number | null;
  fiftyTwoWeekLow: number | null;
  dividendYield: number | null;
  sector: string | null;
  industry: string | null;
  website: string | null;
  summary: string | null;
  updatedAt: string;
  source: "brapi" | "mock";
  prices: PricePoint[];
  dividends: DividendEvent[];
};

type BrapiQuote = Record<string, unknown>;

export async function fetchMarketSnapshot() {
  return {
    source: process.env.BRAPI_TOKEN ? "brapi-ready" : "mock-with-brapi-fallback",
    updatedAt: new Date().toISOString(),
    status: "ready-for-real-time-apis",
    providers: apiProviders.map((provider) => ({
      ...provider,
      enabled: Boolean(provider.envKey ? process.env[provider.envKey] : true)
    }))
  };
}

export async function searchAssets(query: string): Promise<NormalizedAssetSearch[]> {
  const normalized = normalizeSearchQuery(query);
  const ticker = detectTicker(normalized);

  if (!ticker) {
    return localSearch(normalized);
  }

  try {
    const data = await fetchBrapiQuote(ticker, "1mo", "1d", false);
    const quote = firstResult(data);
    if (!quote) return localSearch(normalized);

    return [normalizeSearchResult(quote)];
  } catch {
    return localSearch(normalized);
  }
}

export async function fetchAssetDetails(ticker: string): Promise<NormalizedAssetDetails> {
  const cleanTicker = sanitizeTicker(ticker);

  try {
    const data = await fetchBrapiQuote(
      cleanTicker,
      "5y",
      "1mo",
      true,
      "summaryProfile,defaultKeyStatistics,financialData"
    );
    const quote = firstResult(data);

    if (!quote) {
      return mockAssetDetails(cleanTicker);
    }

    return normalizeAssetDetails(quote);
  } catch {
    return mockAssetDetails(cleanTicker);
  }
}

export async function fetchLiveQuotes(symbols: string[]): Promise<MarketQuote[]> {
  const cleanSymbols = symbols.map(sanitizeTicker).filter(Boolean);
  const brSymbols = cleanSymbols.filter((symbol) => !cryptoSymbolToId(symbol));
  const cryptoSymbols = cleanSymbols.filter((symbol) => cryptoSymbolToId(symbol));
  const groups = await Promise.all([
    fetchBrapiQuotes(brSymbols).catch(() => mockQuotes(brSymbols)),
    fetchCoinGeckoQuotes(cryptoSymbols).catch(() => mockQuotes(cryptoSymbols))
  ]);

  return groups.flat();
}

export async function fetchMarketNews(category = "todos"): Promise<MarketNews[]> {
  const news = await fetchFinnhubNews(category).catch(async () => fetchNewsApiNews(category).catch(() => mockNews()));
  return news.length ? news : mockNews();
}

async function fetchBrapiQuote(
  ticker: string,
  range: string,
  interval: string,
  dividends: boolean,
  modules?: string
) {
  const url = new URL(`https://brapi.dev/api/quote/${sanitizeTicker(ticker)}`);
  url.searchParams.set("range", range);
  url.searchParams.set("interval", interval);
  if (dividends) url.searchParams.set("dividends", "true");
  if (modules) url.searchParams.set("modules", modules);
  if (process.env.BRAPI_TOKEN) url.searchParams.set("token", process.env.BRAPI_TOKEN);

  const response = await fetch(url, {
    cache: "no-store",
    next: { revalidate: 0 },
    headers: process.env.BRAPI_TOKEN
      ? { Authorization: `Bearer ${process.env.BRAPI_TOKEN}` }
      : undefined
  });

  if (!response.ok) {
    throw new Error(`Brapi respondeu ${response.status}`);
  }

  return response.json() as Promise<{ results?: BrapiQuote[] }>;
}

async function fetchBrapiQuotes(symbols: string[]): Promise<MarketQuote[]> {
  if (!symbols.length) return [];

  const url = new URL(`https://brapi.dev/api/quote/${symbols.join(",")}`);
  if (process.env.BRAPI_TOKEN) url.searchParams.set("token", process.env.BRAPI_TOKEN);

  const response = await fetch(url, {
    cache: "no-store",
    next: { revalidate: 0 },
    headers: process.env.BRAPI_TOKEN ? { Authorization: `Bearer ${process.env.BRAPI_TOKEN}` } : undefined
  });

  if (!response.ok) throw new Error(`Brapi respondeu ${response.status}`);

  const data = await response.json() as { results?: BrapiQuote[] };
  const updatedAt = new Date().toISOString();

  return (data.results ?? []).map((quote) => ({
    symbol: stringValue(quote.symbol) ?? "B3",
    name: stringValue(quote.shortName) ?? stringValue(quote.longName) ?? "Ativo B3",
    category: inferB3Category(stringValue(quote.symbol) ?? ""),
    price: numberValue(quote.regularMarketPrice),
    currency: "BRL",
    changePercent24h: numberValue(quote.regularMarketChangePercent),
    source: "brapi",
    updatedAt
  }));
}

async function fetchCoinGeckoQuotes(symbols: string[]): Promise<MarketQuote[]> {
  const ids = symbols.map(cryptoSymbolToId).filter((id): id is string => Boolean(id));
  if (!ids.length) return [];

  const url = new URL("https://api.coingecko.com/api/v3/simple/price");
  url.searchParams.set("ids", ids.join(","));
  url.searchParams.set("vs_currencies", "brl,usd");
  url.searchParams.set("include_24hr_change", "true");
  url.searchParams.set("include_last_updated_at", "true");

  const headers: HeadersInit = process.env.COINGECKO_API_KEY
    ? { "x-cg-demo-api-key": process.env.COINGECKO_API_KEY }
    : {};

  const response = await fetch(url, {
    cache: "no-store",
    next: { revalidate: 0 },
    headers
  });

  if (!response.ok) throw new Error(`CoinGecko respondeu ${response.status}`);

  const data = await response.json() as Record<string, Record<string, number>>;

  return ids.map((id) => {
    const symbol = coinIdToSymbol(id);
    const row = data[id] ?? {};
    const timestamp = row.last_updated_at ? new Date(row.last_updated_at * 1000).toISOString() : new Date().toISOString();

    return {
      symbol,
      name: cryptoName(symbol),
      category: "Cripto",
      price: numberValue(row.brl),
      currency: "BRL",
      changePercent24h: numberValue(row.brl_24h_change),
      source: "coingecko",
      updatedAt: timestamp
    };
  });
}

async function fetchFinnhubNews(category: string): Promise<MarketNews[]> {
  if (!process.env.FINNHUB_API_KEY) return [];

  const url = new URL("https://finnhub.io/api/v1/news");
  url.searchParams.set("category", category === "cripto" ? "crypto" : "general");
  url.searchParams.set("token", process.env.FINNHUB_API_KEY);

  const response = await fetch(url, { cache: "no-store", next: { revalidate: 0 } });
  if (!response.ok) throw new Error(`Finnhub respondeu ${response.status}`);

  const rows = await response.json() as Array<Record<string, unknown>>;
  return rows.slice(0, 24).map((row, index) => normalizeNewsItem(row, index, "finnhub"));
}

async function fetchNewsApiNews(category: string): Promise<MarketNews[]> {
  if (!process.env.NEWS_API_KEY) return [];

  const query = category === "cripto"
    ? "bitcoin OR ethereum OR crypto"
    : "mercado financeiro OR ações OR bolsa OR juros OR inflação OR dólar";
  const url = new URL("https://newsapi.org/v2/everything");
  url.searchParams.set("q", query);
  url.searchParams.set("language", "pt");
  url.searchParams.set("sortBy", "publishedAt");
  url.searchParams.set("pageSize", "24");
  url.searchParams.set("apiKey", process.env.NEWS_API_KEY);

  const response = await fetch(url, { cache: "no-store", next: { revalidate: 0 } });
  if (!response.ok) throw new Error(`NewsAPI respondeu ${response.status}`);

  const data = await response.json() as { articles?: Array<Record<string, unknown>> };
  return (data.articles ?? []).map((row, index) => normalizeNewsItem(row, index, "newsapi"));
}

function normalizeNewsItem(row: Record<string, unknown>, index: number, provider: "finnhub" | "newsapi"): MarketNews {
  const title =
    stringValue(row.headline) ??
    stringValue(row.title) ??
    "Notícia de mercado";
  const summary =
    stringValue(row.summary) ??
    stringValue(row.description) ??
    "Acompanhe o evento e avalie o impacto em juros, câmbio, bolsa e cripto.";
  const source =
    stringValue(row.source) ??
    stringValue(objectValue(row.source)?.name) ??
    provider;
  const url = stringValue(row.url) ?? "#";
  const datetime =
    numberValue(row.datetime) ? new Date(Number(row.datetime) * 1000).toISOString() :
    stringValue(row.publishedAt) ?? new Date().toISOString();
  const category = inferNewsCategory(`${title} ${summary}`);

  return {
    id: `${provider}-${index}-${title.slice(0, 18)}`,
    title,
    source,
    url,
    publishedAt: datetime,
    category,
    impact: inferImpact(`${title} ${summary}`),
    summary,
    related: inferRelatedAssets(`${title} ${summary}`),
    provider
  };
}

function normalizeSearchResult(quote: BrapiQuote): NormalizedAssetSearch {
  return {
    ticker: stringValue(quote.symbol) ?? "PETR4",
    name: stringValue(quote.longName) ?? stringValue(quote.shortName) ?? "Ativo B3",
    type: stringValue(quote.quoteType) ?? "Ativo",
    price: numberValue(quote.regularMarketPrice),
    changePercent: numberValue(quote.regularMarketChangePercent),
    source: "brapi"
  };
}

function normalizeAssetDetails(quote: BrapiQuote): NormalizedAssetDetails {
  const summaryProfile = objectValue(quote.summaryProfile);
  const defaultStats = objectValue(quote.defaultKeyStatistics);
  const dividendYield =
    numberValue(defaultStats?.dividendYield) ??
    numberValue(defaultStats?.trailingAnnualDividendYield) ??
    numberValue(quote.dividendYield);

  return {
    ticker: stringValue(quote.symbol) ?? "PETR4",
    name: stringValue(quote.longName) ?? stringValue(quote.shortName) ?? "Ativo B3",
    currency: stringValue(quote.currency) ?? "BRL",
    price: numberValue(quote.regularMarketPrice),
    change: numberValue(quote.regularMarketChange),
    changePercent: numberValue(quote.regularMarketChangePercent),
    marketCap: numberValue(quote.marketCap),
    volume: numberValue(quote.regularMarketVolume),
    dayHigh: numberValue(quote.regularMarketDayHigh),
    dayLow: numberValue(quote.regularMarketDayLow),
    fiftyTwoWeekHigh: numberValue(quote.fiftyTwoWeekHigh),
    fiftyTwoWeekLow: numberValue(quote.fiftyTwoWeekLow),
    dividendYield: dividendYield && dividendYield < 1 ? dividendYield * 100 : dividendYield,
    sector: stringValue(summaryProfile?.sector),
    industry: stringValue(summaryProfile?.industry),
    website: stringValue(summaryProfile?.website),
    summary: stringValue(summaryProfile?.longBusinessSummary),
    updatedAt: new Date().toISOString(),
    source: "brapi",
    prices: normalizePrices(quote.historicalDataPrice),
    dividends: normalizeDividends(quote.dividendsData)
  };
}

function normalizePrices(value: unknown): PricePoint[] {
  if (!Array.isArray(value)) return mockPrices();

  return value
    .map((point) => {
      const row = objectValue(point);
      const timestamp = numberValue(row?.date);
      const close = numberValue(row?.close) ?? numberValue(row?.adjustedClose);
      if (!timestamp || close === null) return null;

      return {
        date: new Date(timestamp * 1000).toISOString().slice(0, 10),
        open: numberValue(row?.open),
        high: numberValue(row?.high),
        low: numberValue(row?.low),
        close,
        volume: numberValue(row?.volume)
      };
    })
    .filter((point): point is PricePoint => Boolean(point));
}

function normalizeDividends(value: unknown): DividendEvent[] {
  const data = objectValue(value);
  const cashDividends = Array.isArray(data?.cashDividends) ? data.cashDividends : [];
  const stockDividends = Array.isArray(data?.stockDividends) ? data.stockDividends : [];

  return [...cashDividends, ...stockDividends]
    .map((event) => {
      const row = objectValue(event);
      const paymentDate = stringValue(row?.paymentDate);
      const amount = numberValue(row?.rate) ?? numberValue(row?.amount) ?? 0;
      const status = !paymentDate
        ? "Sem data"
        : new Date(`${paymentDate}T12:00:00`) > new Date()
          ? "Em aberto"
          : "Pago";

      return {
        type: stringValue(row?.type) ?? "Provento",
        label: stringValue(row?.label) ?? "Dividendo/JCP",
        amount,
        approvedOn: stringValue(row?.approvedOn),
        lastDatePrior: stringValue(row?.lastDatePrior),
        paymentDate,
        status
      } satisfies DividendEvent;
    })
    .sort((a, b) => (b.paymentDate ?? b.approvedOn ?? "").localeCompare(a.paymentDate ?? a.approvedOn ?? ""));
}

function firstResult(data: { results?: BrapiQuote[] }) {
  return Array.isArray(data.results) ? data.results[0] : undefined;
}

function normalizeSearchQuery(query: string) {
  return query
    .trim()
    .toUpperCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function detectTicker(query: string) {
  const aliases: Record<string, string> = {
    PETROBRAS: "PETR4",
    PETROLEO: "PETR4",
    PETR: "PETR4",
    VALE: "VALE3",
    ITAU: "ITUB4",
    "BANCO DO BRASIL": "BBAS3"
  };

  const explicitTicker = query.match(/\b[A-Z]{4}\d{1,2}\b/)?.[0];
  if (explicitTicker) return explicitTicker;

  return Object.entries(aliases).find(([alias]) => query.includes(alias))?.[1] ?? null;
}

function localSearch(query: string): NormalizedAssetSearch[] {
  const local = [
    { ticker: "PETR4", name: "Petrobras PN", type: "Ação", price: 38.42, changePercent: 1.84 },
    { ticker: "PETR3", name: "Petrobras ON", type: "Ação", price: 41.2, changePercent: 1.52 },
    { ticker: "VALE3", name: "Vale ON", type: "Ação", price: 62.18, changePercent: -0.72 },
    { ticker: "ITUB4", name: "Itaú Unibanco PN", type: "Ação", price: 34.91, changePercent: 0.96 },
    { ticker: "HGLG11", name: "CSHG Logística", type: "FII", price: 162.45, changePercent: 0.34 }
  ];

  return local
    .filter((item) => `${item.ticker} ${item.name} ${item.type}`.toUpperCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").includes(query || "PETR"))
    .map((item) => ({ ...item, source: "mock" as const }));
}

function mockQuotes(symbols: string[]): MarketQuote[] {
  const updatedAt = new Date().toISOString();
  const fallback: Record<string, Omit<MarketQuote, "updatedAt">> = {
    PETR4: { symbol: "PETR4", name: "Petrobras PN", category: "Ação", price: 43.44, currency: "BRL", changePercent24h: 0.09, source: "mock" },
    VALE3: { symbol: "VALE3", name: "Vale ON", category: "Ação", price: 62.18, currency: "BRL", changePercent24h: -0.72, source: "mock" },
    ITUB4: { symbol: "ITUB4", name: "Itaú Unibanco PN", category: "Ação", price: 34.91, currency: "BRL", changePercent24h: 0.96, source: "mock" },
    HGLG11: { symbol: "HGLG11", name: "CSHG Logística", category: "FII", price: 162.45, currency: "BRL", changePercent24h: 0.34, source: "mock" },
    BTC: { symbol: "BTC", name: "Bitcoin", category: "Cripto", price: 355000, currency: "BRL", changePercent24h: 2.42, source: "mock" },
    ETH: { symbol: "ETH", name: "Ethereum", category: "Cripto", price: 18150, currency: "BRL", changePercent24h: 1.94, source: "mock" },
    SOL: { symbol: "SOL", name: "Solana", category: "Cripto", price: 820, currency: "BRL", changePercent24h: -1.12, source: "mock" }
  };

  return symbols
    .map((symbol) => fallback[symbol] ?? {
      symbol,
      name: symbol,
      category: cryptoSymbolToId(symbol) ? "Cripto" as const : "Ação" as const,
      price: null,
      currency: "BRL" as const,
      changePercent24h: null,
      source: "mock" as const
    })
    .map((quote) => ({ ...quote, updatedAt }));
}

function mockNews(): MarketNews[] {
  const now = new Date();
  return [
    {
      id: "mock-selic",
      title: "Juros seguem no centro da precificação de bolsa e renda fixa",
      source: "InvestBrasil Pro",
      url: "#",
      publishedAt: new Date(now.getTime() - 38 * 60 * 1000).toISOString(),
      category: "Macro",
      impact: "Alto",
      summary: "A curva de juros continua influenciando bancos, varejo, FIIs e ativos de crescimento. O investidor deve acompanhar inflação e comunicação do Banco Central.",
      related: ["IBOV", "IFIX", "DI"],
      provider: "mock"
    },
    {
      id: "mock-petrobras",
      title: "Petróleo e câmbio mantêm Petrobras no radar dos investidores",
      source: "InvestBrasil Pro",
      url: "#",
      publishedAt: new Date(now.getTime() - 74 * 60 * 1000).toISOString(),
      category: "Ações",
      impact: "Médio",
      summary: "Movimentos no Brent, no dólar e na política de dividendos podem alterar expectativas para PETR3 e PETR4.",
      related: ["PETR4", "PETR3", "USD"],
      provider: "mock"
    },
    {
      id: "mock-bitcoin",
      title: "Bitcoin reage a fluxo global e expectativa de juros nos EUA",
      source: "InvestBrasil Pro",
      url: "#",
      publishedAt: new Date(now.getTime() - 122 * 60 * 1000).toISOString(),
      category: "Cripto",
      impact: "Médio",
      summary: "A liquidez global e a demanda por ETFs seguem como variáveis importantes para BTC, ETH e demais criptoativos.",
      related: ["BTC", "ETH", "SOL"],
      provider: "mock"
    }
  ];
}

function cryptoSymbolToId(symbol: string) {
  const map: Record<string, string> = {
    BTC: "bitcoin",
    ETH: "ethereum",
    SOL: "solana",
    USDT: "tether",
    USDC: "usd-coin",
    BNB: "binancecoin",
    XRP: "ripple",
    ADA: "cardano"
  };

  return map[symbol] ?? null;
}

function coinIdToSymbol(id: string) {
  const map: Record<string, string> = {
    bitcoin: "BTC",
    ethereum: "ETH",
    solana: "SOL",
    tether: "USDT",
    "usd-coin": "USDC",
    binancecoin: "BNB",
    ripple: "XRP",
    cardano: "ADA"
  };

  return map[id] ?? id.toUpperCase();
}

function cryptoName(symbol: string) {
  const map: Record<string, string> = {
    BTC: "Bitcoin",
    ETH: "Ethereum",
    SOL: "Solana",
    USDT: "Tether",
    USDC: "USD Coin",
    BNB: "BNB",
    XRP: "XRP",
    ADA: "Cardano"
  };

  return map[symbol] ?? symbol;
}

function inferB3Category(symbol: string): MarketQuote["category"] {
  if (symbol.endsWith("11")) return "FII";
  if (symbol.includes("BOVA") || symbol.includes("IVVB")) return "ETF";
  return "Ação";
}

function inferNewsCategory(text: string): MarketNews["category"] {
  const value = normalizeSearchQuery(text);
  if (value.includes("BITCOIN") || value.includes("ETHEREUM") || value.includes("CRYPTO") || value.includes("CRIPTO")) return "Cripto";
  if (value.includes("SELIC") || value.includes("JUROS") || value.includes("INFLACAO") || value.includes("FED") || value.includes("BANCO CENTRAL")) return "Macro";
  if (value.includes("BRASIL") || value.includes("IBOV") || value.includes("PETROBRAS") || value.includes("VALE")) return "Brasil";
  if (value.includes("BOLSA") || value.includes("ACOES") || value.includes("DIVIDENDOS")) return "Ações";
  return "Global";
}

function inferImpact(text: string): MarketNews["impact"] {
  const value = normalizeSearchQuery(text);
  if (value.includes("FED") || value.includes("SELIC") || value.includes("INFLACAO") || value.includes("GUERRA") || value.includes("CRISE")) return "Alto";
  if (value.includes("PETROBRAS") || value.includes("BITCOIN") || value.includes("DOLAR") || value.includes("JUROS")) return "Médio";
  return "Baixo";
}

function inferRelatedAssets(text: string): string[] {
  const value = normalizeSearchQuery(text);
  const related = new Set<string>();
  if (value.includes("PETROBRAS") || value.includes("PETR")) related.add("PETR4");
  if (value.includes("VALE") || value.includes("MINERIO")) related.add("VALE3");
  if (value.includes("BANCO") || value.includes("ITA")) related.add("ITUB4");
  if (value.includes("BITCOIN") || value.includes("BTC")) related.add("BTC");
  if (value.includes("ETHEREUM") || value.includes("ETH")) related.add("ETH");
  if (value.includes("JUROS") || value.includes("SELIC")) related.add("DI");
  if (value.includes("DOLAR") || value.includes("CAMBIO")) related.add("USD");
  if (!related.size) related.add("IBOV");
  return Array.from(related).slice(0, 5);
}

function mockAssetDetails(ticker: string): NormalizedAssetDetails {
  return {
    ticker,
    name: ticker.startsWith("PETR") ? "Petrobras" : "Ativo B3",
    currency: "BRL",
    price: 38.42,
    change: 0.69,
    changePercent: 1.84,
    marketCap: 498_000_000_000,
    volume: 58_200_000,
    dayHigh: 39.12,
    dayLow: 37.88,
    fiftyTwoWeekHigh: 42.94,
    fiftyTwoWeekLow: 29.75,
    dividendYield: 13.7,
    sector: "Energia",
    industry: "Petróleo, gás e combustíveis",
    website: "https://petrobras.com.br",
    summary: "Dados demonstrativos usados quando a API real não está disponível ou não há token configurado.",
    updatedAt: new Date().toISOString(),
    source: "mock",
    prices: mockPrices(),
    dividends: [
      { type: "JCP", label: "Juros sobre capital próprio", amount: 0.52, approvedOn: "2025-11-07", lastDatePrior: "2025-11-21", paymentDate: "2026-02-20", status: "Pago" },
      { type: "Dividendo", label: "Dividendo", amount: 0.78, approvedOn: "2025-08-08", lastDatePrior: "2025-08-20", paymentDate: "2025-11-21", status: "Pago" },
      { type: "Dividendo", label: "Dividendo anunciado", amount: 0.64, approvedOn: "2026-05-10", lastDatePrior: "2026-06-05", paymentDate: "2026-08-20", status: "Em aberto" }
    ]
  };
}

function mockPrices(): PricePoint[] {
  return [
    { date: "2024-01-01", open: 31.2, high: 34.1, low: 30.8, close: 33.4, volume: 41000000 },
    { date: "2024-04-01", open: 33.4, high: 38.6, low: 32.9, close: 37.9, volume: 47000000 },
    { date: "2024-07-01", open: 37.9, high: 41.2, low: 35.8, close: 39.6, volume: 52000000 },
    { date: "2024-10-01", open: 39.6, high: 42.1, low: 36.4, close: 38.1, volume: 49500000 },
    { date: "2025-01-01", open: 38.1, high: 40.8, low: 34.9, close: 36.7, volume: 50100000 },
    { date: "2025-04-01", open: 36.7, high: 39.4, low: 34.7, close: 38.42, volume: 58200000 }
  ];
}

function sanitizeTicker(ticker: string) {
  return ticker.trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
}

function objectValue(value: unknown) {
  return typeof value === "object" && value !== null ? (value as Record<string, unknown>) : undefined;
}

function stringValue(value: unknown) {
  return typeof value === "string" && value.length > 0 ? value : null;
}

function numberValue(value: unknown) {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}
