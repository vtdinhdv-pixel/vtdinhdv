
import React, { useState, useCallback } from 'react';
import { AppStep, StudentProfile, AIResponse, TeacherFeedback, FinalDecision } from './types';
import { generateCareerSuggestions } from './geminiService';
import StudentForm from './components/StudentForm';
import AIResultView from './components/AIResultView';
import TeacherReview from './components/TeacherReview';
import StudentDecisionView from './components/StudentDecisionView';
import ExecutionPlan from './components/ExecutionPlan';
import Header from './components/Header';
import ProgressBar from './components/ProgressBar';

const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<AppStep>(AppStep.STUDENT_INPUT);
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [aiResponse, setAiResponse] = useState<AIResponse | null>(null);
  const [teacherFeedback, setTeacherFeedback] = useState<TeacherFeedback | null>(null);
  const [finalDecision, setFinalDecision] = useState<FinalDecision | null>(null);
  const [loading, setLoading] = useState(false);

  const handleStudentSubmit = async (data: StudentProfile) => {
    setLoading(true);
    setProfile(data);
    try {
      const response = await generateCareerSuggestions(data);
      setAiResponse(response);
      setCurrentStep(AppStep.AI_SUGGESTION);
    } catch (error) {
      console.error("AI Error:", error);
      alert("Đã có lỗi xảy ra khi gọi AI. Vui lòng thử lại.");
    } finally {
      setLoading(false);
    }
  };

  const handleTeacherSubmit = (feedback: TeacherFeedback) => {
    setTeacherFeedback(feedback);
    setCurrentStep(AppStep.STUDENT_DECISION);
  };

  const handleDecisionSubmit = (decision: FinalDecision) => {
    setFinalDecision(decision);
    setCurrentStep(AppStep.EXECUTION_PLAN);
  };

  const renderContent = () => {
    if (loading) {
      return (
        <div className="flex flex-col items-center justify-center min-h-[400px]">
          <div className="w-16 h-16 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-stone-600 font-medium animate-pulse">Trí tuệ nhân tạo đang phân tích cơ hội nghề nghiệp tại vùng cao của bạn...</p>
        </div>
      );
    }

    switch (currentStep) {
      case AppStep.STUDENT_INPUT:
        return <StudentForm onSubmit={handleStudentSubmit} />;
      case AppStep.AI_SUGGESTION:
        return (
          <AIResultView 
            data={aiResponse!} 
            onNext={() => setCurrentStep(AppStep.TEACHER_REVIEW)} 
          />
        );
      case AppStep.TEACHER_REVIEW:
        return (
          <TeacherReview 
            suggestions={aiResponse?.suggestions || []} 
            onSubmit={handleTeacherSubmit} 
          />
        );
      case AppStep.STUDENT_DECISION:
        return (
          <StudentDecisionView 
            suggestions={aiResponse?.suggestions || []}
            approvedIndices={teacherFeedback?.approvedPaths || []}
            teacherComments={teacherFeedback?.comments || ""}
            onSubmit={handleDecisionSubmit}
          />
        );
      case AppStep.EXECUTION_PLAN:
        return (
          <ExecutionPlan 
            chosenPath={aiResponse!.suggestions[finalDecision!.chosenPathIndex]}
            profile={profile!}
            decision={finalDecision!}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8 max-w-4xl">
        <ProgressBar currentStep={currentStep} />
        <div className="bg-white rounded-2xl shadow-xl shadow-stone-200/50 p-6 md:p-10 transition-all">
          {renderContent()}
        </div>
      </main>
      <footer className="py-6 text-center text-stone-400 text-sm border-t border-stone-100">
        <p>&copy; 2024 Hệ thống Hướng nghiệp Thông minh Vùng Cao. Tuân thủ Đạo đức AI & Luật An ninh mạng.</p>
      </footer>
    </div>
  );
};

export default App;
