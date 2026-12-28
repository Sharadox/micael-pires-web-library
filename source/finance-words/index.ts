import type {
  FinanceAssetKind,
  FinancePlace,
  FinanceTransactionKind,
} from "@sharadox/micael-pires-web-library/finance-summary/type";
import type { FinanceTaxStatus } from "@sharadox/micael-pires-web-library/finance-tax-year/type";
import type { HealthText } from "@sharadox/micael-pires-web-library/health-locale/type";

/** What a word list of a fixed set of names looks like. */
type NameWords<Name extends string> = Readonly<Record<Name, HealthText>>;

/** The names of the asset kinds. */
export const ASSET_KIND_WORDS: NameWords<FinanceAssetKind> = {
  crypto: { en: "Crypto", pt: "Cripto" },
  stablecoin: { en: "Stablecoins", pt: "Stablecoins" },
  stock: { en: "Stocks", pt: "Ações" },
  etf: { en: "ETFs", pt: "ETF" },
};

/** The names of the kinds of place. */
export const PLACE_KIND_WORDS: NameWords<FinancePlace["kind"]> = {
  exchange: { en: "Exchange", pt: "Corretora de Cripto" },
  broker: { en: "Broker", pt: "Corretora" },
  "hardware-wallet": { en: "Hardware Wallet", pt: "Carteira Física" },
  "software-wallet": { en: "Software Wallet", pt: "Carteira de Software" },
};

/** The names of the kinds of transaction. */
export const TRANSACTION_KIND_WORDS: NameWords<FinanceTransactionKind> = {
  deposit: { en: "Deposit", pt: "Depósito" },
  withdrawal: { en: "Withdrawal", pt: "Levantamento" },
  buy: { en: "Buy", pt: "Compra" },
  sell: { en: "Sell", pt: "Venda" },
  swap: { en: "Swap", pt: "Troca" },
  transfer: { en: "Transfer", pt: "Transferência" },
  fee: { en: "Fee", pt: "Comissão" },
  "staking-reward": { en: "Staking Reward", pt: "Recompensa de Staking" },
  interest: { en: "Interest", pt: "Juros" },
  dividend: { en: "Dividend", pt: "Dividendo" },
  "futures-result": { en: "Futures Result", pt: "Resultado de Futuros" },
};

/** The names of a tax year's states. */
export const TAX_STATUS_WORDS: NameWords<FinanceTaxStatus> = {
  declared: { en: "Declared", pt: "Declarado" },
  "in-progress": { en: "Year in Progress", pt: "Ano em Curso" },
  "not-declared": { en: "Not Declared Yet", pt: "Ainda Não Declarado" },
};

/**
 * Every word of the Finance area, in American English and European Portuguese: the states, the sections (each with
 * the sentence under its title), the cards, the tables' headers, filters and paging, the tax notes and the prices.
 *
 * @example
 * FINANCE_WORDS.overview.valueNow.pt; // "Valor Agora"
 */
