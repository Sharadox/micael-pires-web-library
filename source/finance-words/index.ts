import type {
  FinanceAssetKind,
  FinanceDeclarationFigureKind,
  FinanceDeclarationKind,
  FinanceDeclarationSubject,
  FinanceOpenQuestionKind,
  FinanceSourceDocumentKind,
  FinanceTaxYearStatus,
  FinancePlace,
  FinanceTransactionKind,
} from "@sharadox/micael-pires-web-library/finance-summary/type";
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

/**
 * The sentence saying what a declaration line is, for the kinds without a subject, `{place}` its platform's name.
 * (The kinds with one take `DECLARATION_SUBJECT_WORDS`.)
 */
export const DECLARATION_LINE_WORDS: NameWords<
  Exclude<FinanceDeclarationKind, "security-sale" | "derivative-result" | "crypto-income">
> = {
  "crypto-held-long": {
    en: "Crypto sold on {place} after holding it 365 days or more: not taxed, but declared, one row per sale (rows 701, 702…) with its dates and values.",
    pt: "Cripto vendida na {place} depois de detida 365 dias ou mais: não é tributada, mas declara-se, uma linha por venda (linhas 701, 702…) com as datas e os valores.",
  },
  "crypto-held-short": {
    en: "Crypto sold on {place} less than 365 days after buying it: the year's balance is taxed at 28%, or added to your other income if you choose it in table 9.4B. The platform's country decides the annex (a Portuguese platform's sales go in Annex G, table 18A).",
    pt: "Cripto vendida na {place} menos de 365 dias depois da compra: o saldo do ano é tributado a 28%, ou englobado nos outros rendimentos se o escolher no quadro 9.4B. O país da plataforma decide o anexo (as vendas numa plataforma portuguesa vão para o Anexo G, quadro 18A).",
  },
  dividend: {
    en: "Dividends paid through {place}, before the tax withheld abroad: taxed at 28% (or added to your other income in table 8B), the foreign tax credited up to the treaty's rate (15% for the United States) and never above the Portuguese tax.",
    pt: "Dividendos pagos através da {place}, antes do imposto retido no estrangeiro: tributados a 28% (ou englobados nos outros rendimentos no quadro 8B), com o imposto estrangeiro deduzido até à taxa da convenção (15% para os Estados Unidos) e nunca acima do imposto português.",
  },
  "crypto-disposal-unknown": {
    en: "Crypto left for a place not in the record this year: if it was a payment or a gift, it may be a disposal to declare; if it went to a wallet of yours, there is nothing to declare.",
    pt: "Saiu cripto para um local fora do registo este ano: se foi um pagamento ou uma oferta, pode ser uma alienação a declarar; se foi para uma carteira sua, não há nada a declarar.",
  },
  "foreign-account": {
    en: "Your {place} account, an account abroad: report it with its identifier from {place}'s statement (never written here).",
    pt: "A sua conta na {place}, uma conta no estrangeiro: declare-a com o identificador que consta do extrato da {place} (nunca escrito aqui).",
  },
};

