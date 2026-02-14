
import React from 'react';
import { AIResponse } from '../types';

interface AIResultViewProps {
  data: AIResponse;
  onNext: () => void;
}

const AIResultView: React.FC<AIResultViewProps> = ({ data, onNext }) => {
  return (
    <div className="space-y-8">
      <div className="border-b border-stone-100 pb-4">
        <h2 className="text-2xl font-bold text-stone-800">Kết Quả Gợi Ý Từ AI</h2>
        <p className="text-stone-500">Dựa trên dữ liệu văn hóa và kinh tế địa phương, AI đề xuất các hướng sau.</p>
      </div>

      <div className="grid gap-6">
        {data.suggestions.map((path, idx) => (
          <div key={idx} className="p-6 border border-emerald-100 bg-emerald-50/30 rounded-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-2 bg-emerald-600 text-white text-xs font-bold rounded-bl-lg uppercase">
              Phương án {idx + 1}
            </div>
            <h3 className="text-xl font-bold text-emerald-800 mb-2">{path.title}</h3>
            <p className="text-stone-700 mb-4">{path.description}</p>
            
            <div className="space-y-3 text-sm">
              <div className="flex gap-2">
                <span className="font-bold text-emerald-700 w-32 shrink-0">Bản sắc bản địa:</span>
                <span className="text-stone-600">{path.relevanceToLocalCulture}</span>
              </div>
              <div className="flex gap-2">
                <span className="font-bold text-emerald-700 w-32 shrink-0">Kỹ năng cần có:</span>
                <div className="flex flex-wrap gap-1">
                  {path.requiredSkills.map((s, i) => (
                    <span key={i} className="px-2 py-0.5 bg-white border border-emerald-100 rounded text-xs">{s}</span>
                  ))}
                </div>
              </div>
              <div className="flex gap-2">
                <span className="font-bold text-emerald-700 w-32 shrink-0">Tiềm năng sinh kế:</span>
                <span className="text-stone-600 italic">{path.localSustenancePotential}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-stone-50 p-4 rounded-lg border border-stone-200">
        <h4 className="font-bold text-stone-800 mb-1">Ghi chú phân tích:</h4>
        <p className="text-stone-600 text-sm italic">{data.analysisNote}</p>
      </div>

      <div className="flex items-center gap-4 p-4 bg-amber-50 rounded-lg border border-amber-200">
        <div className="text-amber-600 shrink-0">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <p className="text-sm text-amber-800 font-medium">
          <strong>Lưu ý:</strong> Đây là gợi ý từ AI. Bước tiếp theo yêu cầu Giáo viên cố vấn kiểm tra và phê duyệt trước khi bạn có thể đưa ra quyết định cuối cùng.
        </p>
      </div>

      <button 
        onClick={onNext}
        className="w-full py-4 bg-stone-800 text-white rounded-xl font-bold text-lg hover:bg-stone-900 transition-all flex items-center justify-center gap-2"
      >
        Chuyển cho Giáo viên Cố vấn
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </button>
    </div>
  );
};

export default AIResultView;
