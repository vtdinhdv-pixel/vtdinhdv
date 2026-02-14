
import React from 'react';
import { CareerPath, StudentProfile, FinalDecision } from '../types';

interface ExecutionPlanProps {
  chosenPath: CareerPath;
  profile: StudentProfile;
  decision: FinalDecision;
}

const ExecutionPlan: React.FC<ExecutionPlanProps> = ({ chosenPath, profile, decision }) => {
  const printPlan = () => window.print();

  return (
    <div className="space-y-8 animate-in fade-in zoom-in duration-700">
      <div className="text-center">
        <div className="inline-block p-4 bg-emerald-100 rounded-full mb-4">
          <svg className="w-12 h-12 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h2 className="text-3xl font-extrabold text-stone-900">Kế Hoạch Hành Động</h2>
        <p className="text-stone-500 mt-2">Chúc mừng {profile.fullName}, lộ trình của bạn đã sẵn sàng!</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <section className="p-6 bg-white border border-stone-200 rounded-2xl">
            <h3 className="text-xl font-bold text-emerald-800 mb-4 flex items-center gap-2">
              <span className="w-1 h-6 bg-emerald-500 rounded-full"></span>
              Lộ trình 5 bước tới thành công
            </h3>
            <div className="space-y-4">
              {chosenPath.roadmapSteps.map((step, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-emerald-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
                    {i + 1}
                  </div>
                  <div className="pt-1">
                    <p className="text-stone-800 font-medium">{step}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="p-6 bg-stone-900 text-white rounded-2xl shadow-xl">
            <h3 className="text-lg font-bold mb-4 opacity-80 uppercase tracking-widest">Lời hứa hành động</h3>
            <p className="text-xl font-medium leading-relaxed italic">
              "Tôi sẽ nỗ lực {decision.commitment} để trở thành một {chosenPath.title} giỏi, đóng góp cho quê hương {profile.location}."
            </p>
          </section>
        </div>

        <div className="space-y-6">
          <div className="p-6 bg-amber-50 rounded-2xl border border-amber-200">
            <h4 className="font-bold text-amber-900 mb-3">Thông tin tổng hợp</h4>
            <div className="space-y-2 text-sm text-amber-800">
              <p><strong>Nghề nghiệp:</strong> {chosenPath.title}</p>
              <p><strong>Địa bàn:</strong> {profile.location}</p>
              <p><strong>Lợi thế:</strong> {chosenPath.localSustenancePotential}</p>
            </div>
          </div>

          <div className="p-6 bg-emerald-50 rounded-2xl border border-emerald-200">
            <h4 className="font-bold text-emerald-900 mb-3">Kỹ năng ưu tiên rèn luyện:</h4>
            <ul className="space-y-1">
              {chosenPath.requiredSkills.map((s, i) => (
                <li key={i} className="text-sm text-emerald-800 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></div> {s}
                </li>
              ))}
            </ul>
          </div>
          
          <button 
            onClick={printPlan}
            className="w-full py-3 border-2 border-stone-200 text-stone-600 rounded-xl font-bold hover:bg-stone-50 transition-all no-print flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            Tải về Kế hoạch
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExecutionPlan;