/** The sentence saying what a declaration line is, for the kinds with a subject, `{place}` its platform's name. */
export const DECLARATION_SUBJECT_WORDS: NameWords<FinanceDeclarationSubject> = {
  shares: {
    en: "Shares sold through {place}: one row per sale, taxed at 28% on the year's balance or added to your other income (table 9.2C). The source country of each row is to confirm.",
    pt: "Ações vendidas através da {place}: uma linha por venda, tributadas a 28% sobre o saldo do ano ou englobadas nos outros rendimentos (quadro 9.2C). O país da fonte de cada linha está por confirmar.",
  },
  funds: {
    en: "ETFs (fund units) sold through {place}: one row per sale, taxed at 28% on the year's balance or added to your other income (table 9.2C). The source country of each row is to confirm.",
    pt: "Unidades de participação em fundos (ETF) vendidas através da {place}: uma linha por venda, tributadas a 28% sobre o saldo do ano ou englobadas nos outros rendimentos (quadro 9.2C). O país da fonte de cada linha está por confirmar.",
  },
  futures: {
    en: "Futures results on {place} this year: derivatives, declared as the year's net income. The Tax Authority's ruling on crypto futures says they are taxed only once converted into money.",
    pt: "Resultados de futuros na {place} este ano: derivados, declarados como o rendimento líquido do ano. A informação vinculativa da Autoridade Tributária sobre futuros de cripto diz que só são tributados quando convertidos em dinheiro.",
  },
  "contracts-for-difference": {
    en: "CFDs and leveraged or short positions on {place} closed this year: derivatives, declared as the year's net income.",
    pt: "CFD e posições alavancadas ou a descoberto na {place} fechadas este ano: derivados, declarados como o rendimento líquido do ano.",
  },
  "contract-for-difference-payments": {
    en: "{place}'s payments on CFD positions (the dividends of what a CFD follows): not dividends of shares you hold, so their table is to confirm.",
    pt: "Pagamentos da {place} sobre posições em CFD (os dividendos do que o CFD segue): não são dividendos de ações que detém, por isso o quadro está por confirmar.",
  },
  interest: {
    en: "Interest, vouchers and cashback paid in crypto by an exchange: income whose category and moment of tax (when received, or only once converted into money) are to confirm.",
    pt: "Juros, vouchers e cashback pagos em cripto por uma corretora: rendimentos cuja categoria e momento de tributação (quando recebidos, ou só quando convertidos em dinheiro) estão por confirmar.",
  },
  staking: {
    en: "Staking rewards received in crypto, valued on the day: income whose category and moment of tax (when received, or only once converted into money) are to confirm.",
    pt: "Recompensas de staking recebidas em cripto, avaliadas no dia: rendimentos cuja categoria e momento de tributação (quando recebidos, ou só quando convertidos em dinheiro) estão por confirmar.",
  },
};

/** The name of each kind of source document, `{place}` its platform's name and `{year}` its year. */
export const SOURCE_DOCUMENT_WORDS: NameWords<FinanceSourceDocumentKind> = {
  ledger: { en: "{place} ledger {year}", pt: "Histórico de movimentos da {place} de {year}" },
  "ledger-export": {
    en: "{place} ledger export {year}",
    pt: "Exportação do histórico de movimentos da {place} de {year}",
  },
  "transaction-history": {
    en: "{place} transaction history export {year}",
    pt: "Exportação do histórico de transações da {place} de {year}",
  },
  "account-statement": { en: "{place} account statement {year}", pt: "Extrato de conta da {place} de {year}" },
  "blockchain-history": {
    en: "Wallet history from the public blockchains {year}",
    pt: "Histórico das carteiras nas blockchains públicas de {year}",
  },
  "manual-entries": {
    en: "The record's manual entries {year}, with their receipts",
    pt: "Entradas manuais do registo de {year}, com os comprovativos",
  },
  "tax-report": {
    en: "The record's crypto tax report {year} (record/report/tax-{year}.md, one row per sale)",
    pt: "Relatório fiscal de cripto do registo de {year} (record/report/tax-{year}.md, uma linha por venda)",
  },
};

/** Each kind of open question's title, `{asset}` its asset and `{place}` its place's name. */
export const OPEN_QUESTION_TITLE_WORDS: NameWords<FinanceOpenQuestionKind> = {
  "unknown-origin": { en: "{asset} From a Place Not in the Record", pt: "{asset} Vindo de um Local Fora do Registo" },
  "unknown-destination": {
    en: "{asset} Sent to a Place Not in the Record",
    pt: "{asset} Enviado Para um Local Fora do Registo",
  },
  "price-unknown": { en: "No Price Source for {asset}", pt: "Sem Fonte de Preço Para {asset}" },
  "open-position-value": {
    en: "{place}'s Open Positions Have No Value Today",
    pt: "Posições Abertas na {place} Sem Valor Hoje",
  },
};

