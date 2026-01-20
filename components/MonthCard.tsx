
import React from 'react';
import { MonthData } from '../types';

interface MonthCardProps {
  month: MonthData;
  onClick: (month: MonthData) => void;
}

const MonthCard: React.FC<MonthCardProps> = ({ month, onClick }) => {
  return (
    <div 
      onClick={() => onClick(month)}
      className="group cursor-pointer relative overflow-hidden rounded shadow hover:shadow-xl transition-all duration-300 gold-border bg-white"
    >
      <div className="aspect-[4/3] overflow-hidden">
        <img 
          src={month.image} 
          alt={month.name}
          className="w-full h-full object-cover md:group-hover:scale-110 transition-transform duration-500 filter sepia-[0.3]"
        />
      </div>
      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
        <h3 className="text-white text-xl md:text-3xl font-bold tracking-wider drop-shadow-lg handwritten">
          {month.name}
        </h3>
      </div>
      <div className="p-1.5 bg-yellow-50 text-center border-t border-yellow-200">
        <span className="text-[8px] md:text-xs uppercase font-semibold text-red-800">Xem tư liệu</span>
      </div>
    </div>
  );
};

export default MonthCard;
