export const NAV_ITEMS = [
    { href: '/', label: 'Dashboard' },
    { href: '/search', label: 'Search' },
    // { href: '/watchlist', label: 'Watchlist' },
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