/** Each kind of open question's detail, by its kind and channel (`unknown-destination-merchant-pay`). */
export const OPEN_QUESTION_DETAIL_WORDS: NameWords<
  FinanceOpenQuestionKind | `${"unknown-origin" | "unknown-destination"}-pay` | "unknown-destination-merchant-pay"
> = {
  "unknown-origin": {
    en: "{asset} arrived at {place} from a place the record doesn't have yet. Its purchase (cost and date) isn't in the record, so it counts as bought for nothing that day: say where it came from.",
    pt: "{asset} chegou à {place} de um local que o registo ainda não tem. A compra (custo e data) não está no registo, por isso conta como comprado a custo zero nesse dia: diga de onde veio.",
  },
  "unknown-origin-pay": {
    en: "{asset} received through {place} Pay from someone or a place not in the record. Its cost and date aren't in the record, so it counts as bought for nothing that day: say where it came from.",
    pt: "{asset} recebido através do {place} Pay de alguém ou de um local fora do registo. O custo e a data não estão no registo, por isso conta como comprado a custo zero nesse dia: diga de onde veio.",
  },
  "unknown-destination": {
    en: "{asset} left {place} for a place not in the record (a payment, someone else, or a wallet of yours the record doesn't have yet): say where it went.",
    pt: "{asset} saiu da {place} para um local fora do registo (um pagamento, outra pessoa ou uma carteira sua que o registo ainda não tem): diga para onde foi.",
  },
  "unknown-destination-pay": {
    en: "{asset} sent through {place} Pay to someone or a place not in the record: say who or where.",
    pt: "{asset} enviado através do {place} Pay para alguém ou um local fora do registo: diga a quem ou para onde.",
  },
  "unknown-destination-merchant-pay": {
    en: "{asset} paid to a merchant with {place} Pay: say what it paid for.",
    pt: "{asset} pago a um comerciante com o {place} Pay: diga o que pagou.",
  },
  "price-unknown": {
    en: "CoinGecko doesn't list {asset}, so the Finance area shows the record's last price for it. Say whether it is worth anything today.",
    pt: "A CoinGecko não lista {asset}, por isso a área de Finanças mostra o último preço do registo. Diga se ainda vale alguma coisa hoje.",
  },
  "open-position-value": {
    en: "{place}'s account statement gives what each open position cost, not what it is worth: the Finance area shows the opening price until a newer statement or a price source is added.",
    pt: "O extrato da {place} dá o custo de cada posição aberta, não o seu valor: a área de Finanças mostra o preço de abertura até se juntar um extrato mais recente ou uma fonte de preço.",
  },
};

/** The names of a tax year's states. */
export const TAX_STATUS_WORDS: NameWords<FinanceTaxYearStatus> = {
  ready: { en: "Ready to Declare", pt: "Pronto a Declarar" },
  blocked: { en: "Waiting on Questions", pt: "À Espera de Respostas" },
  "nothing-to-declare": { en: "Nothing to Declare", pt: "Nada a Declarar" },
};

/** The names of the kinds of declaration line. */
export const DECLARATION_KIND_WORDS: NameWords<FinanceDeclarationKind> = {
  "crypto-held-long": { en: "Crypto Held 365 Days or More", pt: "Cripto Detida 365 Dias ou Mais" },
  "crypto-held-short": { en: "Crypto Held Under 365 Days", pt: "Cripto Detida Menos de 365 Dias" },
  "security-sale": { en: "Shares and Funds Sold", pt: "Ações e Fundos Vendidos" },
  "derivative-result": { en: "Derivatives Result", pt: "Resultado de Derivados" },
  dividend: { en: "Dividends", pt: "Dividendos" },
  "crypto-income": { en: "Income Paid in Crypto", pt: "Rendimentos Pagos em Cripto" },
  "crypto-disposal-unknown": { en: "Crypto Sent Somewhere Unknown", pt: "Cripto Enviada Para Destino Desconhecido" },
  "foreign-account": { en: "Account Abroad", pt: "Conta no Estrangeiro" },
};

