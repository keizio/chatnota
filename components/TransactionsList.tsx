export default function TransactionsList() {
  const transactions = [
    { id: 1, type: 'BUY', symbol: 'MSFT', shares: 25, price: 420.50, date: 'Today 2:34 PM', status: 'completed' },
    { id: 2, type: 'SELL', symbol: 'NVDA', shares: 10, price: 875.20, date: 'Today 11:15 AM', status: 'completed' },
    { id: 3, type: 'BUY', symbol: 'AAPL', shares: 50, price: 192.30, date: 'Yesterday 3:42 PM', status: 'completed' },
    { id: 4, type: 'SELL', symbol: 'GOOGL', shares: 15, price: 168.90, date: 'Mar 1, 1:20 PM', status: 'completed' },
    { id: 5, type: 'BUY', symbol: 'TSLA', shares: 8, price: 245.60, date: 'Feb 28, 9:05 AM', status: 'pending' },
  ];

  return (
    <section className="card-sharp">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold text-text">Recent Transactions</h2>
        <button className="text-xs font-bold uppercase tracking-wider text-primary hover:text-primary-dark transition-colors">
          View All
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-0">
                <label className="label-text">Type</label>
              </th>
              <th className="text-left py-3 px-4">
                <label className="label-text">Symbol</label>
              </th>
              <th className="text-right py-3 px-4">
                <label className="label-text">Shares</label>
              </th>
              <th className="text-right py-3 px-4">
                <label className="label-text">Price</label>
              </th>
              <th className="text-left py-3 px-4">
                <label className="label-text">Date</label>
              </th>
              <th className="text-center py-3 px-4">
                <label className="label-text">Status</label>
              </th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx) => (
              <tr key={tx.id} className="border-b border-border hover:bg-surface transition-colors">
                <td className="py-4 px-0">
                  <span className={`inline-flex items-center px-3 py-1 rounded-[4px] text-xs font-bold ${
                    tx.type === 'BUY' 
                      ? 'bg-success/10 text-success' 
                      : 'bg-error/10 text-error'
                  }`}>
                    {tx.type}
                  </span>
                </td>
                <td className="py-4 px-4 font-bold text-text">{tx.symbol}</td>
                <td className="py-4 px-4 text-right text-text">{tx.shares}</td>
                <td className="py-4 px-4 text-right text-text font-bold">${tx.price}</td>
                <td className="py-4 px-4 text-xs text-text-secondary">{tx.date}</td>
                <td className="py-4 px-4 text-center">
                  <span className={`inline-flex items-center px-2 py-1 rounded-[4px] text-xs font-bold ${
                    tx.status === 'completed'
                      ? 'bg-success/10 text-success'
                      : 'bg-warning/10 text-warning'
                  }`}>
                    {tx.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
