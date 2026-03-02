export default function AIInsights() {
  const insights = [
    { icon: '⚡', title: 'High Volatility Detected', description: 'Tech sector showing unusual trading patterns. Recommend defensive rebalance.', priority: 'high' },
    { icon: '📈', title: 'Growth Opportunity', description: 'Renewable energy stocks undervalued by 12%. Consider adding to portfolio.', priority: 'medium' },
    { icon: '🔒', title: 'Portfolio Protection', description: 'Bond allocation optimal for current interest rate environment.', priority: 'low' },
  ];

  return (
    <section className="space-y-4">
      <h2 className="text-lg font-bold text-text">AI Insights & Recommendations</h2>
      
      <div className="grid grid-cols-1 gap-4">
        {insights.map((insight, idx) => (
          <div key={idx} className="card-sharp flex gap-4">
            <div className="text-3xl flex-shrink-0">{insight.icon}</div>
            <div className="flex-1">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-bold text-text">{insight.title}</h3>
                <span className={`inline-flex items-center px-2 py-1 rounded-[4px] text-xs font-bold ${
                  insight.priority === 'high' ? 'bg-error/10 text-error' :
                  insight.priority === 'medium' ? 'bg-warning/10 text-warning' :
                  'bg-border text-text-secondary'
}`}>
                  {insight.priority}
                </span>
              </div>
              <p className="text-sm text-text-secondary">{insight.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
