export default function AgentStatus() {
  return (
    <section className="card-sharp">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h2 className="text-lg font-bold text-text mb-1">AI Agent Status</h2>
          <p className="text-xs text-text-secondary">Real-time portfolio optimization</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-success rounded-full animate-pulse"></span>
          <span className="text-xs font-bold text-text-secondary">OPERATING</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-surface border border-border rounded-[4px] p-4">
          <label className="label-text mb-3 block">Last Rebalance</label>
          <p className="font-bold text-text">2 hours ago</p>
          <p className="text-xs text-text-secondary mt-1">Optimized for growth</p>
        </div>

        <div className="bg-surface border border-border rounded-[4px] p-4">
          <label className="label-text mb-3 block">Next Scan</label>
          <p className="font-bold text-text">14 minutes</p>
          <p className="text-xs text-text-secondary mt-1">Market volatility check</p>
        </div>

        <div className="bg-surface border border-border rounded-[4px] p-4">
          <label className="label-text mb-3 block">Automated Trades</label>
          <p className="font-bold text-text">847</p>
          <p className="text-xs text-text-secondary mt-1">This month</p>
        </div>

        <div className="bg-surface border border-border rounded-[4px] p-4">
          <label className="label-text mb-3 block">Efficiency</label>
          <p className="font-bold text-primary">94.2%</p>
          <p className="text-xs text-text-secondary mt-1">Above baseline</p>
        </div>
      </div>
    </section>
  );
}
