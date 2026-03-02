export default function ActionButtons() {
  return (
    <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <button className="btn-primary">
        <div className="text-xl mb-2">💰</div>
        <span>Deposit</span>
      </button>
      
      <button className="btn-secondary">
        <div className="text-xl mb-2">💸</div>
        <span>Withdraw</span>
      </button>
      
      <button className="btn-outline">
        <div className="text-xl mb-2">🔄</div>
        <span>Rebalance</span>
      </button>
      
      <button className="btn-outline">
        <div className="text-xl mb-2">⚙️</div>
        <span>Settings</span>
      </button>
    </section>
  );
}
