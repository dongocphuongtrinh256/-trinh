
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  title: string;
  onBack?: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, title, onBack }) => {
  return (
    <div className="min-h-screen parchment bg-[#fdf6e3] text-[#2c1810] flex flex-col">
      <header className="bg-[#b91c1c] text-white py-3 md:py-6 shadow-xl border-b-4 border-yellow-500 sticky top-0 z-50">
        <div className="container mx-auto px-4 flex items-center">
          {onBack && (
            <button 
              onClick={onBack}
              className="hover:bg-red-800 p-2 rounded-full transition-colors mr-2"
              aria-label="Quay lại"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 md:h-6 md:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </button>
          )}
          <h1 className="text-lg md:text-3xl font-bold text-center flex-1 uppercase tracking-tight md:tracking-widest truncate">
            {title}
          </h1>
          {onBack && <div className="w-9"></div>}
        </div>
      </header>
      
      <main className="container mx-auto px-3 py-4 md:py-8 flex-1">
        {children}
      </main>

      <footer className="bg-[#2c1810] text-gray-300 py-6 mt-8">
        <div className="container mx-auto px-4 text-center">
          <p className="italic mb-2 text-sm md:text-base">"Đoàn kết, đoàn kết, đại đoàn kết. Thành công, thành công, đại thành công."</p>
          <p className="text-[10px] md:text-sm opacity-60 uppercase tracking-tighter">Học tập và làm theo tấm gương đạo đức Hồ Chí Minh</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
