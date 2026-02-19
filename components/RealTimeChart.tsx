
import React from 'react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Area, 
  AreaChart,
  ReferenceLine,
  Scatter
} from 'recharts';
import { DataPoint } from '../types';

interface Props {
  data: DataPoint[];
}

const RealTimeChart: React.FC<Props> = ({ data }) => {
  const anomalies = data.filter(d => d.isAnomaly);

  return (
    <div className="w-full h-80 bg-slate-900/50 rounded-xl border border-slate-800 p-4">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorPred" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#a78bfa" stopOpacity={0.1}/>
              <stop offset="95%" stopColor="#a78bfa" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
          <XAxis 
            dataKey="timestamp" 
            hide 
          />
          <YAxis 
            stroke="#64748b" 
            fontSize={12} 
            tickFormatter={(val) => `$${val}k`}
          />
          <Tooltip 
            contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '8px' }}
            itemStyle={{ fontSize: '12px' }}
          />
          <Area 
            type="monotone" 
            dataKey="predictedValue" 
            stroke="#a78bfa" 
            strokeDasharray="5 5"
            fillOpacity={1} 
            fill="url(#colorPred)" 
            name="Forecasted Trend"
          />
          <Area 
            type="monotone" 
            dataKey="value" 
            stroke="#3b82f6" 
            strokeWidth={2}
            fillOpacity={1} 
            fill="url(#colorValue)" 
            name="Actual Ingestion"
          />
          {anomalies.map((a, i) => (
            <ReferenceLine 
              key={i} 
              x={a.timestamp} 
              stroke="#ef4444" 
              strokeOpacity={0.5}
            />
          ))}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RealTimeChart;
