export default function PortfolioOverview() {
  const holdings = [
    { symbol: 'TECH', percentage: 35, color: 'bg-primary' },
    { symbol: 'BONDS', percentage: 28, color: 'bg-secondary' },
    { symbol: 'GROWTH', percentage: 22, color: 'bg-success' },
    { symbol: 'CASH', percentage: 15, color: 'bg-warning' },
  ];

  return (
    <section className="card-sharp">
      <h2 className="text-lg font-bold text-text mb-6">Portfolio Distribution</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Pie Chart Visualization */}
        <div className="flex items-center justify-center">
          <div className="relative w-48 h-48">
            <svg className="w-full h-full" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                strokeDasharray="88 251"
                className="text-primary"
              />
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                strokeDasharray="70 251"
                strokeDashoffset="-88"
                className="text-secondary"
              />
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                strokeDasharray="55 251"
                strokeDashoffset="-158"
                className="text-success"
              />
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                strokeDasharray="38 251"
                strokeDashoffset="-213"
                className="text-warning"
              />
            </svg>
          </div>
        </div>

        {/* Holdings List */}
        <div className="space-y-4">
          {holdings.map((holding) => (
            <div key={holding.symbol} className="flex items-center gap-3">
              <div className={`w-3 h-3 rounded-[2px] flex-shrink-0 ${holding.color}`}></div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-text">{holding.symbol}</p>
              </div>
              <p className="text-sm font-bold text-text whitespace-nowrap">{holding.percentage}%</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-border">
        <button className="w-full btn-primary">Rebalance Portfolio</button>
      </div>
    </section>
  );
}
