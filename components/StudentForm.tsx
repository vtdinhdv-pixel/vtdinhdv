
import React, { useState } from 'react';
import { StudentProfile } from '../types';

interface StudentFormProps {
  onSubmit: (data: StudentProfile) => void;
}

const StudentForm: React.FC<StudentFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState<StudentProfile>({
    fullName: '',
    ethnicGroup: '',
    location: '',
    interests: [],
    strengths: [],
    localConditions: ''
  });

  const [interestInput, setInterestInput] = useState('');
  const [strengthInput, setStrengthInput] = useState('');

  const addTag = (type: 'interests' | 'strengths', value: string) => {
    if (!value.trim()) return;
    setFormData(prev => ({
      ...prev,
      [type]: [...prev[type], value.trim()]
    }));
    if (type === 'interests') setInterestInput('');
    else setStrengthInput('');
  };

  const removeTag = (type: 'interests' | 'strengths', index: number) => {
    setFormData(prev => ({
      ...prev,
      [type]: prev[type].filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.ethnicGroup) {
      alert("Vui lòng điền đủ họ tên và dân tộc.");
      return;
    }
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="border-b border-stone-100 pb-4 mb-4">
        <h2 className="text-2xl font-bold text-stone-800">Khám Phá Bản Thân</h2>
        <p className="text-stone-500">Hãy chia sẻ thông tin để AI hiểu về bạn và quê hương bạn.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-stone-700 mb-1">Họ và Tên</label>
          <input 
            type="text" 
            className="w-full px-4 py-2 rounded-lg border border-stone-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
            value={formData.fullName}
            onChange={e => setFormData({...formData, fullName: e.target.value})}
            placeholder="Ví dụ: Giàng A Páo"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-stone-700 mb-1">Dân tộc & Địa phương</label>
          <input 
            type="text" 
            className="w-full px-4 py-2 rounded-lg border border-stone-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
            value={formData.ethnicGroup}
            onChange={e => setFormData({...formData, ethnicGroup: e.target.value})}
            placeholder="Ví dụ: Mông - Mù Cang Chải"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-stone-700 mb-1">Sở thích</label>
        <div className="flex gap-2 mb-2">
          <input 
            type="text" 
            className="flex-grow px-4 py-2 rounded-lg border border-stone-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
            value={interestInput}
            onChange={e => setInterestInput(e.target.value)}
            onKeyPress={e => e.key === 'Enter' && (e.preventDefault(), addTag('interests', interestInput))}
            placeholder="Ví dụ: Leo núi, trồng trọt, công nghệ..."
          />
          <button 
            type="button" 
            onClick={() => addTag('interests', interestInput)}
            className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
          >
            Thêm
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {formData.interests.map((tag, i) => (
            <span key={i} className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-sm flex items-center gap-1">
              {tag} <button type="button" onClick={() => removeTag('interests', i)} className="hover:text-red-500">&times;</button>
            </span>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-stone-700 mb-1">Thế mạnh / Năng lực</label>
        <div className="flex gap-2 mb-2">
          <input 
            type="text" 
            className="flex-grow px-4 py-2 rounded-lg border border-stone-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
            value={strengthInput}
            onChange={e => setStrengthInput(e.target.value)}
            onKeyPress={e => e.key === 'Enter' && (e.preventDefault(), addTag('strengths', strengthInput))}
            placeholder="Ví dụ: Sức khỏe tốt, nói tiếng Anh cơ bản, vẽ..."
          />
          <button 
            type="button" 
            onClick={() => addTag('strengths', strengthInput)}
            className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
          >
            Thêm
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {formData.strengths.map((tag, i) => (
            <span key={i} className="px-3 py-1 bg-stone-100 text-stone-700 rounded-full text-sm flex items-center gap-1">
              {tag} <button type="button" onClick={() => removeTag('strengths', i)} className="hover:text-red-500">&times;</button>
            </span>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-stone-700 mb-1">Điều kiện sống & Lợi thế địa phương</label>
        <textarea 
          className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all min-h-[100px]"
          value={formData.localConditions}
          onChange={e => setFormData({...formData, localConditions: e.target.value})}
          placeholder="Mô tả hoàn cảnh gia đình, vườn tược, hoặc các cơ hội kinh tế xung quanh nơi bạn sống..."
        ></textarea>
      </div>

      <button 
        type="submit" 
        className="w-full py-4 bg-emerald-600 text-white rounded-xl font-bold text-lg hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200"
      >
        Bắt đầu phân tích AI
      </button>
    </form>
  );
};

export default StudentForm;
