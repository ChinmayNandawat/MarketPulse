import React from 'react';
import TradingViewWidget from "@/components/TradingViewWidget";
import {
    HEATMAP_WIDGET_CONFIG,
    MARKET_DATA_WIDGET_CONFIG,
    MARKET_OVERVIEW_WIDGET_CONFIG,
    TOP_STORIES_WIDGET_CONFIG
} from "@/lib/constants";

const DashboardCard = ({ children, title, className }: { children: React.ReactNode; title?: string; className?: string }) => (
    <div className={`relative overflow-hidden rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm shadow-xl transition-all ${className}`}>
        {title && (
            <div className="absolute top-0 left-0 z-10 w-full border-b border-white/5 bg-black/20 px-4 py-2 backdrop-blur-md">
                <h2 className="text-sm font-medium tracking-wide text-gray-200">{title}</h2>
            </div>
        )}
        <div className={title ? "pt-10" : ""}>
            {children}
        </div>
    </div>
);

const Home = () => {
    const scriptUrl = `https://s3.tradingview.com/external-embedding/embed-widget-`;

    return (
        <div className="flex flex-col gap-6">

            {/* Welcome / Status Bar (Optional visual touch) */}
            <div className="flex items-center justify-between px-1">
                <h1 className="text-2xl font-semibold tracking-tight text-white">Market Dashboard</h1>
                <span className="text-xs font-medium text-emerald-400 bg-emerald-400/10 px-3 py-1 rounded-full border border-emerald-400/20">
                    ● Market Active
                </span>
            </div>

            <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 auto-rows-min">

                <DashboardCard title="Overview" className="lg:col-span-4 min-h-[500px]">
                    <TradingViewWidget
                        title="Market Overview"
                        scriptUrl={`${scriptUrl}market-overview.js`}
                        config={MARKET_OVERVIEW_WIDGET_CONFIG}
                        height={600}
                        className="w-full h-full"
                    />
                </DashboardCard>

                <DashboardCard title="Market Heatmap" className="lg:col-span-8 min-h-[500px]">
                    <TradingViewWidget
                        title="Stock Heatmap"
                        scriptUrl={`${scriptUrl}stock-heatmap.js`}
                        config={HEATMAP_WIDGET_CONFIG}
                        height={600}
                        className="w-full h-full"
                    />
                </DashboardCard>

                <DashboardCard title="Live Quotes" className="lg:col-span-8 min-h-[500px]">
                    <TradingViewWidget
                        scriptUrl={`${scriptUrl}market-quotes.js`}
                        config={MARKET_DATA_WIDGET_CONFIG}
                        height={600}
                        className="w-full h-full"
                    />
                </DashboardCard>

                <DashboardCard title="Top Stories" className="lg:col-span-4 min-h-[500px]">
                    <TradingViewWidget
                        scriptUrl={`${scriptUrl}timeline.js`}
                        config={TOP_STORIES_WIDGET_CONFIG}
                        height={600}
                        className="w-full h-full"
                    />
                </DashboardCard>

            </section>
        </div>
    )
}
export default Home