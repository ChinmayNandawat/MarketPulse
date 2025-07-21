export const NAV_ITEMS = [
    { href: '/', label: 'Dashboard' },
    { href: '/search', label: 'Search' },
    { href: '/watchlist', label: 'Watchlist' },
];

//Sign-yp form select options
export const INVESTMENT_GOALS = [
    { value: 'Growth', label: 'Growth' },
    { value: 'Income', label: 'Income' },
    { value: 'Balanced', label: 'Balanced' },
    { value: 'Conservative', label: 'Conservative' },
];

export const RISK_TOLERANCE_OPTIONS = [
    { value: 'Low', label: 'Low' },
    { value: 'Medium', label: 'Medium' },
    { value: 'High', label: 'High' },
];

export const PREFERRED_INDUSTRIES = [
    { value: 'Technology', label: 'Technology' },
    { value: 'Healthcare', label: 'Healthcare' },
    { value: 'Finance', label: 'Finance' },
    { value: 'Energy', label: 'Energy' },
    { value: 'Consumer Goods', label: 'Consumer Goods' },
];

// TradingView Charts
export const MARKET_OVERVIEW_WIDGET_CONFIG = {
    colorTheme: 'dark',
    dateRange: '12M',
    locale: 'en',
    largeChartUrl: '',
    isTransparent: true,
    showFloatingTooltip: true,
    plotLineColorGrowing: '#0FEDBE',
    plotLineColorFalling: '#0FEDBE',
    gridLineColor: 'rgba(240, 243, 250, 0)',
    scaleFontColor: '#DBDBDB',
    belowLineFillColorGrowing: 'rgba(41, 98, 255, 0.12)',
    belowLineFillColorFalling: 'rgba(41, 98, 255, 0.12)',
    belowLineFillColorGrowingBottom: 'rgba(41, 98, 255, 0)',
    belowLineFillColorFallingBottom: 'rgba(41, 98, 255, 0)',
    symbolActiveColor: 'rgba(15, 237, 190, 0.05)',

    tabs: [
        {
            title: 'Indices',
            symbols: [
                { s: 'BSE:SENSEX', d: 'S&P SENSEX' },
                { s: 'FOREXCOM:SPXUSD', d: '&P 500 Index' },
                { s: 'FOREXCOM:NSXUSD', d: 'US 100 Cash CFD' },
                { s: 'FOREXCOM:DJI', d: 'Dow Jones Industrial Average Index' },
                { s: 'INDEX:NKY', d: 'Japan 225' },
                { s: 'FOREXCOM:UKXGBP', d: 'FTSE 100 Index' },
                { s: 'INDEX:DEU40', d: 'DAX Index' },
            ],
        },
        {
            title: 'Commodities',
            symbols: [
                { s: 'TVC:GOLD', d: 'Gold' },
                { s: 'TVC:SILVER', d: 'Silver' },
                { s: 'CAPITALCOM:COPPER', d: 'Copper' },
                { s: 'TVC:UKOIL', d: 'Crude Oil' },
                { s: 'CAPITALCOM:NATURALGAS', d: 'Natural gas' },
            ],
        },
        {
            title: 'Crypto',
            symbols: [
                { s: 'BINANCE:BTCUSDT', d: 'Bitcoin' },
                { s: 'BINANCE:ETHUSDT', d: 'Ethereum' },
                { s: 'BINANCE:BNBUSDT', d: 'BNB' },
                { s: 'BINANCE:SOLUSDT', d: 'Solana' },
                { s: 'BINANCE:ADAUSDT', d: 'Cardano' },
            ],
        },
        {
            title: 'Forex',
            symbols: [
                { s: 'FX:USDINR', d: 'USD / INR' },
                { s: 'FX:EURUSD', d: 'EUR / USD' },
                { s: 'FX:GBPUSD', d: 'GBP / USD' },
                { s: 'FX:USDJPY', d: 'USD / JPY' },
            ],
        },
    ],

    support_host: 'https://www.tradingview.com',
    backgroundColor: '#141414',
    width: '100%',
    height: 600,
    showSymbolLogo: true,
    showChart: true,
};

export const HEATMAP_WIDGET_CONFIG = {
    dataSource: 'SENSEX',
    blockSize: 'market_cap_basic',
    blockColor: 'change',
    grouping: 'sector',
    isTransparent: true,
    locale: 'en',
    symbolUrl: '',
    colorTheme: 'dark',
    exchanges: [],
    hasTopBar: false,
    isDataSetEnabled: false,
    isZoomEnabled: true,
    hasSymbolTooltip: true,
    isMonoSize: false,
    width: '100%',
    height: '600',
};

export const TOP_STORIES_WIDGET_CONFIG = {
    displayMode: 'regular',
    feedMode: 'market',
    colorTheme: 'dark',
    isTransparent: true,
    locale: 'en',
    market: 'stock',
    width: '100%',
    height: '600',
};

