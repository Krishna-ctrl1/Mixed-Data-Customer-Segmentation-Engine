import { useState } from 'react';

export default function App() {
  const [segmentedData, setSegmentedData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const sampleData = [
    { Age: 25, Income: 50000, Subscription: 'Basic', Region: 'North' },
    { Age: 45, Income: 120000, Subscription: 'Premium', Region: 'South' },
    { Age: 22, Income: 48000, Subscription: 'Basic', Region: 'North' },
    { Age: 50, Income: 130000, Subscription: 'Premium', Region: 'South' },
    { Age: 27, Income: 55000, Subscription: 'Basic', Region: 'West' }
  ];

  const handleSegmentation = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('http://localhost:3000/api/segment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(sampleData),
      });
      
      if (!response.ok) {
        throw new Error('Failed to fetch');
      }

      const data = await response.json();
      setSegmentedData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-8 font-sans">
      <div className="max-w-5xl mx-auto">
        
        <header className="mb-10">
          <h1 className="text-4xl font-extrabold tracking-tight mb-2 text-white">
            Customer Segmentation Engine
          </h1>
          <p className="text-slate-400 text-lg">
            Mixed-Data processing powered by K-Prototypes
          </p>
        </header>

        <section className="mb-10 bg-slate-800 p-6 rounded-xl border border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold mb-1">Analyze Dataset</h2>
              <p className="text-sm text-slate-400">Push 5 sample records through the pipeline.</p>
            </div>
            <button 
              onClick={handleSegmentation}
              disabled={loading}
              className="bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg font-medium transition-colors"
            >
              {loading ? "Processing Engine..." : "Run Segmentation"}
            </button>
          </div>
          
          {error && (
            <div className="mt-4 p-4 bg-red-900/50 border border-red-500 rounded-lg text-red-200">
              {error} - Ensure your Node server is running on port 3000.
            </div>
          )}
        </section>

        {segmentedData.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {segmentedData.map((customer, idx) => (
              <div key={idx} className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-xl relative overflow-hidden">
                
                <div className={`absolute top-0 left-0 w-2 h-full ${customer.Cluster === 0 ? 'bg-emerald-500' : 'bg-purple-500'}`}></div>
                
                <div className="flex justify-between items-start mb-4 pl-4">
                  <h3 className="text-lg font-bold text-white">Customer {idx + 1}</h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    customer.Cluster === 0 
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' 
                      : 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                  }`}>
                    Cluster {customer.Cluster}
                  </span>
                </div>
                
                <div className="space-y-3 pl-4 text-sm">
                  <div className="flex justify-between border-b border-slate-700 pb-2">
                    <span className="text-slate-400">Age</span>
                    <span className="font-medium text-slate-200">{customer.Age}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-700 pb-2">
                    <span className="text-slate-400">Income</span>
                    <span className="font-medium text-slate-200">${customer.Income.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-700 pb-2">
                    <span className="text-slate-400">Tier</span>
                    <span className="font-medium text-slate-200">{customer.Subscription}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Region</span>
                    <span className="font-medium text-slate-200">{customer.Region}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}