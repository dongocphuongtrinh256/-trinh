
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import MonthCard from './components/MonthCard';
import { MONTHS } from './constants';
import { MonthData, AppSection, Quote } from './types';

const App: React.FC = () => {
  const [section, setSection] = useState<AppSection>(AppSection.HOME);
  const [selectedMonth, setSelectedMonth] = useState<MonthData | null>(null);
  const [quotesData, setQuotesData] = useState<Record<number, Quote[]>>({});
  const [monthImages, setMonthImages] = useState<Record<number, string>>({});
  const [heroImage, setHeroImage] = useState<string>("https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/Ho_Chi_Minh_1946.jpg/800px-Ho_Chi_Minh_1946.jpg");
  const [slogan, setSlogan] = useState<string>("\"Học để làm việc, làm người, làm cán bộ. Học để phụng sự Đoàn thể, phụng sự giai cấp và nhân dân, phụng sự Tổ quốc và nhân loại.\"");
  
  const [editingQuote, setEditingQuote] = useState<{day: number, content: string} | null>(null);
  const [bulkContent, setBulkContent] = useState<string>("");
  const [showBulkInput, setShowBulkInput] = useState(false);
  const [isEditingSlogan, setIsEditingSlogan] = useState(false);

  useEffect(() => {
    const savedQuotes = localStorage.getItem('hcm_quotes');
    if (savedQuotes) setQuotesData(JSON.parse(savedQuotes));

    const savedImages = localStorage.getItem('hcm_month_images');
    if (savedImages) setMonthImages(JSON.parse(savedImages));

    const savedHero = localStorage.getItem('hcm_hero_image');
    if (savedHero) setHeroImage(savedHero);

    const savedSlogan = localStorage.getItem('hcm_slogan');
    if (savedSlogan) setSlogan(savedSlogan);
  }, []);

  const saveAllQuotes = (updatedData: Record<number, Quote[]>) => {
    setQuotesData(updatedData);
    localStorage.setItem('hcm_quotes', JSON.stringify(updatedData));
  };

  const handleUpdateMonthImage = (monthId: number, imageUrl: string) => {
    const updated = { ...monthImages, [monthId]: imageUrl };
    setMonthImages(updated);
    localStorage.setItem('hcm_month_images', JSON.stringify(updated));
  };

  const handleUpdateHeroImage = (imageUrl: string) => {
    setHeroImage(imageUrl);
    localStorage.setItem('hcm_hero_image', imageUrl);
  };

  const handleSaveSlogan = () => {
    localStorage.setItem('hcm_slogan', slogan);
    setIsEditingSlogan(false);
  };

  const handleMonthClick = (month: MonthData) => {
    setSelectedMonth(month);
    setSection(AppSection.MONTH_VIEW);
    setBulkContent("");
    setShowBulkInput(false);
    window.scrollTo(0, 0);
  };

  const handleAddQuote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMonth || !editingQuote) return;

    const currentMonthQuotes = [...(quotesData[selectedMonth.id] || [])];
    const existingIndex = currentMonthQuotes.findIndex(q => q.day === editingQuote.day);
    
    if (existingIndex > -1) {
      currentMonthQuotes[existingIndex] = { ...editingQuote };
    } else {
      currentMonthQuotes.push({ ...editingQuote });
    }
    
    currentMonthQuotes.sort((a, b) => a.day - b.day);
    const updatedData = { ...quotesData, [selectedMonth.id]: currentMonthQuotes };
    saveAllQuotes(updatedData);
    setEditingQuote(null);
  };

  const handleBulkAdd = () => {
    if (!selectedMonth || !bulkContent.trim()) return;
    
    const lines = bulkContent.split('\n').filter(line => line.trim() !== "");
    const newQuotes: Quote[] = lines.map((line, index) => ({
      day: index + 1,
      content: line.trim()
    })).slice(0, 31);

    const updatedData = { ...quotesData, [selectedMonth.id]: newQuotes };
    saveAllQuotes(updatedData);
    setBulkContent("");
    setShowBulkInput(false);
    alert(`Đã cập nhật ${newQuotes.length} ngày`);
  };

  const deleteQuote = (day: number) => {
    if (!selectedMonth) return;
    if (!confirm(`Xóa lời dạy ngày ${day}?`)) return;
    const filtered = (quotesData[selectedMonth.id] || []).filter(q => q.day !== day);
    const updatedData = { ...quotesData, [selectedMonth.id]: filtered };
    saveAllQuotes(updatedData);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, callback: (url: string) => void) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => callback(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  return (
    <Layout 
      title={section === AppSection.HOME ? "Lời Bác Dạy" : selectedMonth?.name || ""}
      onBack={section !== AppSection.HOME ? () => setSection(AppSection.HOME) : undefined}
    >
      {section === AppSection.HOME ? (
        <div className="space-y-6 md:space-y-12">
          <div className="max-w-4xl mx-auto text-center space-y-4 px-2 group">
            <div className="relative w-32 h-32 md:w-48 md:h-48 mx-auto">
              <div className="w-full h-full mx-auto rounded-full overflow-hidden border-4 md:border-8 border-yellow-600/20 shadow-2xl relative">
                <img src={heroImage} alt="Bác Hồ" className="w-full h-full object-cover" />
                <label className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity cursor-pointer">
                   <span className="text-white text-[10px] font-bold uppercase bg-red-700 px-2 py-1 rounded">Đổi ảnh</span>
                   <input type="file" className="hidden" accept="image/*" onChange={(e) => handleImageUpload(e, handleUpdateHeroImage)} />
                </label>
              </div>
            </div>
            <div className="space-y-2 relative">
              <h2 className="text-2xl md:text-5xl font-bold text-red-800 handwritten">Tư tưởng Hồ Chí Minh</h2>
              
              <div className="relative max-w-2xl mx-auto px-4 group/slogan">
                {isEditingSlogan ? (
                  <div className="space-y-2">
                    <textarea
                      className="w-full p-3 text-sm md:text-lg italic text-[#5d4037] bg-white/50 border-2 border-red-200 rounded-lg focus:border-red-500 outline-none h-24 text-center"
                      value={slogan}
                      onChange={(e) => setSlogan(e.target.value)}
                    />
                    <button 
                      onClick={handleSaveSlogan}
                      className="bg-red-700 text-white text-xs px-4 py-1 rounded-full font-bold hover:bg-red-800 transition-colors"
                    >
                      Lưu Slogan
                    </button>
                  </div>
                ) : (
                  <>
                    <p className="text-sm md:text-xl italic text-[#5d4037] font-medium leading-tight md:leading-relaxed">
                      {slogan}
                    </p>
                    <button 
                      onClick={() => setIsEditingSlogan(true)}
                      className="absolute -right-2 top-0 p-1 text-red-700 opacity-0 group-hover/slogan:opacity-100 transition-opacity"
                      title="Sửa slogan"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                      </svg>
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-8">
            {MONTHS.map(month => (
              <div key={month.id} className="relative group">
                <MonthCard 
                  month={{...month, image: monthImages[month.id] || month.image}} 
                  onClick={handleMonthClick} 
                />
                <label className="absolute top-1 right-1 z-10 bg-white/90 p-1.5 rounded-full shadow-md cursor-pointer md:opacity-0 group-hover:opacity-100 transition-opacity">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-red-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  </svg>
                  <input type="file" className="hidden" accept="image/*" onChange={(e) => handleImageUpload(e, (url) => handleUpdateMonthImage(month.id, url))} />
                </label>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="max-w-6xl mx-auto space-y-4 md:space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-8">
            <div className="lg:col-span-1 space-y-4">
               <div className="bg-white p-2 md:p-4 gold-border shadow-lg rounded-sm flex lg:block items-center gap-4">
                  <div className="relative group w-24 h-24 md:w-auto md:h-auto md:aspect-[4/5] flex-shrink-0 overflow-hidden rounded-sm">
                    <img 
                      src={selectedMonth ? (monthImages[selectedMonth.id] || selectedMonth.image) : ""} 
                      className="w-full h-full object-cover"
                    />
                    <label className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer text-white text-[10px] font-bold">
                      ĐỔI ẢNH
                      <input type="file" className="hidden" accept="image/*" onChange={(e) => handleImageUpload(e, (url) => selectedMonth && handleUpdateMonthImage(selectedMonth.id, url))} />
                    </label>
                  </div>
                  <div className="flex-1 md:mt-4 text-left md:text-center">
                    <h3 className="text-xl md:text-2xl font-bold text-red-900 handwritten italic">{selectedMonth?.name}</h3>
                    <button 
                      onClick={() => setShowBulkInput(!showBulkInput)}
                      className="mt-1 text-xs text-red-700 underline md:hidden"
                    >
                      {showBulkInput ? "Đóng dán nội dung" : "Dán nội dung hàng loạt"}
                    </button>
                  </div>
               </div>

               <div className={`${showBulkInput ? 'block' : 'hidden md:block'} bg-red-50 p-4 md:p-6 border-2 border-red-100 rounded-lg shadow-inner`}>
                  <h4 className="font-bold text-red-800 mb-2 flex items-center gap-2 text-sm md:text-base">
                    Nhập nội dung hàng loạt
                  </h4>
                  <textarea 
                    className="w-full p-2 text-xs border-2 border-red-200 rounded h-40 focus:border-red-500 outline-none"
                    placeholder="Mỗi dòng là 1 ngày..."
                    value={bulkContent}
                    onChange={(e) => setBulkContent(e.target.value)}
                  />
                  <button 
                    onClick={handleBulkAdd}
                    className="w-full mt-2 bg-red-800 text-white font-bold py-2 rounded text-sm hover:bg-red-900 shadow-md"
                  >
                    Cập nhật cả tháng
                  </button>
               </div>
            </div>

            <div className="lg:col-span-2 space-y-4">
              <div className="bg-white p-4 rounded-lg shadow-md border-t-4 border-red-800">
                <form onSubmit={handleAddQuote} className="grid grid-cols-6 gap-2">
                  <input 
                    type="number" min="1" max="31" placeholder="N" 
                    className="col-span-1 p-2 text-sm border-2 border-gray-200 rounded focus:border-red-500 outline-none"
                    value={editingQuote?.day || ''}
                    onChange={(e) => setEditingQuote({ ...editingQuote || {content: ''}, day: parseInt(e.target.value) })}
                    required
                  />
                  <input 
                    type="text" placeholder="Dán nội dung..." 
                    className="col-span-3 p-2 text-sm border-2 border-gray-200 rounded focus:border-red-500 outline-none"
                    value={editingQuote?.content || ''}
                    onChange={(e) => setEditingQuote({ ...editingQuote || {day: 1}, content: e.target.value })}
                    required
                  />
                  <button type="submit" className="col-span-2 bg-red-700 text-white font-bold py-2 rounded text-xs hover:bg-red-800">
                    {editingQuote ? 'Sửa' : 'Thêm'}
                  </button>
                </form>
              </div>

              <div className="space-y-3">
                {selectedMonth && (quotesData[selectedMonth.id] || []).length === 0 ? (
                  <div className="text-center py-10 bg-white/50 rounded-lg border-2 border-dashed border-gray-300">
                    <p className="text-gray-400 text-sm italic">Chưa có dữ liệu lời dạy cho tháng này.</p>
                  </div>
                ) : (
                  selectedMonth && (quotesData[selectedMonth.id] || []).map((quote) => (
                    <div key={quote.day} className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-red-700 relative group">
                      <div className="flex gap-4 items-start">
                        <div className="bg-red-50 text-red-900 font-bold px-2 py-1 rounded border border-red-100 flex flex-col items-center min-w-[45px]">
                          <span className="text-[8px] uppercase opacity-60">Ngày</span>
                          <span className="text-lg leading-none">{quote.day}</span>
                        </div>
                        <div className="flex-1">
                          <p className="text-base italic text-gray-800 handwritten leading-snug pr-8">"{quote.content}"</p>
                        </div>
                      </div>
                      <div className="absolute top-2 right-2 flex flex-col gap-1 md:flex-row md:opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => setEditingQuote(quote)} className="p-1 text-blue-600 bg-blue-50 rounded">
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                        </button>
                        <button onClick={() => deleteQuote(quote.day)} className="p-1 text-red-600 bg-red-50 rounded">
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default App;
