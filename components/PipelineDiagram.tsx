
import React from 'react';
import { PipelineStep } from '../types';

interface Props {
  steps: PipelineStep[];
}

const PipelineDiagram: React.FC<Props> = ({ steps }) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-4 py-8 overflow-x-auto">
      {steps.map((step, idx) => (
        <React.Fragment key={step.id}>
          <div className="flex flex-col items-center group w-48 shrink-0">
            <div className={`
              w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all duration-500
              ${step.status === 'running' ? 'border-blue-500 bg-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.5)]' : 
                step.status === 'warning' ? 'border-amber-500 bg-amber-500/20' : 'border-slate-700 bg-slate-800'}
            `}>
              <span className="text-xs font-bold text-white uppercase">{step.id}</span>
              {step.status === 'running' && (
                <div className="absolute w-12 h-12 rounded-full border border-blue-400 animate-pulse-ring"></div>
              )}
            </div>
            <h4 className="mt-3 text-sm font-semibold text-slate-200">{step.label}</h4>
            <span className="text-[10px] text-slate-500 font-mono mt-1">{step.tech}</span>
            
            <div className="hidden group-hover:block absolute z-10 mt-24 p-2 bg-slate-800 border border-slate-700 rounded shadow-xl text-xs w-48 text-slate-300">
              {step.description}
            </div>
          </div>
          {idx < steps.length - 1 && (
            <div className="hidden md:block h-[2px] w-full bg-slate-800 relative">
              <div className={`absolute inset-0 bg-blue-500/40 transition-all duration-1000 ${step.status === 'running' ? 'w-full' : 'w-0'}`}></div>
            </div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

export default PipelineDiagram;
