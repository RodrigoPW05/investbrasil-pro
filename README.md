# InvestBrasil Pro

Plataforma profissional de investimentos em português do Brasil, construída com Next.js, React, TypeScript, TailwindCSS, Recharts e Lucide React.

## Módulos

- Página inicial com visual premium e dashboard resumido
- Modo Iniciante com educação financeira didática
- Modo Avançado com radar institucional e macro global
- Área Gratuita com busca, rankings, gráficos e ativos
- Área Premium com paywall visual e comparação de planos
- Simulador de juros compostos com inflação
- Tributação brasileira com exemplos, DARF, isenções e alertas
- Criptomoedas, staking, ETFs cripto e riscos
- Dividendos, FIIs, macroeconomia e área institucional
- Estrutura para APIs reais e IA integrada futuramente

## Como rodar

```bash
npm install
npm run dev
```

Depois acesse `http://localhost:3000`.

## Integrações preparadas

Configure as chaves no `.env.local` usando `.env.example` como base. A camada inicial fica em `src/services/market-api.ts` e a rota de teste fica em `src/app/api/market/snapshot/route.ts`.

Provedores planejados:

- Brapi para ativos brasileiros
- Banco Central API para Selic, CDI, IPCA e câmbio
- CoinGecko para criptoativos
- Finnhub para ações internacionais e notícias
- Alpha Vantage para séries históricas
- OpenAI API para assistente financeiro e explicações personalizadas

## Dados reais de ativos

A busca inteligente usa a API interna `/api/assets/search?q=dividendos%20petrobras`. Ao encontrar Petrobras, abre `/ativos/PETR4`, que consulta:

```text
https://brapi.dev/api/quote/PETR4?range=5y&interval=1mo&dividends=true&modules=summaryProfile,defaultKeyStatistics,financialData
```

Para produção, crie `.env.local` com:

```bash
BRAPI_TOKEN=seu_token_da_brapi
```

Sem token ou se a API falhar, a página cai para dados de demonstração para não quebrar a experiência.

## Cotações e notícias

Rotas internas adicionadas:

```text
/api/quotes?symbols=PETR4,VALE3,BTC,ETH,SOL
/api/news?category=todos
```

As cotações usam Brapi para B3 e CoinGecko para cripto. As notícias usam Finnhub ou NewsAPI quando houver chave; sem chave, a interface mantém cards demonstrativos.

```bash
BRAPI_TOKEN=seu_token_da_brapi
COINGECKO_API_KEY=sua_chave_coingecko
FINNHUB_API_KEY=sua_chave_finnhub
NEWS_API_KEY=sua_chave_newsapi
```

## Observação tributária

O conteúdo tributário é educativo e deve ser validado com contador em casos reais. Foram usadas referências públicas da Receita Federal sobre bolsa de valores, isenções, retenções e FIIs:

- https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/pagamento/renda-variavel/bolsa-de-valores-1
- https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/pagamento/renda-variavel/bolsa-de-valores-1/isencoes
- https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/pagamento/renda-variavel/bolsa-de-valores-1/retencoes
- https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/pagamento/renda-variavel/fundos-de-investimento-no-brasil