export const MARKET_DATA_WIDGET_CONFIG = {
    title: 'Stocks',
    width: '100%',
    height: 600,
    locale: 'en',
    showSymbolLogo: true,
    colorTheme: 'dark',
    isTransparent: false,
    backgroundColor: '#0F0F0F',
    symbolsGroups: [
        {
            name: 'Indices',
            symbols: [
                { name: 'BSE:SENSEX', displayName: 'S&P SENSEX' },
                { name: 'FOREXCOM:SPXUSD', displayName: 'S&P 500 Index' },
                { name: 'FOREXCOM:NSXUSD', displayName: 'US 100 Cash CFD' },
                { name: 'FOREXCOM:DJI', displayName: 'Dow Jones Industrial Average Index' },
                { name: 'INDEX:NKY', displayName: 'Japan 225' },
                { name: 'FOREXCOM:UKXGBP', displayName: 'FTSE 100 Index' },
                { name: 'INDEX:DEU40', displayName: 'DAX Index' },
            ],
        },
        {
            name: 'Commodities',
            symbols: [
                { name: 'TVC:GOLD', displayName: 'Gold' },
                { name: 'TVC:SILVER', displayName: 'Silver' },
                { name: 'CAPITALCOM:COPPER', displayName: 'Copper' },
                { name: 'TVC:UKOIL', displayName: 'Crude Oil' },
                { name: 'CAPITALCOM:NATURALGAS', displayName: 'Natural Gas' },
            ],
        },
        {
            name: 'Crypto',
            symbols: [
                { name: 'BINANCE:BTCUSDT', displayName: 'Bitcoin' },
                { name: 'BINANCE:ETHUSDT', displayName: 'Ethereum' },
                { name: 'BINANCE:BNBUSDT', displayName: 'BNB' },
                { name: 'BINANCE:SOLUSDT', displayName: 'Solana' },
                { name: 'BINANCE:ADAUSDT', displayName: 'Cardano' },
            ],
        },
        {
            name: 'Forex',
            symbols: [
                { name: 'FX:USDINR', displayName: 'USD / INR' },
                { name: 'FX:EURUSD', displayName: 'EUR / USD' },
                { name: 'FX:GBPUSD', displayName: 'GBP / USD' },
                { name: 'FX:USDJPY', displayName: 'USD / JPY' },
            ],
        },
    ],
};

export const POPULAR_STOCK_SYMBOLS = [
    // Tech Giants (the big technology companies)
    'AAPL',
    'MSFT',
    'GOOGL',
    'AMZN',
    'TSLA',
    'META',
    'NVDA',
    'NFLX',
    'ORCL',
    'CRM',

    // Growing Tech Companies
    'ADBE',
    'INTC',
    'AMD',
    'PYPL',
    'UBER',
    'ZOOM',
    'SPOT',
    'SQ',
    'SHOP',
    'ROKU',

    // Newer Tech Companies
    'SNOW',
    'PLTR',
    'COIN',
    'RBLX',
    'DDOG',
    'CRWD',
    'NET',
    'OKTA',
    'TWLO',
    'ZM',

    // Consumer & Delivery Apps
    'DOCU',
    'PTON',
    'PINS',
    'SNAP',
    'LYFT',
    'DASH',
    'ABNB',
    'RIVN',
    'LCID',
    'NIO',

    // International Companies
    'XPEV',
    'LI',
    'BABA',
    'JD',
    'PDD',
    'TME',
    'BILI',
    'DIDI',
    'GRAB',
    'SE',
];

export const SYMBOL_INFO_WIDGET_CONFIG = (symbol: string) => ({
    symbol: symbol.toUpperCase(),
    colorTheme: 'dark',
    isTransparent: true,
    locale: 'en',
    width: '100%',
    height: 170,
});

export const CANDLE_CHART_WIDGET_CONFIG = (symbol: string) => ({
    allow_symbol_change: false,
    calendar: false,
    details: true,
    hide_side_toolbar: true,
    hide_top_toolbar: false,
    hide_legend: false,
    hide_volume: false,
    hotlist: false,
    interval: 'D',
    locale: 'en',
    save_image: false,
    style: 1,
    symbol: symbol.toUpperCase(),
    theme: 'dark',
    timezone: 'Etc/UTC',
    backgroundColor: '#141414',
    gridColor: '#141414',
    watchlist: [],
    withdateranges: false,
    compareSymbols: [],
    studies: [],
    width: '100%',
    height: 600,
});

export const BASELINE_WIDGET_CONFIG = (symbol: string) => ({
    allow_symbol_change: false,
    calendar: false,
    details: false,
    hide_side_toolbar: true,
    hide_top_toolbar: false,
    hide_legend: false,
    hide_volume: false,
    hotlist: false,
    interval: 'D',
    locale: 'en',
    save_image: false,
    style: 10,
    symbol: symbol.toUpperCase(),
    theme: 'dark',
    timezone: 'Etc/UTC',
    backgroundColor: '#141414',
    gridColor: '#141414',
    watchlist: [],
    withdateranges: false,
    compareSymbols: [],
    studies: [],
    width: '100%',
    height: 600,
});

export const TECHNICAL_ANALYSIS_WIDGET_CONFIG = (symbol: string) => ({
    symbol: symbol.toUpperCase(),
    colorTheme: 'dark',
    isTransparent: 'true',
    locale: 'en',
    width: '100%',
    height: 400,
    interval: '1h',
    largeChartUrl: '',
});

export const COMPANY_PROFILE_WIDGET_CONFIG = (symbol: string) => ({
    symbol: symbol.toUpperCase(),
    colorTheme: 'dark',
    isTransparent: 'true',
    locale: 'en',
    width: '100%',
    height: 440,
});

export const COMPANY_FINANCIALS_WIDGET_CONFIG = (symbol: string) => ({
    symbol: symbol.toUpperCase(),
    colorTheme: 'dark',
    isTransparent: 'true',
    locale: 'en',
    width: '100%',
    height: 464,
    displayMode: 'regular',
    largeChartUrl: '',
});

export const WATCHLIST_TABLE_HEADER = [
    'Company',
    'Symbol',
    'Price',
    'Change',
    'Market Cap',
    'P/E Ratio',
    'Alert',
    'Action',
];