/** The names of the figures to type in, as the form's columns call them. */
export const DECLARATION_FIGURE_WORDS: NameWords<FinanceDeclarationFigureKind> = {
  realization: { en: "Realization Value", pt: "Valor de Realização" },
  acquisition: { en: "Acquisition Value", pt: "Valor de Aquisição" },
  expenses: { en: "Expenses and Charges", pt: "Despesas e Encargos" },
  "net-income": { en: "Net Income", pt: "Rendimento Líquido" },
  "gross-income": { en: "Gross Income", pt: "Rendimento Bruto" },
  "foreign-tax": { en: "Tax Paid Abroad", pt: "Imposto Pago no Estrangeiro" },
};

/** The countries the record meets, by their code in the Modelo 3's Table X (the ISO numeric codes). */
export const COUNTRY_WORDS: Readonly<Record<string, HealthText>> = {
  "124": { en: "Canada", pt: "Canadá" },
  "196": { en: "Cyprus", pt: "Chipre" },
  "250": { en: "France", pt: "França" },
  "276": { en: "Germany", pt: "Alemanha" },
  "372": { en: "Ireland", pt: "Irlanda" },
  "442": { en: "Luxembourg", pt: "Luxemburgo" },
  "528": { en: "Netherlands", pt: "Países Baixos" },
  "756": { en: "Switzerland", pt: "Suíça" },
  "826": { en: "United Kingdom", pt: "Reino Unido" },
  "840": { en: "United States", pt: "Estados Unidos" },
};

