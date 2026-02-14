
import React, { useState } from 'react';
import { CareerPath, TeacherFeedback } from '../types';

interface TeacherReviewProps {
  suggestions: CareerPath[];
  onSubmit: (feedback: TeacherFeedback) => void;
}

const TeacherReview: React.FC<TeacherReviewProps> = ({ suggestions, onSubmit }) => {
  const [selected, setSelected] = useState<number[]>([]);
  const [comments, setComments] = useState('');
  const [adjustments, setAdjustments] = useState('');

  const toggleSelect = (idx: number) => {
    setSelected(prev => 
      prev.includes(idx) ? prev.filter(i => i !== idx) : [...prev, idx]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selected.length === 0) {
      alert("Vui lòng chọn ít nhất một phương án mà thầy/cô thấy phù hợp.");
      return;
    }
    onSubmit({ approvedPaths: selected, comments, adjustments });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="border-b border-stone-100 pb-4">
        <h2 className="text-2xl font-bold text-stone-800">Góc Dành Cho Giáo Viên</h2>
        <p className="text-stone-500">Thầy/Cô hãy kiểm duyệt các gợi ý từ AI và đưa ra lời khuyên định hướng.</p>
      </div>

      <div className="space-y-4">
        <label className="block text-sm font-bold text-stone-700 uppercase">Phê duyệt gợi ý phù hợp:</label>
        {suggestions.map((path, idx) => (
          <div 
            key={idx} 
            onClick={() => toggleSelect(idx)}
            className={`p-4 border-2 rounded-xl cursor-pointer transition-all ${
              selected.includes(idx) 
                ? 'border-emerald-500 bg-emerald-50 shadow-md' 
                : 'border-stone-200 hover:border-emerald-200'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className={`mt-1 w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 ${
                selected.includes(idx) ? 'bg-emerald-500 border-emerald-500' : 'border-stone-300'
              }`}>
                {selected.includes(idx) && (
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>
              <div>
                <h3 className="font-bold text-stone-800">{path.title}</h3>
                <p className="text-sm text-stone-600 line-clamp-2">{path.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div>
        <label className="block text-sm font-bold text-stone-700 mb-2 uppercase">Lời khuyên của Giáo viên:</label>
        <textarea 
          className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:ring-2 focus:ring-emerald-500 outline-none min-h-[100px]"
          value={comments}
          onChange={e => setComments(e.target.value)}
          placeholder="Chia sẻ về triển vọng thực tế, thái độ cần có..."
        ></textarea>
      </div>

      <div>
        <label className="block text-sm font-bold text-stone-700 mb-2 uppercase">Điều chỉnh lộ trình (nếu có):</label>
        <textarea 
          className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:ring-2 focus:ring-emerald-500 outline-none min-h-[100px]"
          value={adjustments}
          onChange={e => setAdjustments(e.target.value)}
          placeholder="Gợi ý thêm các khóa học, địa chỉ đào tạo hoặc người hướng dẫn tại địa phương..."
        ></textarea>
      </div>

      <button 
        type="submit"
        className="w-full py-4 bg-emerald-600 text-white rounded-xl font-bold text-lg hover:bg-emerald-700 shadow-lg shadow-emerald-200"
      >
        Xác nhận & Gửi cho Học sinh
      </button>
    </form>
  );
};

export default TeacherReview;
