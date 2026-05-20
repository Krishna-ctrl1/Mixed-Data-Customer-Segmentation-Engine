import { useState, useRef, useEffect } from 'react';
import Papa from 'papaparse';
import { 
  Upload, 
  FileText, 
  Settings2, 
  Layers, 
  Download, 
  AlertCircle, 
  CheckCircle2, 
  Activity, 
  Users,
  Database,
  RefreshCw,
  HelpCircle
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  Tooltip as ChartTooltip, 
  Legend, 
  ScatterChart, 
  Scatter, 
  XAxis, 
  YAxis, 
  ZAxis, 
  CartesianGrid,
  BarChart,
  Bar
} from 'recharts';

const CLUSTER_COLORS = [
  '#10b981', // emerald
  '#8b5cf6', // purple
  '#3b82f6', // blue
  '#f59e0b', // amber
  '#ec4899', // pink
  '#06b6d4', // cyan
  '#f43f5e', // rose
  '#14b8a6'  // teal
];

const sampleDataset = [
  { Age: 25, Income: 45000, Subscription: 'Basic', Region: 'North', MonthlySpend: 35, Satisfaction: 3 },
  { Age: 42, Income: 125000, Subscription: 'Premium', Region: 'South', MonthlySpend: 95, Satisfaction: 5 },
  { Age: 31, Income: 62000, Subscription: 'Standard', Region: 'West', MonthlySpend: 50, Satisfaction: 4 },
  { Age: 55, Income: 140000, Subscription: 'Premium', Region: 'East', MonthlySpend: 110, Satisfaction: 5 },
  { Age: 22, Income: 38000, Subscription: 'Basic', Region: 'North', MonthlySpend: 30, Satisfaction: 2 },
  { Age: 48, Income: 98000, Subscription: 'Standard', Region: 'East', MonthlySpend: 75, Satisfaction: 4 },
  { Age: 35, Income: 80000, Subscription: 'Standard', Region: 'West', MonthlySpend: 60, Satisfaction: 3 },
  { Age: 61, Income: 155000, Subscription: 'Premium', Region: 'South', MonthlySpend: 120, Satisfaction: 5 },
  { Age: 28, Income: 50000, Subscription: 'Basic', Region: 'West', MonthlySpend: 40, Satisfaction: 3 },
  { Age: 40, Income: 110000, Subscription: 'Premium', Region: 'North', MonthlySpend: 90, Satisfaction: 4 },
  { Age: 24, Income: 42000, Subscription: 'Basic', Region: 'South', MonthlySpend: 28, Satisfaction: 3 },
  { Age: 50, Income: 130000, Subscription: 'Premium', Region: 'West', MonthlySpend: 105, Satisfaction: 4 },
  { Age: 33, Income: 70000, Subscription: 'Standard', Region: 'North', MonthlySpend: 55, Satisfaction: 3 },
  { Age: 45, Income: 115000, Subscription: 'Standard', Region: 'South', MonthlySpend: 80, Satisfaction: 4 },
  { Age: 26, Income: 48000, Subscription: 'Basic', Region: 'East', MonthlySpend: 32, Satisfaction: 4 },
  { Age: 58, Income: 160000, Subscription: 'Premium', Region: 'East', MonthlySpend: 130, Satisfaction: 5 },
  { Age: 30, Income: 65000, Subscription: 'Standard', Region: 'South', MonthlySpend: 48, Satisfaction: 3 },
  { Age: 38, Income: 85000, Subscription: 'Standard', Region: 'West', MonthlySpend: 70, Satisfaction: 4 },
  { Age: 21, Income: 35000, Subscription: 'Basic', Region: 'North', MonthlySpend: 25, Satisfaction: 2 },
  { Age: 52, Income: 135000, Subscription: 'Premium', Region: 'North', MonthlySpend: 100, Satisfaction: 5 },
  { Age: 29, Income: 58000, Subscription: 'Basic', Region: 'East', MonthlySpend: 42, Satisfaction: 4 },
  { Age: 44, Income: 105000, Subscription: 'Standard', Region: 'West', MonthlySpend: 78, Satisfaction: 3 },
  { Age: 36, Income: 88000, Subscription: 'Standard', Region: 'South', MonthlySpend: 65, Satisfaction: 4 },
  { Age: 60, Income: 150000, Subscription: 'Premium', Region: 'West', MonthlySpend: 115, Satisfaction: 4 },
  { Age: 27, Income: 47000, Subscription: 'Basic', Region: 'South', MonthlySpend: 36, Satisfaction: 3 },
  { Age: 47, Income: 120000, Subscription: 'Premium', Region: 'North', MonthlySpend: 98, Satisfaction: 4 },
  { Age: 23, Income: 40000, Subscription: 'Basic', Region: 'West', MonthlySpend: 30, Satisfaction: 3 },
  { Age: 49, Income: 128000, Subscription: 'Premium', Region: 'East', MonthlySpend: 102, Satisfaction: 5 },
  { Age: 32, Income: 69000, Subscription: 'Standard', Region: 'East', MonthlySpend: 58, Satisfaction: 4 },
  { Age: 46, Income: 112000, Subscription: 'Standard', Region: 'North', MonthlySpend: 82, Satisfaction: 3 },
  { Age: 25, Income: 46000, Subscription: 'Basic', Region: 'North', MonthlySpend: 34, Satisfaction: 3 },
  { Age: 57, Income: 148000, Subscription: 'Premium', Region: 'South', MonthlySpend: 125, Satisfaction: 5 },
  { Age: 34, Income: 72000, Subscription: 'Standard', Region: 'West', MonthlySpend: 52, Satisfaction: 4 },
  { Age: 39, Income: 92000, Subscription: 'Standard', Region: 'East', MonthlySpend: 72, Satisfaction: 4 },
  { Age: 22, Income: 39000, Subscription: 'Basic', Region: 'South', MonthlySpend: 29, Satisfaction: 2 },
  { Age: 51, Income: 132000, Subscription: 'Premium', Region: 'East', MonthlySpend: 108, Satisfaction: 5 },
  { Age: 30, Income: 64000, Subscription: 'Standard', Region: 'North', MonthlySpend: 50, Satisfaction: 3 },
  { Age: 43, Income: 118000, Subscription: 'Premium', Region: 'West', MonthlySpend: 92, Satisfaction: 4 },
  { Age: 28, Income: 52000, Subscription: 'Basic', Region: 'East', MonthlySpend: 38, Satisfaction: 3 },
  { Age: 56, Income: 142000, Subscription: 'Premium', Region: 'North', MonthlySpend: 112, Satisfaction: 5 }
];

