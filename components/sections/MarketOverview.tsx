
import React from 'react';
import MarketShareChart from '../charts/MarketShareChart';

const MarketOverview: React.FC = () => {
  return (
    <section>
      <h2 className="text-3xl font-bold mb-4 text-cyan-700">Market Overview: A Fragmented Pie</h2>
      <p className="text-lg text-stone-600 mb-8 max-w-3xl">This section provides a high-level snapshot of the current database market. The most telling story is the decline of the "Big 3" (Oracle, Microsoft SQL Server, IBM) as a total share, and the relentless rise of open-source models, particularly Postgres. The chart below represents an estimated breakdown of new application deployments and developer mindshare as of late 2025. It's not just about who has the most legacy installations, but about who is winning the future.</p>
      
      <div className="bg-white p-6 rounded-lg shadow-md border border-stone-200">
        <h3 className="text-xl font-semibold text-center text-stone-700 mb-4">Developer Mindshare & New Deployments (2025)</h3>
        <MarketShareChart />
        <p className="text-center text-sm text-stone-500 mt-4">This doughnut chart illustrates the fragmentation. While Postgres and MySQL (the open-source titans) command a massive combined share, specialized "Other" category and platforms like Firebase and MongoDB show that "one size fits all" is officially dead. Developers are picking the right tool for the job.</p>
      </div>
    </section>
  );
};

export default MarketOverview;
