
import React, { useState, useEffect, useCallback } from 'react';
import { 
  BarChart3, 
  Activity, 
  Database, 
  ShieldCheck, 
  Zap, 
  BrainCircuit, 
  Terminal, 
  Server,
  RefreshCw,
  AlertCircle,
  Github,
  FileCode
} from 'lucide-react';
import RealTimeChart from './components/RealTimeChart';
import PipelineDiagram from './components/PipelineDiagram';
import { generateInsights } from './services/geminiService';
import { DataPoint, PipelineStep, AIInsight } from './types';

const INITIAL_STEPS: PipelineStep[] = [
  { id: 'ING', label: 'Kafka Ingestion', status: 'running', tech: 'Kafka | ADF', description: 'Heterogeneous data ingestion from multi-source streams.' },
  { id: 'ETL', label: 'Spark Processing', status: 'running', tech: 'Databricks', description: 'Real-time transformation and Delta Lake persistence.' },
  { id: 'AI', label: 'ML Inference', status: 'running', tech: 'PyTorch | Azure ML', description: 'Live LSTM-based anomaly detection and prediction.' },
  { id: 'OUT', label: 'REST Serving', status: 'idle', tech: 'Azure Functions', description: 'Exposing predictions via near-zero latency endpoints.' }
];

const App: React.FC = () => {
  const [data, setData] = useState<DataPoint[]>([]);
  const [steps, setSteps] = useState<PipelineStep[]>(INITIAL_STEPS);
  const [insight, setInsight] = useState<AIInsight | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [metrics, setMetrics] = useState({
    latency: 24,
    throughput: 1250,
    anomaliesFound: 0
  });

  // Generate mock stream data
  useEffect(() => {
    const interval = setInterval(() => {
      setData(prev => {
        const lastVal = prev.length > 0 ? prev[prev.length - 1].value : 50;
        const drift = (Math.random() - 0.5) * 10;
        const newVal = Math.max(20, Math.min(100, lastVal + drift));
        
        // Randomly spike to create an anomaly
        const isAnomaly = Math.random() > 0.96;
        const finalVal = isAnomaly ? newVal * 1.5 : newVal;
        
        const newDataPoint: DataPoint = {
          timestamp: new Date().toLocaleTimeString(),
          value: parseFloat(finalVal.toFixed(2)),
          predictedValue: parseFloat((newVal + (Math.random() - 0.5) * 5).toFixed(2)),
          anomalyScore: isAnomaly ? 0.95 : Math.random() * 0.3,
          isAnomaly
        };

        if (isAnomaly) {
            setMetrics(m => ({ ...m, anomaliesFound: m.anomaliesFound + 1 }));
            // Set warning in pipeline
            setSteps(s => s.map(step => step.id === 'AI' ? { ...step, status: 'warning' } : step));
            setTimeout(() => {
                setSteps(s => s.map(step => step.id === 'AI' ? { ...step, status: 'running' } : step));
            }, 2000);
        }

        return [...prev.slice(-40), newDataPoint];
      });

      setMetrics(m => ({
        ...m,
        latency: Math.floor(20 + Math.random() * 10),
        throughput: 1200 + Math.floor(Math.random() * 100)
      }));
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  const handleRunAnalysis = async () => {
    if (data.length < 5) return;
    setIsAnalyzing(true);
    const result = await generateInsights(data);
    setInsight(result);
    setIsAnalyzing(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      {/* Sidebar / Nav */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Activity size={20} className="text-white" />
            </div>
            <h1 className="text-xl font-bold tracking-tight">FinPulse <span className="gradient-text">AI Pipeline</span></h1>
          </div>
          <div className="flex items-center gap-4 text-sm font-medium">
            <div className="hidden md:flex items-center gap-4 mr-4 text-slate-400">
              <span className="flex items-center gap-1"><FileCode size={14}/> /src/models</span>
              <span className="flex items-center gap-1"><Database size={14}/> Delta Lake</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1 bg-emerald-500/10 text-emerald-400 rounded-full border border-emerald-500/20">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
              Pipeline Live
            </div>
            <button className="bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-lg transition-colors border border-slate-700 flex items-center gap-2">
              <Github size={16}/> Repository
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        {/* Technical Overview Header */}
        <section className="bg-slate-900/40 rounded-3xl p-8 border border-slate-800 glow">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-4">Real-Time Predictive Analytics</h2>
              <p className="text-slate-400 text-lg leading-relaxed mb-6">
                A professional-grade repository demonstrating distributed ETL, time-series forecasting, and automated anomaly detection. 
                Integrating <span className="text-blue-400">PySpark</span>, <span className="text-blue-400">Kafka</span>, and <span className="text-purple-400">LSTMs</span>.
              </p>
              <div className="flex flex-wrap gap-2">
                {["/ingestion", "/preprocessing", "/models", "/pipelines", "/deployment"].map(path => (
                  <span key={path} className="px-3 py-1 bg-slate-800 rounded-md text-xs font-mono text-blue-300 border border-slate-700">
                    {path}
                  </span>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <MetricCard 
                icon={<Zap className="text-yellow-400" size={20} />} 
                label="End-to-End Latency" 
                value={`${metrics.latency}ms`} 
                trend="Stable"
              />
              <MetricCard 
                icon={<BarChart3 className="text-blue-400" size={20} />} 
                label="Throughput" 
                value={`${metrics.throughput} tps`} 
                trend="+2.4%"
              />
              <MetricCard 
                icon={<BrainCircuit className="text-purple-400" size={20} />} 
                label="Anomalies Found" 
                value={metrics.anomaliesFound.toString()} 
                trend="Real-time"
              />
              <MetricCard 
                icon={<ShieldCheck className="text-emerald-400" size={20} />} 
                label="Uptime SLA" 
                value="99.99%" 
                trend="Enterprise"
              />
            </div>
          </div>

          <div className="mt-12 border-t border-slate-800 pt-8">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-6 flex items-center gap-2">
              <Server size={14} /> Pipeline Architecture Visualization
            </h3>
            <PipelineDiagram steps={steps} />
          </div>
        </section>

        {/* Dashboard Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Visualizer */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-slate-900/40 rounded-3xl p-6 border border-slate-800">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <Activity size={18} className="text-blue-500" /> Live Operational Stream
                </h3>
                <div className="flex gap-2">
                  <span className="flex items-center gap-2 text-xs text-blue-400 bg-blue-400/10 px-2 py-1 rounded">
                    <div className="w-2 h-2 rounded-full bg-blue-500"></div> Actual
                  </span>
                  <span className="flex items-center gap-2 text-xs text-purple-400 bg-purple-400/10 px-2 py-1 rounded">
                    <div className="w-2 h-2 rounded-full bg-purple-500"></div> Predicted
                  </span>
                </div>
              </div>
              <RealTimeChart data={data} />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <FeatureCard 
                title="Explainable AI (XAI)"
                description="LSTM attention weights mapped to FFT-based features, revealing frequency-domain patterns in financial shifts."
                icon={<BrainCircuit className="text-purple-400" />}
              />
              <FeatureCard 
                title="Delta Lake Optimization"
                description="Z-Ordering and partitioning applied to 1TB+ datasets, ensuring sub-second query performance for historical audits."
                icon={<Database className="text-blue-400" />}
              />
            </div>
          </div>

          {/* AI Insights Panel */}
          <div className="space-y-6">
            <div className="bg-slate-900/40 rounded-3xl p-6 border border-slate-800 h-full flex flex-col">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <Terminal size={18} className="text-purple-500" /> AI Auditor Insights
                </h3>
                <button 
                  onClick={handleRunAnalysis}
                  disabled={isAnalyzing}
                  className="p-2 bg-purple-600 hover:bg-purple-500 rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-purple-500/20"
                >
                  <RefreshCw size={16} className={isAnalyzing ? 'animate-spin' : ''} />
                </button>
              </div>

              {!insight && !isAnalyzing ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-8 space-y-4">
                  <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center text-slate-500">
                    <BrainCircuit size={32} />
                  </div>
                  <p className="text-slate-400 text-sm">
                    Click refresh to trigger Gemini-3 deep reasoning over the current data stream window.
                  </p>
                </div>
              ) : isAnalyzing ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-8 space-y-6">
                  <div className="relative">
                    <div className="w-24 h-24 border-4 border-purple-500/20 border-t-purple-500 rounded-full animate-spin"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-12 h-12 bg-purple-500/10 rounded-full animate-pulse"></div>
                    </div>
                  </div>
                  <p className="text-purple-400 font-mono text-xs animate-pulse">
                    ANALYZING TEMPORAL VECTORS...
                  </p>
                </div>
              ) : (
                <div className="flex-1 space-y-6 overflow-y-auto pr-2 custom-scrollbar text-left">
                  <div className={`p-4 rounded-xl border ${insight?.severity === 'high' ? 'bg-red-500/10 border-red-500/20' : insight?.severity === 'medium' ? 'bg-amber-500/10 border-amber-500/20' : 'bg-emerald-500/10 border-emerald-500/20'}`}>
                    <div className="flex items-center gap-2 mb-2">
                      <AlertCircle size={16} className={insight?.severity === 'high' ? 'text-red-400' : insight?.severity === 'medium' ? 'text-amber-400' : 'text-emerald-400'} />
                      <span className="text-xs font-bold uppercase tracking-wider">
                        {insight?.severity} Severity Alert
                      </span>
                    </div>
                    <p className="text-sm font-medium leading-relaxed">{insight?.summary}</p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h4 className="text-xs font-bold uppercase text-slate-500 mb-2">Likely Root Cause</h4>
                      <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700 text-sm text-slate-300">
                        {insight?.rootCause}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold uppercase text-slate-500 mb-2">Recommended Action</h4>
                      <div className="bg-blue-500/10 p-3 rounded-lg border border-blue-500/20 text-sm text-blue-300">
                        {insight?.recommendation}
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-800">
                    <p className="text-[10px] text-slate-500 font-mono">
                      Context: Finance-Predictive-Analytics Root<br/>
                      Analysis: Multi-step Reasoning Window
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      
      {/* Footer Info */}
      <footer className="max-w-7xl mx-auto px-6 py-12 border-t border-slate-800 mt-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <p className="text-sm text-slate-500">
              &copy; 2025 FinPulse AI Pipeline Repository.
            </p>
            <div className="flex gap-4 mt-2">
                <a href="#" className="text-[10px] text-slate-400 hover:text-white transition-colors">Documentation</a>
                <a href="#" className="text-[10px] text-slate-400 hover:text-white transition-colors">Azure Portal</a>
                <a href="#" className="text-[10px] text-slate-400 hover:text-white transition-colors">Databricks Workspace</a>
            </div>
          </div>
          <div className="flex gap-6 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all">
             <div className="w-8 h-8 bg-slate-800 rounded flex items-center justify-center font-bold text-xs">AZ</div>
             <div className="w-8 h-8 bg-slate-800 rounded flex items-center justify-center font-bold text-xs">DB</div>
             <div className="w-8 h-8 bg-slate-800 rounded flex items-center justify-center font-bold text-xs">PT</div>
          </div>
        </div>
      </footer>
    </div>
  );
};

const MetricCard: React.FC<{ icon: React.ReactNode, label: string, value: string, trend: string }> = ({ icon, label, value, trend }) => (
  <div className="bg-slate-800/40 p-4 rounded-2xl border border-slate-700/50 hover:border-slate-600 transition-colors">
    <div className="flex items-center gap-3 mb-3">
      <div className="p-2 bg-slate-900 rounded-lg">{icon}</div>
      <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">{label}</span>
    </div>
    <div className="flex items-baseline justify-between">
      <span className="text-2xl font-bold">{value}</span>
      <span className="text-[10px] font-bold text-emerald-400 bg-emerald-400/10 px-1.5 rounded">{trend}</span>
    </div>
  </div>
);

const FeatureCard: React.FC<{ title: string, description: string, icon: React.ReactNode }> = ({ title, description, icon }) => (
  <div className="bg-slate-900/40 p-6 rounded-3xl border border-slate-800 hover:bg-slate-900/60 transition-all cursor-default group text-left">
    <div className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
      {icon}
    </div>
    <h4 className="text-lg font-semibold mb-2">{title}</h4>
    <p className="text-sm text-slate-400 leading-relaxed">{description}</p>
  </div>
);

export default App;