export default function App() {
  // File upload state
  const [rawData, setRawData] = useState([]);
  const [columns, setColumns] = useState([]);
  const [colSettings, setColSettings] = useState({});
  const [fileName, setFileName] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef(null);

  // Engine inputs
  const [nClusters, setNClusters] = useState(3);

  // Output state
  const [segmentedData, setSegmentedData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // UI state
  const [previewRows, setPreviewRows] = useState(5);
  const [selectedComparisonMetric, setSelectedComparisonMetric] = useState('');

  // Load sample dataset on mount to make dashboard interactive
  useEffect(() => {
    loadDataset(sampleDataset, "sample_customers.csv");
  }, []);

  const detectColumnTypes = (data, cols) => {
    const settings = {};
    if (data.length === 0) return settings;

    cols.forEach(col => {
      // Analyze first 10 rows for this column
      let numCount = 0;
      let nonNullCount = 0;
      
      for (let i = 0; i < Math.min(data.length, 10); i++) {
        const val = data[i][col];
        if (val !== undefined && val !== null && val !== '') {
          nonNullCount++;
          // check if numeric
          if (!isNaN(Number(val))) {
            numCount++;
          }
        }
      }

      // Default type prediction
      const isNumerical = nonNullCount > 0 && numCount / nonNullCount > 0.7;
      
      // Auto-ignore common ID-like fields
      const colLower = col.toLowerCase();
      const isIdCol = colLower === 'id' || colLower.endsWith('_id') || colLower === 'uuid' || colLower === 'email' || colLower === 'name';

      settings[col] = {
        enabled: !isIdCol,
        type: isNumerical ? 'numerical' : 'categorical'
      };
    });
    return settings;
  };

  const loadDataset = (data, name) => {
    if (!data || data.length === 0) return;
    const parsedCols = Object.keys(data[0]);
    
    // Clean data values: convert numerical predictions to actual JS numbers where applicable
    const cleanedData = data.map(row => {
      const cleanRow = { ...row };
      parsedCols.forEach(col => {
        const val = cleanRow[col];
        if (val !== null && val !== undefined && val !== '' && !isNaN(Number(val))) {
          cleanRow[col] = Number(val);
        }
      });
      return cleanRow;
    });

    setRawData(cleanedData);
    setColumns(parsedCols);
    setFileName(name);
    setSegmentedData([]); // Clear previous results
    setError(null);

    const settings = detectColumnTypes(cleanedData, parsedCols);
    setColSettings(settings);

    // Default the comparison metric to the first numerical column
    const numericals = Object.keys(settings).filter(c => settings[c].enabled && settings[c].type === 'numerical');
    if (numericals.length > 0) {
      setSelectedComparisonMetric(numericals[0]);
    } else {
      setSelectedComparisonMetric('');
    }
  };

  // CSV parsing handlers
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      parseCSV(file);
    }
  };

  const parseCSV = (file) => {
    setLoading(true);
    Papa.parse(file, {
      header: true,
      dynamicTyping: true,
      skipEmptyLines: true,
      complete: (results) => {
        setLoading(false);
        if (results.data && results.data.length > 0) {
          loadDataset(results.data, file.name);
        } else {
          setError("The uploaded CSV file is empty or formatted incorrectly.");
        }
      },
      error: (err) => {
        setLoading(false);
        setError(`CSV Parse Error: ${err.message}`);
      }
    });
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      parseCSV(e.dataTransfer.files[0]);
    }
  };

  // Run ML segmentation
  const handleSegmentation = async () => {
    if (rawData.length === 0) {
      setError("Please upload a dataset or load the sample data first.");
      return;
    }

    setLoading(true);
    setError(null);

    // Extract dynamic config columns
    const numericalCols = [];
    const categoricalCols = [];
    
    Object.keys(colSettings).forEach(col => {
      const settings = colSettings[col];
      if (settings.enabled) {
        if (settings.type === 'numerical') {
          numericalCols.push(col);
        } else {
          categoricalCols.push(col);
        }
      }
    });

    if (numericalCols.length === 0 && categoricalCols.length === 0) {
      setError("Please select at least one column to use for clustering.");
      setLoading(false);
      return;
    }

    const payload = {
      data: rawData,
      config: {
        n_clusters: nClusters,
        numerical_cols: numericalCols,
        categorical_cols: categoricalCols
      }
    };

    try {
      const response = await fetch('http://localhost:3000/api/segment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errPayload = await response.json().catch(() => ({}));
        throw new Error(errPayload.error || errPayload.details || 'Connection to ML Server failed.');
      }

      const results = await response.json();
      if (results.error) {
        throw new Error(results.error);
      }
      setSegmentedData(results);

      // Make sure the comparison metric is still valid
      if (numericalCols.length > 0 && !numericalCols.includes(selectedComparisonMetric)) {
        setSelectedComparisonMetric(numericalCols[0]);
      }
    } catch (err) {
      console.error(err);
      setError(err.message || 'Make sure your Node server is running on port 3000.');
    } finally {
      setLoading(false);
    }
  };

  // Toggle column parameters
  const toggleColumnEnabled = (col) => {
    setColSettings(prev => ({
      ...prev,
      [col]: { ...prev[col], enabled: !prev[col].enabled }
    }));
  };

  const setColumnType = (col, type) => {
    setColSettings(prev => ({
      ...prev,
      [col]: { ...prev[col], type }
    }));
  };

  // Dashboard Aggregates Computation
  const getDashboardData = () => {
    if (segmentedData.length === 0) return { pieData: [], barData: [], scatterData: [], profiles: [] };

    // 1. Pie/Donut Chart Data (Counts per Cluster)
    const counts = {};
    segmentedData.forEach(row => {
      counts[row.Cluster] = (counts[row.Cluster] || 0) + 1;
    });

    const pieData = Object.keys(counts).map(clusterId => {
      const count = counts[clusterId];
      return {
        name: `Cluster ${clusterId}`,
        value: count,
        percentage: ((count / segmentedData.length) * 100).toFixed(1)
      };
    }).sort((a, b) => a.name.localeCompare(b.name));

    // 2. Bar Chart Data (Comparison of chosen metric across clusters)
    const metricSums = {};
    const metricCounts = {};
    
    // Dynamically retrieve numerical fields in output
    const activeNumericalCols = Object.keys(colSettings).filter(c => colSettings[c].enabled && colSettings[c].type === 'numerical');

    segmentedData.forEach(row => {
      const c = row.Cluster;
      activeNumericalCols.forEach(numCol => {
        if (!metricSums[c]) {
          metricSums[c] = {};
          metricCounts[c] = 0;
        }
        if (metricSums[c][numCol] === undefined) {
          metricSums[c][numCol] = 0;
        }
        
        const val = Number(row[numCol]);
        if (!isNaN(val)) {
          metricSums[c][numCol] += val;
        }
      });
      if (metricCounts[c] !== undefined) {
        metricCounts[c]++;
      }
    });

    const barData = Object.keys(metricCounts).map(clusterId => {
      const count = metricCounts[clusterId];
      const resultObj = { name: `Cluster ${clusterId}` };
      
      activeNumericalCols.forEach(numCol => {
        const sum = metricSums[clusterId]?.[numCol] || 0;
        resultObj[numCol] = count > 0 ? Number((sum / count).toFixed(1)) : 0;
      });
      
      return resultObj;
    }).sort((a, b) => a.name.localeCompare(b.name));

    // 3. Scatter Plot Data (PCA coordinates grouped by cluster)
    const scatterDataByCluster = Array.from({ length: nClusters }, (_, clusterIdx) => {
      const filtered = segmentedData.filter(d => d.Cluster === clusterIdx);
      return {
        clusterName: `Cluster ${clusterIdx}`,
        color: CLUSTER_COLORS[clusterIdx % CLUSTER_COLORS.length],
        data: filtered.map((row, idx) => ({
          x: row.pca_x !== undefined ? Number(row.pca_x.toFixed(4)) : 0,
          y: row.pca_y !== undefined ? Number(row.pca_y.toFixed(4)) : 0,
          original: row
        }))
      };
    });

    // 4. Cluster Profile Cards Summary
    // Find representative characteristics (centroids / modes) for each cluster
    const activeCategoricalCols = Object.keys(colSettings).filter(c => colSettings[c].enabled && colSettings[c].type === 'categorical');

    const profiles = Array.from({ length: nClusters }, (_, clusterIdx) => {
      const clusterRows = segmentedData.filter(d => d.Cluster === clusterIdx);
      if (clusterRows.length === 0) return null;

      // Stats for numerical fields
      const numAverages = {};
      activeNumericalCols.forEach(numCol => {
        const avg = clusterRows.reduce((sum, r) => sum + (Number(r[numCol]) || 0), 0) / clusterRows.length;
        numAverages[numCol] = avg;
      });

      // Modes for categorical fields
      const catModes = {};
      activeCategoricalCols.forEach(catCol => {
        const freq = {};
        clusterRows.forEach(r => {
          const val = r[catCol];
          freq[val] = (freq[val] || 0) + 1;
        });
        
        let modeVal = "N/A";
        let maxCount = -1;
        Object.keys(freq).forEach(val => {
          if (freq[val] > maxCount) {
            maxCount = freq[val];
            modeVal = val;
          }
        });
        catModes[catCol] = modeVal;
      });

      // Generate a marketing label prediction
      let label = `Segment ${clusterIdx}`;
      if (numAverages['Income'] !== undefined && numAverages['Age'] !== undefined) {
        const avgIncome = numAverages['Income'];
        const avgAge = numAverages['Age'];
        if (avgIncome > 100000 && avgAge > 40) {
          label = "Premium Affluent Seniors";
        } else if (avgIncome > 80000 && avgAge <= 40) {
          label = "High-Earning Young Professionals";
        } else if (avgIncome < 55000 && avgAge < 30) {
          label = "Budget-Conscious Digital Locals";
        } else if (avgAge > 50) {
          label = "Moderate Income Elders";
        } else {
          label = "Balanced Suburban Households";
        }
      } else if (clusterRows.length > 0) {
        label = `Group ${clusterIdx + 1} Profile`;
      }

      return {
        clusterId: clusterIdx,
        label,
        count: clusterRows.length,
        percentage: ((clusterRows.length / segmentedData.length) * 100).toFixed(1),
        numericalStats: numAverages,
        categoricalStats: catModes
      };
    }).filter(Boolean);

    return { pieData, barData, scatterData: scatterDataByCluster, profiles };
  };

  const { pieData, barData, scatterData, profiles } = getDashboardData();

  // Export results to CSV
  const handleExportCSV = () => {
    if (segmentedData.length === 0) return;
    
    // Convert segmentedData to CSV
    const csvContent = Papa.unparse(segmentedData);
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `segmented_${fileName || 'dataset'}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans selection:bg-indigo-500 selection:text-white">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Modern Header Banner */}
        <header className="relative overflow-hidden bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20"></div>
          
          <div className="relative z-10 space-y-2">
            <div className="flex items-center gap-3">
              <span className="bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase">
                V2.0 Engine Active
              </span>
              <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase flex items-center gap-1">
                <Database size={10} /> ML Powered
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-black tracking-tight text-white bg-clip-text bg-gradient-to-r from-white via-slate-100 to-indigo-200">
              Mixed-Data Customer Segmentation
            </h1>
            <p className="text-slate-400 text-sm md:text-base max-w-2xl leading-relaxed">
              Upload custom CSV datasets. Dynamic variables classification and segmentation using unsupervised clustering (K-Prototypes, KMeans, or KModes) with dimensionality reduction.
            </p>
          </div>

          <div className="relative z-10 flex gap-2">
            <button
              onClick={() => loadDataset(sampleDataset, "sample_customers.csv")}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-4 py-2.5 rounded-xl border border-slate-700 font-medium text-xs transition duration-200 flex items-center gap-1.5 active:scale-95 shadow-md"
            >
              <RefreshCw size={14} /> Load Sample
            </button>
          </div>
        </header>

        {/* Global Error Banner */}
        {error && (
          <div className="p-4 bg-rose-950/40 border border-rose-500/50 rounded-2xl flex items-start gap-3 text-rose-200 shadow-lg shadow-rose-950/10 animate-shake">
            <AlertCircle className="shrink-0 mt-0.5 text-rose-400" />
            <div className="text-sm">
              <span className="font-bold">Execution Failed:</span> {error}
              <div className="mt-1.5 text-xs text-rose-400/80">
                Ensure backend dependency environment is working and server is listening on port 3000.
              </div>
            </div>
          </div>
        )}

        {/* Main Work Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: File Ingest & Schema Editor */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Uploader Box */}
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl relative">
              <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Upload size={18} className="text-indigo-400" />
                1. Dataset Ingestion
              </h2>

              <div 
                className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-200 cursor-pointer ${
                  dragActive 
                    ? 'border-indigo-400 bg-indigo-500/5' 
                    : 'border-slate-800 bg-slate-950 hover:bg-slate-900 hover:border-slate-700'
                }`}
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current.click()}
              >
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileUpload} 
                  accept=".csv" 
                  className="hidden" 
                />
                
                <div className="flex flex-col items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-slate-900 flex items-center justify-center border border-slate-800 shadow-inner group-hover:scale-110 transition duration-200">
                    <FileText className="text-indigo-400" size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Drag & drop your CSV file here, or <span className="text-indigo-400 hover:underline">browse</span>
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      Supports tabular CSV files with mixed text and numerical values.
                    </p>
                  </div>
                </div>
              </div>

              {fileName && (
                <div className="mt-4 p-3 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-slate-300 overflow-hidden">
                    <CheckCircle2 className="text-emerald-400 shrink-0" size={16} />
                    <span className="font-semibold truncate">{fileName}</span>
                    <span className="text-xs text-slate-500 shrink-0">({rawData.length} rows loaded)</span>
                  </div>
                </div>
              )}
            </div>

            {/* Table Preview */}
            {rawData.length > 0 && (
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
                <div className="flex justify-between items-center">
                  <h2 className="text-base font-bold text-white flex items-center gap-2">
                    <Database size={16} className="text-indigo-400" />
                    Dataset Preview
                  </h2>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-slate-400">Rows to preview:</span>
                    <select 
                      value={previewRows} 
                      onChange={(e) => setPreviewRows(Number(e.target.value))}
                      className="bg-slate-950 border border-slate-800 rounded px-2 py-1 focus:ring-1 focus:ring-indigo-500 text-white"
                    >
                      <option value={5}>5 Rows</option>
                      <option value={10}>10 Rows</option>
                      <option value={20}>20 Rows</option>
                    </select>
                  </div>
                </div>

                <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950">
                  <table className="w-full text-left border-collapse text-xs text-slate-300">
                    <thead>
                      <tr className="border-b border-slate-800 bg-slate-900/50">
                        <th className="p-3 text-slate-400 font-bold w-12 text-center">#</th>
                        {columns.map((col, idx) => (
                          <th key={idx} className="p-3 font-semibold text-slate-300 border-r border-slate-800/30 whitespace-nowrap">
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/30">
                      {rawData.slice(0, previewRows).map((row, idx) => (
                        <tr key={idx} className="hover:bg-slate-900/30">
                          <td className="p-3 border-r border-slate-800/30 text-center font-medium text-slate-500">{idx + 1}</td>
                          {columns.map((col, cIdx) => (
                            <td key={cIdx} className="p-3 whitespace-nowrap font-mono max-w-xs truncate border-r border-slate-800/30">
                              {row[col] !== null && row[col] !== undefined ? String(row[col]) : <span className="text-slate-600">null</span>}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

          </div>

          {/* RIGHT: Variable Settings & Engine Configuration */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-6">
              
              <h2 className="text-lg font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-3">
                <Settings2 size={18} className="text-indigo-400" />
                2. Engine Settings
              </h2>

              {/* Cluster Count Slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <label className="font-semibold text-slate-300">Target Clusters (K)</label>
                  <span className="bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-extrabold px-3 py-0.5 rounded-full text-xs">
                    {nClusters} Clusters
                  </span>
                </div>
                <input 
                  type="range" 
                  min="2" 
                  max="8" 
                  value={nClusters}
                  onChange={(e) => setNClusters(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-indigo-500 focus:outline-none"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-mono px-1">
                  <span>K=2 (Broad)</span>
                  <span>K=5</span>
                  <span>K=8 (Granular)</span>
                </div>
              </div>

              {/* Dynamic Column Schema Setup */}
              {columns.length > 0 ? (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-slate-300 flex items-center gap-1.5">
                      <Layers size={14} className="text-indigo-400" />
                      Configure Schema
                    </span>
                    <span className="text-[10px] text-slate-500">Enable/disable columns & types</span>
                  </div>

                  <div className="space-y-2 max-h-80 overflow-y-auto pr-1 bg-slate-950 p-3 rounded-2xl border border-slate-850">
                    {columns.map((col, idx) => {
                      const settings = colSettings[col] || { enabled: false, type: 'categorical' };
                      return (
                        <div 
                          key={idx} 
                          className={`flex items-center justify-between p-2.5 rounded-xl border transition duration-150 ${
                            settings.enabled 
                              ? 'bg-slate-900 border-slate-800' 
                              : 'bg-slate-950/40 border-slate-950 opacity-40 hover:opacity-75'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <input 
                              type="checkbox" 
                              checked={settings.enabled} 
                              onChange={() => toggleColumnEnabled(col)}
                              className="rounded border-slate-700 bg-slate-950 text-indigo-600 focus:ring-0 focus:ring-offset-0 cursor-pointer h-4 w-4"
                            />
                            <span className="text-xs font-bold text-slate-300 truncate" title={col}>
                              {col}
                            </span>
                          </div>

                          {settings.enabled && (
                            <div className="flex gap-1">
                              <button
                                type="button"
                                onClick={() => setColumnType(col, 'numerical')}
                                className={`px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wide transition uppercase ${
                                  settings.type === 'numerical'
                                    ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                                    : 'bg-slate-950 text-slate-500 border border-transparent hover:text-slate-300'
                                }`}
                              >
                                Numerical
                              </button>
                              <button
                                type="button"
                                onClick={() => setColumnType(col, 'categorical')}
                                className={`px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wide transition uppercase ${
                                  settings.type === 'categorical'
                                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                                    : 'bg-slate-950 text-slate-500 border border-transparent hover:text-slate-300'
                                }`}
                              >
                                Categorical
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="text-center p-6 border border-slate-800 border-dashed rounded-2xl bg-slate-950/40 text-slate-500 text-xs">
                  Upload a dataset to customize the schema configuration.
                </div>
              )}

              {/* Execution Trigger */}
              <button 
                onClick={handleSegmentation}
                disabled={loading || rawData.length === 0}
                className="w-full bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 disabled:from-indigo-900 disabled:to-indigo-950 disabled:cursor-not-allowed text-white font-bold text-sm py-4.5 rounded-2xl transition duration-200 flex items-center justify-center gap-2 shadow-lg active:scale-[0.99] border-t border-indigo-400/20"
              >
                {loading ? (
                  <>
                    <Activity className="animate-pulse text-emerald-400" size={18} />
                    Processing Clustering Engine...
                  </>
                ) : (
                  <>
                    <Activity size={18} />
                    Compute Customer Segments
                  </>
                )}
              </button>

            </div>
          </div>

        </div>

        {/* RESULTS: Visual Analytics Dashboard */}
        {segmentedData.length > 0 && (
          <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl space-y-8 animate-fade-in relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-3xl pointer-events-none -mr-60 -mt-60"></div>
            
            <header className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-slate-800 pb-5">
              <div>
                <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase">
                  Analysis Complete
                </span>
                <h2 className="text-2xl font-black text-white mt-2">
                  Customer Segmentation Dashboard
                </h2>
              </div>
              <button
                onClick={handleExportCSV}
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm px-5 py-3 rounded-2xl transition duration-200 flex items-center justify-center gap-2 active:scale-95 border-t border-indigo-400/20 shadow-md"
              >
                <Download size={16} /> Export Clustered Dataset
              </button>
            </header>

            {/* Macro Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="bg-slate-950 border border-slate-800 p-5 rounded-2xl shadow-inner space-y-1">
                <span className="text-slate-500 text-xs font-bold uppercase tracking-wider">Total Evaluated</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-black text-white">{segmentedData.length}</span>
                  <span className="text-xs text-slate-400">customer records</span>
                </div>
              </div>

              <div className="bg-slate-950 border border-slate-800 p-5 rounded-2xl shadow-inner space-y-1">
                <span className="text-slate-500 text-xs font-bold uppercase tracking-wider">Discovered Groups</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-black text-white">{nClusters}</span>
                  <span className="text-xs text-slate-400">distinct segments</span>
                </div>
              </div>

              <div className="bg-slate-950 border border-slate-800 p-5 rounded-2xl shadow-inner space-y-1">
                <span className="text-slate-500 text-xs font-bold uppercase tracking-wider">Dominant Segment</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-black text-indigo-400">
                    {pieData.length > 0 ? pieData.reduce((prev, current) => (prev.value > current.value) ? prev : current).name : 'N/A'}
                  </span>
                  <span className="text-xs text-slate-400">
                    ({pieData.length > 0 ? pieData.reduce((prev, current) => (prev.value > current.value) ? prev : current).percentage : '0'}% size)
                  </span>
                </div>
              </div>
            </div>

            {/* Charting Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Pie: Cluster Distributions */}
              <div className="lg:col-span-4 bg-slate-950 border border-slate-850 rounded-2xl p-5 space-y-3">
                <div className="space-y-1">
                  <h3 className="text-sm font-extrabold text-white uppercase tracking-wider">Segment Size Shares</h3>
                  <p className="text-[11px] text-slate-500">Distribution proportion of total audience</p>
                </div>
                <div className="h-64 flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={3}
                        dataKey="value"
                      >
                        {pieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={CLUSTER_COLORS[index % CLUSTER_COLORS.length]} />
                        ))}
                      </Pie>
                      <ChartTooltip
                        content={({ active, payload }) => {
                          if (active && payload && payload.length) {
                            const data = payload[0].payload;
                            return (
                              <div className="bg-slate-900 border border-slate-800 p-3 rounded-lg text-xs space-y-1 shadow-xl">
                                <span className="font-bold text-white">{data.name}</span>
                                <div className="text-slate-400">
                                  Volume: <span className="text-slate-200 font-bold">{data.value}</span>
                                </div>
                                <div className="text-slate-400">
                                  Percentage: <span className="text-emerald-400 font-bold">{data.percentage}%</span>
                                </div>
                              </div>
                            );
                          }
                          return null;
                        }}
                      />
                      <Legend 
                        verticalAlign="bottom" 
                        height={36} 
                        iconType="circle"
                        formatter={(value, entry, index) => {
                          return <span className="text-xs font-semibold text-slate-400">{value}</span>;
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* PCA: 2D Projection Scatter Map */}
              <div className="lg:col-span-8 bg-slate-950 border border-slate-850 rounded-2xl p-5 space-y-3">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2">
                  <div className="space-y-1">
                    <h3 className="text-sm font-extrabold text-white uppercase tracking-wider flex items-center gap-1">
                      2D PCA Segment Mapping
                      <HelpCircle size={13} className="text-slate-500 hover:text-slate-400 cursor-help" title="FAMD/PCA Dimensionality Reduction projects numerical & one-hot encoded categorical variables into a two-dimensional visual space." />
                    </h3>
                    <p className="text-[11px] text-slate-500">Spatial visualization of cluster separation (closer dots share feature traits)</p>
                  </div>
                </div>

                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <ScatterChart
                      margin={{ top: 10, right: 10, bottom: 10, left: -20 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                      <XAxis type="number" dataKey="x" name="PCA Component 1" stroke="#475569" tick={{ fontSize: 10 }} />
                      <YAxis type="number" dataKey="y" name="PCA Component 2" stroke="#475569" tick={{ fontSize: 10 }} />
                      <ZAxis range={[50, 70]} />
                      <ChartTooltip
                        cursor={{ strokeDasharray: '3 3' }}
                        content={({ active, payload }) => {
                          if (active && payload && payload.length) {
                            const data = payload[0].payload.original;
                            // Show first 4 properties of the data row
                            const shownKeys = Object.keys(data).filter(k => k !== 'Cluster' && k !== 'pca_x' && k !== 'pca_y').slice(0, 4);
                            return (
                              <div className="bg-slate-900 border border-slate-800 p-3 rounded-lg text-xs space-y-2 shadow-xl max-w-xs">
                                <div className="flex justify-between items-center gap-4">
                                  <span className="font-extrabold text-white">Record Details</span>
                                  <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase`} style={{ backgroundColor: `${CLUSTER_COLORS[data.Cluster % CLUSTER_COLORS.length]}20`, color: CLUSTER_COLORS[data.Cluster % CLUSTER_COLORS.length], border: `1px solid ${CLUSTER_COLORS[data.Cluster % CLUSTER_COLORS.length]}30` }}>
                                    Cluster {data.Cluster}
                                  </span>
                                </div>
                                <div className="space-y-1 text-slate-400 font-mono text-[10px]">
                                  {shownKeys.map((k, idx) => (
                                    <div key={idx} className="flex justify-between gap-3 border-b border-slate-800 pb-0.5 last:border-0">
                                      <span>{k}:</span>
                                      <span className="text-slate-200 font-bold">{String(data[k])}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            );
                          }
                          return null;
                        }}
                      />
                      {scatterData.map((group, idx) => (
                        <Scatter 
                          key={idx} 
                          name={group.clusterName} 
                          data={group.data} 
                          fill={group.color} 
                        />
                      ))}
                      <Legend 
                        iconType="circle"
                        formatter={(value) => <span className="text-xs font-semibold text-slate-400">{value}</span>}
                      />
                    </ScatterChart>
                  </ResponsiveContainer>
                </div>
              </div>

            </div>

            {/* Profile Statistics Comparison Dashboard */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Metric Breakdown Stats */}
              {selectedComparisonMetric && barData.length > 0 && (
                <div className="lg:col-span-5 bg-slate-950 border border-slate-850 rounded-2xl p-5 space-y-4">
                  <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                    <div className="space-y-1">
                      <h3 className="text-xs font-extrabold text-white uppercase tracking-wider">Metrics Intersect</h3>
                      <p className="text-[10px] text-slate-500">Average numerical metric values per cluster</p>
                    </div>
                    
                    <select
                      value={selectedComparisonMetric}
                      onChange={(e) => setSelectedComparisonMetric(e.target.value)}
                      className="bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1 text-xs text-indigo-300 font-bold focus:ring-1 focus:ring-indigo-500 cursor-pointer"
                    >
                      {Object.keys(colSettings)
                        .filter(c => colSettings[c].enabled && colSettings[c].type === 'numerical')
                        .map((c, idx) => (
                          <option key={idx} value={c} className="bg-slate-900 text-slate-200">
                            Avg. {c}
                          </option>
                        ))}
                    </select>
                  </div>

                  <div className="h-56">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={barData} margin={{ left: -20, right: 10 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                        <XAxis dataKey="name" stroke="#475569" tick={{ fontSize: 10 }} />
                        <YAxis stroke="#475569" tick={{ fontSize: 10 }} />
                        <ChartTooltip 
                          content={({ active, payload }) => {
                            if (active && payload && payload.length) {
                              const data = payload[0].payload;
                              return (
                                <div className="bg-slate-900 border border-slate-800 p-2.5 rounded-lg text-xs shadow-xl">
                                  <span className="font-bold text-slate-400">{data.name}</span>
                                  <div className="text-white font-black mt-1">
                                    Mean {selectedComparisonMetric}: <span className="text-indigo-400">{data[selectedComparisonMetric]}</span>
                                  </div>
                                </div>
                              );
                            }
                            return null;
                          }}
                        />
                        <Bar dataKey={selectedComparisonMetric} radius={[4, 4, 0, 0]}>
                          {barData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={CLUSTER_COLORS[index % CLUSTER_COLORS.length]} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              )}

              {/* Profiles Checklist cards */}
              <div className={`${selectedComparisonMetric ? 'lg:col-span-7' : 'lg:col-span-12'} space-y-4`}>
                <div className="space-y-1">
                  <h3 className="text-xs font-extrabold text-white uppercase tracking-wider">Cluster Profiling Cards</h3>
                  <p className="text-[10px] text-slate-500">Summary profiles of centroid attributes per cluster</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {profiles.map((prof, idx) => (
                    <div 
                      key={idx} 
                      className="bg-slate-950 border border-slate-850 p-5 rounded-2xl relative overflow-hidden flex flex-col justify-between"
                    >
                      <div className="absolute top-0 left-0 w-1.5 h-full" style={{ backgroundColor: CLUSTER_COLORS[prof.clusterId % CLUSTER_COLORS.length] }}></div>
                      
                      <div className="space-y-3 pl-2">
                        {/* Header */}
                        <div className="flex justify-between items-start gap-4">
                          <div>
                            <span className="text-[9px] font-bold tracking-wider uppercase text-slate-500">
                              Cluster {prof.clusterId} ({prof.percentage}%)
                            </span>
                            <h4 className="text-sm font-black text-white mt-0.5">
                              {prof.label}
                            </h4>
                          </div>
                          <span className="bg-slate-900 border border-slate-800 text-[10px] font-bold text-slate-400 px-2 py-0.5 rounded">
                            n={prof.count}
                          </span>
                        </div>

                        {/* Numerical Stats */}
                        {Object.keys(prof.numericalStats).length > 0 && (
                          <div className="space-y-1 text-xs">
                            <span className="text-[9px] text-indigo-400 font-extrabold uppercase tracking-wide">Key Averages</span>
                            <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-[11px] font-mono text-slate-300">
                              {Object.keys(prof.numericalStats).slice(0, 4).map((k, kIdx) => (
                                <div key={kIdx} className="flex justify-between border-b border-slate-900 pb-0.5">
                                  <span className="text-slate-500 truncate">{k}</span>
                                  <span className="font-bold text-slate-200">{Number(prof.numericalStats[k].toFixed(1)).toLocaleString()}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Categorical Stats */}
                        {Object.keys(prof.categoricalStats).length > 0 && (
                          <div className="space-y-1 text-xs">
                            <span className="text-[9px] text-emerald-400 font-extrabold uppercase tracking-wide">Common Modals</span>
                            <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-[11px] font-mono text-slate-300">
                              {Object.keys(prof.categoricalStats).slice(0, 4).map((k, kIdx) => (
                                <div key={kIdx} className="flex justify-between border-b border-slate-900 pb-0.5">
                                  <span className="text-slate-500 truncate">{k}</span>
                                  <span className="font-bold text-slate-200 truncate max-w-[70px]" title={prof.categoricalStats[k]}>{prof.categoricalStats[k]}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                    </div>
                  ))}
                </div>
              </div>

            </div>

          </section>
        )}

      </div>
    </div>
  );
}