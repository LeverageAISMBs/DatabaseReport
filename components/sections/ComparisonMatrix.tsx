
import React, { useState, useMemo } from 'react';
import { COMPARISON_DATA } from '../../constants';

const ComparisonMatrix: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredData = useMemo(() => {
    if (!searchTerm) {
      return COMPARISON_DATA;
    }
    const lowercasedFilter = searchTerm.toLowerCase();
    return COMPARISON_DATA.filter((row) =>
      Object.values(row).some((value) =>
        String(value).toLowerCase().includes(lowercasedFilter)
      )
    );
  }, [searchTerm]);

  return (
    <section>
      <h2 className="text-3xl font-bold mb-4 text-cyan-700">Comparison Matrix</h2>
      <p className="text-lg text-stone-600 mb-6 max-w-3xl">This table provides a high-level summary of the technologies discussed. Use the search box to instantly filter the table by technology, type, use case, or any other keyword. This is designed to be an interactive tool to help you find the right technology for your needs.</p>

      <div className="mb-6">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Type to filter table (e.g., 'Postgres', 'Edge', 'Serverless')..."
          className="w-full max-w-lg p-3 border border-stone-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
        />
      </div>

      <div className="overflow-x-auto bg-white rounded-lg shadow-md border border-stone-200 max-h-[70vh]">
        <table className="min-w-full divide-y divide-stone-200">
          <thead className="bg-stone-50">
            <tr>
              <th className="py-3.5 px-4 text-left text-sm font-semibold text-stone-700">Technology</th>
              <th className="py-3.5 px-4 text-left text-sm font-semibold text-stone-700">Type</th>
              <th className="py-3.5 px-4 text-left text-sm font-semibold text-stone-700">Cost Model</th>
              <th className="py-3.5 px-4 text-left text-sm font-semibold text-stone-700">Strengths</th>
              <th className="py-3.5 px-4 text-left text-sm font-semibold text-stone-700">Weaknesses</th>
              <th className="py-3.5 px-4 text-left text-sm font-semibold text-stone-700">Optimal Use Case</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {filteredData.map((row) => (
              <tr key={row.technology}>
                <td className="p-4 font-semibold">{row.technology}</td>
                <td className="p-4">{row.type}</td>
                <td className="p-4">{row.costModel}</td>
                <td className="p-4">{row.strengths}</td>
                <td className="p-4">{row.weaknesses}</td>
                <td className="p-4">{row.optimalUseCase}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default ComparisonMatrix;
