
import React, { useMemo, useState } from 'react';
import { Product, SavedSale, SavedReturn } from '../types';
import BarChart from '../components/BarChart';

interface DashboardProps {
  products: Product[];
  sales: SavedSale[];
  returns: SavedReturn[];
}

const StatCard: React.FC<{ title: string; value: string; icon: React.ReactNode; color: string }> = ({ title, value, icon, color }) => (
  <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md flex items-center space-x-4">
    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${color}`}>
      {icon}
    </div>
    <div>
      <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">{title}</p>
      <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
    </div>
  </div>
);

const Dashboard: React.FC<DashboardProps> = ({ products, sales, returns }) => {
  const [timeFilter, setTimeFilter] = useState<'today' | '7days' | '30days'>('7days');

  const todayStr = new Date().toISOString().split('T')[0];
  
  const filteredData = useMemo(() => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    let startDate: Date;

    switch (timeFilter) {
      case '7days':
        startDate = new Date(today);
        startDate.setDate(startDate.getDate() - 6);
        break;
      case '30days':
        startDate = new Date(today);
        startDate.setDate(startDate.getDate() - 29);
        break;
      case 'today':
      default:
        startDate = today;
        break;
    }

    const filteredSales = sales.filter(s => new Date(s.date) >= startDate);
    const filteredReturns = returns.filter(r => new Date(r.date) >= startDate);

    return { filteredSales, filteredReturns, startDate };
  }, [sales, returns, timeFilter]);

  const todayStats = useMemo(() => {
    const todaySales = sales.filter(s => s.date === todayStr);
    const todayReturns = returns.filter(r => r.date === todayStr);

    const totalSaleAmount = todaySales.reduce((sum, s) => sum + s.grandTotal, 0);
    const totalReturnAmount = todayReturns.reduce((sum, r) => sum + r.totalRefund, 0);
    const transactions = todaySales.length + todayReturns.length;

    return {
      revenue: totalSaleAmount,
      refunds: totalReturnAmount,
      net: totalSaleAmount - totalReturnAmount,
      transactions: transactions,
    };
  }, [sales, returns]);

  const chartData = useMemo(() => {
    const { filteredSales, startDate } = filteredData;
    const daysToShow = timeFilter === 'today' ? 1 : (timeFilter === '7days' ? 7 : 30);
    const dateMap = new Map<string, number>();

    for (let i = 0; i < daysToShow; i++) {
      const date = new Date(startDate);
      date.setDate(date.getDate() + i);
      const dateString = date.toLocaleDateString('en-CA'); // YYYY-MM-DD
      dateMap.set(dateString, 0);
    }
    
    filteredSales.forEach(sale => {
      const dateString = new Date(sale.date).toLocaleDateString('en-CA');
      dateMap.set(dateString, (dateMap.get(dateString) || 0) + sale.grandTotal);
    });

    return Array.from(dateMap.entries()).map(([date, value]) => ({
      label: new Date(date + 'T00:00:00').toLocaleDateString('en-US', { day: 'numeric', month: 'short' }),
      value,
    }));
  }, [filteredData, timeFilter]);

  const topProducts = useMemo(() => {
    const productSales = new Map<number, { product: Product; quantity: number }>();
    filteredData.filteredSales.forEach(sale => {
      sale.items.forEach(item => {
        const existing = productSales.get(item.product.id);
        const quantity = (existing?.quantity || 0) + item.quantity;
        productSales.set(item.product.id, { product: item.product, quantity });
      });
    });

    return Array.from(productSales.values())
      .sort((a, b) => b.quantity - a.quantity)
      .slice(0, 5);
  }, [filteredData.filteredSales]);

  const recentTransactions = useMemo(() => {
    const combined = [
      ...sales.map(s => ({ ...s, type: 'sale' as const })),
      ...returns.map(r => ({ ...r, type: 'return' as const }))
    ];
    return combined
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 5);
  }, [sales, returns]);


  return (
    <div className="space-y-6">
      <header className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h2>
      </header>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Today's Revenue" value={`Tk. ${todayStats.revenue.toFixed(2)}`} icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-800" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v.01" /></svg>} color="bg-green-200" />
        <StatCard title="Today's Refunds" value={`Tk. ${todayStats.refunds.toFixed(2)}`} icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-yellow-800" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 15v-1a4 4 0 00-4-4H8m0 0l3 3m-3-3l3-3" /></svg>} color="bg-yellow-200" />
        <StatCard title="Today's Net" value={`Tk. ${todayStats.net.toFixed(2)}`} icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-800" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>} color="bg-blue-200" />
        <StatCard title="Today's Transactions" value={`${todayStats.transactions}`} icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-indigo-800" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h5V4H4zm0 0l3 3m0 0l3-3m-3 3V1" /></svg>} color="bg-indigo-200" />
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sales Chart */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
           <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Sales Overview</h3>
               <div className="flex space-x-1 bg-gray-100 dark:bg-gray-700 p-1 rounded-md">
                    {(['7days', '30days'] as const).map(period => (
                        <button
                            key={period}
                            onClick={() => setTimeFilter(period)}
                            className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
                                timeFilter === period ? 'bg-white dark:bg-gray-900 text-pink-600 shadow' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                            }`}
                        >
                           Last {period.replace('days', '')} Days
                        </button>
                    ))}
                </div>
           </div>
           <div className="h-72">
             <BarChart data={chartData} />
           </div>
        </div>

        {/* Top Products */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Top Selling Products</h3>
          <ul className="space-y-3">
            {topProducts.length > 0 ? topProducts.map(({ product, quantity }) => (
              <li key={product.id} className="flex items-center space-x-3">
                <img src={product.imageUrl} alt={product.name} className="w-10 h-10 rounded-md object-cover flex-shrink-0" />
                <div className="flex-grow overflow-hidden">
                  <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">{product.name}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{product.category === 'Sweets' ? `${quantity.toFixed(3)} kg sold` : `${quantity} units sold`}</p>
                </div>
                <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">Tk. {(quantity * product.price).toFixed(2)}</p>
              </li>
            )) : <p className="text-sm text-gray-500 dark:text-gray-400">No sales in this period.</p>}
          </ul>
        </div>
      </div>
       {/* Recent Transactions */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Recent Transactions</h3>
            <div className="overflow-x-auto">
                <table className="min-w-full">
                    <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                        {recentTransactions.length > 0 ? recentTransactions.map(tx => (
                            <tr key={`${tx.type}-${tx.id}`}>
                                <td className="py-3 pr-4">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${tx.type === 'sale' ? 'bg-green-100' : 'bg-yellow-100'}`}>
                                        {tx.type === 'sale' ? 
                                            <svg className="h-5 w-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg> :
                                            <svg className="h-5 w-5 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 15v-1a4 4 0 00-4-4H8m0 0l3 3m-3-3l3-3" /></svg>
                                        }
                                    </div>
                                </td>
                                <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-300 whitespace-nowrap">{new Date(tx.date).toLocaleDateString()}</td>
                                <td className="py-3 px-4 text-sm font-medium text-gray-800 dark:text-gray-100">
                                    {tx.type === 'sale' ? `Sale #${(tx as SavedSale).saleNumber}` : `Return #${(tx as SavedReturn).returnNumber}`}
                                </td>
                                <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-300">{tx.items.length} items</td>
                                <td className="py-3 px-4 text-right text-sm font-bold whitespace-nowrap">
                                    <span className={tx.type === 'sale' ? 'text-green-600' : 'text-yellow-600'}>
                                        {tx.type === 'sale' ? `+Tk. ${(tx as SavedSale).grandTotal.toFixed(2)}` : `-Tk. ${(tx as SavedReturn).totalRefund.toFixed(2)}`}
                                    </span>
                                </td>
                            </tr>
                        )) : (
                            <tr><td colSpan={5} className="py-4 text-center text-sm text-gray-500 dark:text-gray-400">No transactions yet.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    </div>
  );
};

export default Dashboard;