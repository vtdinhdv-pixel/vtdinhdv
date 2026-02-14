
import React from 'react';
import { AppStep } from '../types';

interface ProgressBarProps {
  currentStep: AppStep;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ currentStep }) => {
  const steps = [
    { key: AppStep.STUDENT_INPUT, label: 'Thông tin' },
    { key: AppStep.AI_SUGGESTION, label: 'AI Gợi ý' },
    { key: AppStep.TEACHER_REVIEW, label: 'GV Kiểm duyệt' },
    { key: AppStep.STUDENT_DECISION, label: 'SV Quyết định' },
    { key: AppStep.EXECUTION_PLAN, label: 'Thực thi' }
  ];

  const currentIndex = steps.findIndex(s => s.key === currentStep);

  return (
    <div className="mb-8 overflow-x-auto pb-4">
      <div className="flex items-center min-w-[600px]">
        {steps.map((step, index) => (
          <React.Fragment key={step.key}>
            <div className="flex flex-col items-center flex-1">
              <div 
                className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                  index <= currentIndex 
                    ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200' 
                    : 'bg-stone-200 text-stone-500'
                }`}
              >
                {index + 1}
              </div>
              <span className={`mt-2 text-xs font-semibold uppercase tracking-tighter ${
                index <= currentIndex ? 'text-emerald-700' : 'text-stone-400'
              }`}>
                {step.label}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div className={`h-[2px] w-full mx-[-10px] ${
                index < currentIndex ? 'bg-emerald-600' : 'bg-stone-200'
              }`} />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default ProgressBar;
