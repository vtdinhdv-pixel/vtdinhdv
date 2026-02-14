
import React, { useState } from 'react';
import { CareerPath, FinalDecision } from '../types';

interface StudentDecisionViewProps {
  suggestions: CareerPath[];
  approvedIndices: number[];
  teacherComments: string;
  onSubmit: (decision: FinalDecision) => void;
}

const StudentDecisionView: React.FC<StudentDecisionViewProps> = ({ 
  suggestions, 
  approvedIndices, 
  teacherComments, 
  onSubmit 
}) => {
  const [chosenIdx, setChosenIdx] = useState<number | null>(null);
  const [reason, setReason] = useState('');
  const [commitment, setCommitment] = useState('');

  const approvedSuggestions = suggestions.filter((_, idx) => approvedIndices.includes(idx));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (chosenIdx === null) {
      alert("Vui lòng chọn một nghề nghiệp bạn quyết tâm theo đuổi.");
      return;
    }
    // Note: chosenIdx is relative to the *approved* list, we need the original index
    const originalIndex = approvedIndices[chosenIdx];
    onSubmit({ chosenPathIndex: originalIndex, reason, commitment });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="border-b border-stone-100 pb-4">
        <h2 className="text-2xl font-bold text-stone-800">Quyết Định Của Bạn</h2>
        <p className="text-stone-500">Hãy lắng nghe tư vấn từ thầy cô và chọn hướng đi riêng cho mình.</p>
      </div>

      <div className="bg-emerald-50 border border-emerald-200 p-6 rounded-xl">
        <h4 className="flex items-center gap-2 font-bold text-emerald-800 mb-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
          Lời khuyên từ Thầy/Cô:
        </h4>
        <p className="text-stone-700 italic">"{teacherComments || "Thầy cô tin tưởng vào sự lựa chọn của bạn."}"</p>
      </div>

      <div className="space-y-4">
        <label className="block text-sm font-bold text-stone-700 uppercase">Chọn nghề nghiệp bạn yêu thích nhất:</label>
        {approvedSuggestions.map((path, idx) => (
          <div 
            key={idx} 
            onClick={() => setChosenIdx(idx)}
            className={`p-6 border-2 rounded-xl cursor-pointer transition-all ${
              chosenIdx === idx 
                ? 'border-emerald-500 ring-4 ring-emerald-50 shadow-inner' 
                : 'border-stone-100 bg-stone-50/50 hover:bg-stone-50'
            }`}
          >
            <h3 className="font-bold text-lg text-stone-800">{path.title}</h3>
            <p className="text-sm text-stone-600 mt-2">{path.description}</p>
          </div>
        ))}
      </div>

      {chosenIdx !== null && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div>
            <label className="block text-sm font-bold text-stone-700 mb-2 uppercase">Lý do bạn chọn nghề này:</label>
            <textarea 
              className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:ring-2 focus:ring-emerald-500 outline-none"
              value={reason}
              onChange={e => setReason(e.target.value)}
              placeholder="Tại sao bạn cảm thấy mình phù hợp?"
            ></textarea>
          </div>
          <div>
            <label className="block text-sm font-bold text-stone-700 mb-2 uppercase">Lời hứa với bản thân:</label>
            <textarea 
              className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:ring-2 focus:ring-emerald-500 outline-none"
              value={commitment}
              onChange={e => setCommitment(e.target.value)}
              placeholder="Bạn sẽ nỗ lực như thế nào để đạt được mục tiêu?"
            ></textarea>
          </div>
          <button 
            type="submit"
            className="w-full py-4 bg-emerald-600 text-white rounded-xl font-bold text-lg hover:bg-emerald-700 shadow-xl"
          >
            Chốt Kế Hoạch & Bắt Đầu Hành Trình
          </button>
        </div>
      )}
    </form>
  );
};

export default StudentDecisionView;