export const FINANCE_WORDS = {
  sample: {
    badge: { en: "Sample Data", pt: "Dados de Exemplo" },
    title: { en: "Sample Data", pt: "Dados de Exemplo" },
    description: {
      en: "Made-up figures for trying the area: none of them are yours, and nothing here is real.",
      pt: "Valores inventados para experimentar a área: nenhum é seu, e nada aqui é real.",
    },
  },
  state: {
    loading: { en: "Opening Your Figures…", pt: "A Abrir os Seus Valores…" },
    lockedTitle: { en: "Your Data Is Locked", pt: "Os Seus Dados Estão Trancados" },
    lockedDescription: {
      en: "Your investment figures are end-to-end encrypted. Unlock them on this device to see them; nobody else can, Sharadox included.",
      pt: "Os valores dos seus investimentos estão encriptados ponta a ponta. Desbloqueie-os neste dispositivo para os ver; mais ninguém consegue, nem a Sharadox.",
    },
    emptyTitle: { en: "Nothing Imported Yet", pt: "Ainda Nada Importado" },
    emptyDescription: {
      en: "The import reads your investment record, encrypts it for you alone and puts it in your Finance folder. Once it has run, your holdings, history, taxes and open questions show here.",
      pt: "A importação lê o registo dos seus investimentos, encripta-o só para si e coloca-o na sua pasta Finanças. Depois de correr, as suas posições, o histórico, os impostos e as questões em aberto aparecem aqui.",
    },
    errorTitle: { en: "Your Figures Can't Be Read", pt: "Não É Possível Ler os Seus Valores" },
    errorDescription: {
      en: "The Finance folder couldn't be opened or its contents failed their checks, so nothing is shown. Try again later, or run the import again.",
      pt: "Não foi possível abrir a pasta Finanças ou o seu conteúdo falhou as verificações, por isso nada é mostrado. Tente mais tarde, ou corra a importação de novo.",
    },
  },
  overview: {
    title: { en: "Overview", pt: "Resumo" },
    description: {
      en: "Your investments at a glance: what you put in, what it is worth now, and where it sits.",
      pt: "Os seus investimentos num relance: o que investiu, quanto vale agora e onde está.",
    },
    invested: { en: "Invested", pt: "Investido" },
    investedDescription: {
      en: "What you put in, minus what you took out.",
      pt: "O que depositou, menos o que levantou.",
    },
    valueNow: { en: "Value Now", pt: "Valor Agora" },
    valueNowDescription: {
      en: "What your holdings are worth at the latest prices.",
      pt: "Quanto valem as suas posições aos preços mais recentes.",
    },
    allTimeResult: { en: "All-Time Result", pt: "Resultado Total" },
    allTimeResultDescription: {
      en: "Value now plus what you took out, minus what you put in.",
      pt: "O valor agora mais o que levantou, menos o que depositou.",
    },
    realized: { en: "Realized", pt: "Realizado" },
    realizedDescription: {
      en: "The part of the result already closed: sales, futures and interest.",
      pt: "A parte do resultado já fechada: vendas, futuros e juros.",
    },
    byKind: { en: "By Kind", pt: "Por Tipo" },
    byKindDescription: {
      en: "Where the value sits: crypto, stablecoins, stocks and ETFs.",
      pt: "Onde está o valor: cripto, stablecoins, ações e ETF.",
    },
    byPlace: { en: "By Place", pt: "Por Local" },
    byPlaceDescription: {
      en: "Where the value is kept: exchanges, brokers and wallets.",
      pt: "Onde o valor está guardado: corretoras e carteiras.",
    },
    kind: { en: "Kind", pt: "Tipo" },
    place: { en: "Place", pt: "Local" },
    value: { en: "Value", pt: "Valor" },
    empty: { en: "No priced holdings yet.", pt: "Ainda sem posições com preço." },
    unpriced: {
      en: "{count} holdings have no price yet and are left out of the value.",
      pt: "{count} posições ainda não têm preço e ficam fora do valor.",
    },
  },
  price: {
    title: { en: "Prices", pt: "Preços" },
    description: {
      en: "Where the prices come from: CoinGecko for crypto, through your browser; stocks and ETFs show their last known price.",
      pt: "De onde vêm os preços: da CoinGecko para cripto, pelo seu navegador; ações e ETF mostram o último preço conhecido.",
    },
    loading: { en: "Reading Prices…", pt: "A Ler os Preços…" },
    ready: { en: "Prices Updated", pt: "Preços Atualizados" },
    unavailable: { en: "Prices Unavailable", pt: "Preços Indisponíveis" },
    readyAt: { en: "Prices from {time}.", pt: "Preços de {time}." },
    unavailableAt: {
      en: "Showing the last known prices, from {time}.",
      pt: "A mostrar os últimos preços conhecidos, de {time}.",
    },
    unavailableNone: {
      en: "No prices could be read yet: values show once they can.",
      pt: "Ainda não foi possível ler preços: os valores aparecem quando for possível.",
    },
    privacy: {
      en: "Every time, your browser asks CoinGecko for the prices of about fifty of the largest coins together with yours, so a request never singles out what you hold. Nothing else is sent: no cookies, no account, not even this page's address. Prices are kept in memory only, and asked for at most once a minute.",
      pt: "Sempre que pede, o seu navegador pergunta à CoinGecko os preços de cerca de cinquenta das maiores moedas junto com as suas, para que um pedido nunca destaque o que tem. Nada mais é enviado: nem cookies, nem conta, nem sequer o endereço desta página. Os preços ficam só em memória, e são pedidos no máximo uma vez por minuto.",
    },
    lastKnown: { en: "Last known on {date}", pt: "Último conhecido a {date}" },
  },
  holdings: {
    title: { en: "Holdings", pt: "Posições" },
    description: {
      en: "Everything you hold, place by place: how much, what it cost, what it is worth and its result.",
      pt: "Tudo o que tem, local a local: quanto, quanto custou, quanto vale e o seu resultado.",
    },
    loading: { en: "Loading Holdings…", pt: "A Carregar as Posições…" },
    asset: { en: "Asset", pt: "Ativo" },
    place: { en: "Place", pt: "Local" },
    network: { en: "Network", pt: "Rede" },
    quantity: { en: "Quantity", pt: "Quantidade" },
    cost: { en: "Cost", pt: "Custo" },
    value: { en: "Value", pt: "Valor" },
    result: { en: "Result", pt: "Resultado" },
    share: { en: "Share", pt: "Peso" },
    emptyTitle: { en: "No Holdings", pt: "Sem Posições" },
    emptyDescription: {
      en: "The record shows nothing held right now.",
      pt: "O registo não mostra nada em carteira neste momento.",
    },
  },
  history: {
    title: { en: "History", pt: "Histórico" },
    description: {
      en: "Every transaction in the record, newest first: filter it by year, kind, place or asset.",
      pt: "Todas as transações do registo, das mais recentes para as mais antigas: filtre por ano, tipo, local ou ativo.",
    },
    loading: { en: "Loading Transactions…", pt: "A Carregar as Transações…" },
    caption: { en: "Transactions", pt: "Transações" },
    date: { en: "Date", pt: "Data" },
    kind: { en: "Kind", pt: "Tipo" },
    place: { en: "Place", pt: "Local" },
    asset: { en: "Asset", pt: "Ativo" },
    quantity: { en: "Quantity", pt: "Quantidade" },
    value: { en: "Value", pt: "Valor" },
    fee: { en: "Fee", pt: "Comissão" },
    detail: { en: "Details", pt: "Detalhes" },
    year: { en: "Year", pt: "Ano" },
    all: { en: "All", pt: "Todos" },
    clear: { en: "Clear Filters", pt: "Limpar Filtros" },
    count: { en: "{count} transactions", pt: "{count} transações" },
    page: { en: "Page {page} of {pages}", pt: "Página {page} de {pages}" },
    previous: { en: "Previous Page", pt: "Página Anterior" },
    next: { en: "Next Page", pt: "Página Seguinte" },
    paging: { en: "Pages", pt: "Páginas" },
    toPlace: { en: "To {place}", pt: "Para {place}" },
    forAsset: { en: "For {quantity} {asset}", pt: "Por {quantity} {asset}" },
    emptyTitle: { en: "No Transactions Match", pt: "Nenhuma Transação Corresponde" },
    emptyDescription: {
      en: "Change or clear the filters to see more.",
      pt: "Mude ou limpe os filtros para ver mais.",
    },
  },
  table: {
    actions: { en: "Actions", pt: "Ações" },
    sortBy: { en: "Sort By", pt: "Ordenar Por" },
    ascending: { en: "Ascending", pt: "Ascendente" },
    descending: { en: "Descending", pt: "Descendente" },
  },
  taxes: {
    title: { en: "Taxes", pt: "Impostos" },
    description: {
      en: "Your Portuguese tax figures year by year (category G), with what isn't declared yet.",
      pt: "Os seus valores para o IRS ano a ano (categoria G), com o que ainda não foi declarado.",
    },
    noteTitle: { en: "How Portugal Taxes These", pt: "Como Portugal Tributa Isto" },
    noteDescription: {
      en: "The rules in short, so the figures below make sense. This is not tax advice.",
      pt: "As regras em resumo, para os valores abaixo fazerem sentido. Isto não é aconselhamento fiscal.",
    },
    noteShort: {
      en: "Crypto held for less than 365 days: the gain is taxed at 28%, or added to your other income if you choose (Annex G).",
      pt: "Cripto detida menos de 365 dias: a mais-valia é tributada a 28%, ou englobada nos outros rendimentos, se escolher (Anexo G).",
    },
    noteLong: {
      en: "Crypto held for 365 days or more: the gain is exempt, but it is still declared (Annex G1).",
      pt: "Cripto detida 365 dias ou mais: a mais-valia está isenta, mas declara-se na mesma (Anexo G1).",
    },
    noteShares: {
      en: "Shares and ETFs: gains are taxed at 28% (or added to income); dividends too, and tax withheld abroad may be credited.",
      pt: "Ações e ETF: as mais-valias são tributadas a 28% (ou englobadas); os dividendos também, e o imposto retido no estrangeiro pode ser creditado.",
    },
    noteAdvice: {
      en: "These are estimates from your record, not tax advice: talk to an accountant before you declare anything.",
      pt: "São estimativas a partir do seu registo, não aconselhamento fiscal: fale com um contabilista antes de declarar.",
    },
    yearDescription: {
      en: "Category G figures for {year}, from your record.",
      pt: "Valores da categoria G em {year}, a partir do seu registo.",
    },
    exemptGain: { en: "Exempt Crypto Gain (Annex G1)", pt: "Mais-Valia Cripto Isenta (Anexo G1)" },
    taxableGain: { en: "Taxable Crypto Gain (Annex G)", pt: "Mais-Valia Cripto Tributável (Anexo G)" },
    cryptoLoss: { en: "Crypto Loss", pt: "Menos-Valia Cripto" },
    cryptoSales: { en: "Crypto Sales", pt: "Vendas de Cripto" },
    shareGain: { en: "Share Gain", pt: "Mais-Valia em Ações" },
    shareLoss: { en: "Share Loss", pt: "Menos-Valia em Ações" },
    dividends: { en: "Dividends", pt: "Dividendos" },
    withheld: { en: "Tax Withheld", pt: "Imposto Retido" },
    shareSales: { en: "Share Sales", pt: "Vendas de Ações" },
    estimate: { en: "Estimate at 28%", pt: "Estimativa a 28%" },
    undeclaredTitle: { en: "Not Declared Yet", pt: "Ainda Não Declarado" },
    undeclaredNote: {
      en: "Nothing urgent: go through these figures with an accountant, who confirms what to declare and how, late if need be.",
      pt: "Nada urgente: reveja estes valores com um contabilista, que confirma o que declarar e como, mesmo que fora de prazo.",
    },
    none: { en: "No tax years in the record yet.", pt: "Ainda não há anos fiscais no registo." },
  },
  questions: {
    title: { en: "Open Questions", pt: "Questões em Aberto" },
    description: {
      en: "What the record can't settle on its own, for you to look into.",
      pt: "O que o registo não consegue resolver sozinho, para investigar.",
    },
    date: { en: "Date", pt: "Data" },
    asset: { en: "Asset", pt: "Ativo" },
    quantity: { en: "Quantity", pt: "Quantidade" },
    amount: { en: "Amount", pt: "Montante" },
    none: {
      en: "No open questions: the record settles everything.",
      pt: "Sem questões em aberto: o registo resolve tudo.",
    },
  },
} as const;