/**
 * Every word of the Finance area, in American English and European Portuguese: the states, the sections (each with
 * the sentence under its title), the cards, the tables' headers, filters and paging, the tax notes and declaration
 * lines, and the prices.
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
      en: "Your IRS declaration year by year: what to declare, where on the form, and the figures to type in.",
      pt: "A sua declaração de IRS ano a ano: o que declarar, onde no formulário e os valores a preencher.",
    },
    noteTitle: { en: "How Portugal Taxes These", pt: "Como Portugal Tributa Isto" },
    noteDescription: {
      en: "The rules in short, so the lines below make sense. This is not tax advice.",
      pt: "As regras em resumo, para as linhas abaixo fazerem sentido. Isto não é aconselhamento fiscal.",
    },
    noteShort: {
      en: "Crypto held for less than 365 days: the gain is taxed at 28%, or added to your other income if you choose. Sold on a foreign platform, it goes in Annex J (table 9.4A); on a Portuguese one, in Annex G.",
      pt: "Cripto detida menos de 365 dias: a mais-valia é tributada a 28%, ou englobada nos outros rendimentos, se escolher. Vendida numa plataforma estrangeira, vai para o Anexo J (quadro 9.4A); numa portuguesa, para o Anexo G.",
    },
    noteLong: {
      en: "Crypto held for 365 days or more: the gain is exempt, but every sale is still declared (Annex G1, table 7). Crypto sold before 2023 wasn't taxed.",
      pt: "Cripto detida 365 dias ou mais: a mais-valia está isenta, mas cada venda declara-se na mesma (Anexo G1, quadro 7). A cripto vendida antes de 2023 não era tributada.",
    },
    noteShares: {
      en: "Income from abroad (eToro, foreign exchanges) goes in Annex J: share and fund sales in table 9.2A, derivatives such as futures and CFDs in 9.2B, dividends in 8A with the tax withheld abroad, which is credited against the Portuguese tax.",
      pt: "Os rendimentos do estrangeiro (eToro, corretoras estrangeiras) vão para o Anexo J: vendas de ações e fundos no quadro 9.2A, derivados como futuros e CFD no 9.2B, dividendos no 8A com o imposto retido no estrangeiro, que é deduzido ao imposto português.",
    },
    noteAdvice: {
      en: "Every line is an estimate from your record, not tax advice: an accountant confirms each one before you declare anything.",
      pt: "Cada linha é uma estimativa a partir do seu registo, não aconselhamento fiscal: um contabilista confirma cada uma antes de declarar.",
    },
    noteLate: {
      en: "Past years can still be declared, late, with an accountant's help. Nothing here is urgent.",
      pt: "Os anos passados ainda podem ser declarados, fora de prazo, com a ajuda de um contabilista. Nada aqui é urgente.",
    },
    yearDescription: {
      en: "Declared from {from} to {until}, from your record.",
      pt: "Declara-se de {from} a {until}, a partir do seu registo.",
    },
    yearInProgress: {
      en: "The year isn't over yet: declared from {from} to {until}.",
      pt: "O ano ainda não acabou: declara-se de {from} a {until}.",
    },
    yearLate: {
      en: "Its filing time ended on {until}; it can still be declared, late, with an accountant.",
      pt: "O prazo terminou a {until}; ainda pode ser declarado, fora de prazo, com um contabilista.",
    },
    yearNothing: {
      en: "Nothing from your record goes in this year's declaration.",
      pt: "Nada do seu registo entra na declaração deste ano.",
    },
    exemptGain: { en: "Exempt Crypto Gain", pt: "Mais-Valia Cripto Isenta" },
    taxableGain: { en: "Taxable Crypto Gain", pt: "Mais-Valia Cripto Tributável" },
    cryptoLoss: { en: "Crypto Loss", pt: "Menos-Valia Cripto" },
    cryptoSales: { en: "Crypto Sales", pt: "Vendas de Cripto" },
    shareGain: { en: "Share Gain", pt: "Mais-Valia em Ações" },
    shareLoss: { en: "Share Loss", pt: "Menos-Valia em Ações" },
    dividends: { en: "Dividends", pt: "Dividendos" },
    withheld: { en: "Tax Withheld", pt: "Imposto Retido" },
    shareSales: { en: "Share Sales", pt: "Vendas de Ações" },
    estimate: { en: "Estimate at 28%", pt: "Estimativa a 28%" },
    caption: { en: "Declaration Lines for {year}", pt: "Linhas da Declaração de {year}" },
    where: { en: "Where", pt: "Onde" },
    what: { en: "What", pt: "O Quê" },
    figures: { en: "Figures", pt: "Valores" },
    sources: { en: "Sources", pt: "Fontes" },
    waitingOn: { en: "Waiting On", pt: "À Espera De" },
    annex: { en: "Annex {annex}", pt: "Anexo {annex}" },
    table: { en: "Table {table}", pt: "Quadro {table}" },
    field: { en: "Code {field}", pt: "Código {field}" },
    annexToConfirm: { en: "Annex to Confirm", pt: "Anexo a Confirmar" },
    tableToConfirm: { en: "Table to Confirm", pt: "Quadro a Confirmar" },
    sourceCountry: { en: "Source Country {country}", pt: "País da Fonte {country}" },
    counterpartCountry: { en: "Counterparty Country {country}", pt: "País da Contraparte {country}" },
    countryCode: { en: "{code} ({name})", pt: "{code} ({name})" },
    entries: { en: "{count} rows, one per sale", pt: "{count} linhas, uma por venda" },
    noFigures: { en: "No figures: details only.", pt: "Sem valores: só dados." },
    nothingWaiting: { en: "Nothing", pt: "Nada" },
    confirm: { en: "Accountant to Confirm", pt: "A Confirmar Pelo Contabilista" },
    copy: { en: "Copy", pt: "Copiar" },
    copyFigure: { en: "Copy {figure}", pt: "Copiar {figure}" },
    copied: { en: "Copied.", pt: "Copiado." },
    lineLoading: { en: "Loading Lines…", pt: "A Carregar as Linhas…" },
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
