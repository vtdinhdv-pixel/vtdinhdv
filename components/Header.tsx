
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-emerald-800 text-white py-6 shadow-md">
      <div className="container mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-white p-2 rounded-lg">
            <svg className="w-8 h-8 text-emerald-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">HƯỚNG NGHIỆP VÙNG CAO AI</h1>
            <p className="text-xs text-emerald-200 uppercase tracking-widest">Kiến tạo tương lai bản địa</p>
          </div>
        </div>
        <div className="hidden md:block">
          <span className="bg-emerald-700/50 px-3 py-1 rounded-full text-xs font-medium border border-emerald-600">
            Human-in-the-loop Model
          </span>
        </div>
      </div>
    </header>
  );
};

export default Header;
