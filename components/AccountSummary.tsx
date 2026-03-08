export default function AccountSummary() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="card-sharp">
        <div className="flex items-center justify-between mb-4">
          <label className="label-text">Total Assets</label>
          <span className="status-active">Active</span>
        </div>
        <p className="stat-value">Rp 8.472.500</p>
        <p className="text-xs text-text-secondary mt-2">+2.4% from last month</p>
      </div>

      <div className="card-sharp">
        <label className="label-text mb-4 block">Monthly Allocation</label>
        <p className="stat-value">Rp 245.000</p>
        <div className="mt-4 bg-surface rounded-[4px] h-2">
          <div className="bg-primary h-full rounded-[4px]" style={{ width: '68%' }}></div>
        </div>
        <p className="text-xs text-text-secondary mt-2">68% of monthly target</p>
      </div>

      <div className="card-sharp">
        <label className="label-text mb-4 block">Risk Score</label>
        <p className="stat-value">32</p>
        <p className="text-xs text-text-secondary mt-2">Low risk portfolio</p>
      </div>
    </section>
  );
}
