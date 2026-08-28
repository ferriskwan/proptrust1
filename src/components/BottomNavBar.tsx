import React from 'react';
import { TabType } from '../types';

interface BottomNavBarProps {
  currentTab: TabType;
  onSelectTab: (tab: TabType) => void;
}

export const BottomNavBar: React.FC<BottomNavBarProps> = ({ currentTab, onSelectTab }) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 w-full z-40 bg-surface/95 backdrop-blur-md shadow-lg border-t border-outline-variant/30 px-3 py-1.5 h-[72px] flex justify-around items-center md:max-w-md md:mx-auto md:rounded-t-2xl">
      <button
        onClick={() => onSelectTab('home')}
        className={`flex flex-col items-center justify-center px-4 py-1.5 rounded-xl transition-all cursor-pointer ${
          currentTab === 'home'
            ? 'bg-secondary-container text-on-secondary-container font-bold shadow-xs'
            : 'text-on-surface-variant hover:bg-surface-container-highest'
        }`}
      >
        <span className="material-symbols-outlined text-[22px]">home</span>
        <span className="font-mono text-[11px] mt-0.5">Home</span>
      </button>

      <button
        onClick={() => onSelectTab('search')}
        className={`flex flex-col items-center justify-center px-4 py-1.5 rounded-xl transition-all cursor-pointer ${
          currentTab === 'search'
            ? 'bg-secondary-container text-on-secondary-container font-bold shadow-xs'
            : 'text-on-surface-variant hover:bg-surface-container-highest'
        }`}
      >
        <span className="material-symbols-outlined text-[22px]">search</span>
        <span className="font-mono text-[11px] mt-0.5">Search</span>
      </button>

      <button
        onClick={() => onSelectTab('calculator')}
        className={`flex flex-col items-center justify-center px-4 py-1.5 rounded-xl transition-all cursor-pointer ${
          currentTab === 'calculator'
            ? 'bg-secondary-container text-on-secondary-container font-bold shadow-xs'
            : 'text-on-surface-variant hover:bg-surface-container-highest'
        }`}
      >
        <span className="material-symbols-outlined text-[22px]">calculate</span>
        <span className="font-mono text-[11px] mt-0.5">Calculator</span>
      </button>

      <button
        onClick={() => onSelectTab('tracker')}
        className={`flex flex-col items-center justify-center px-4 py-1.5 rounded-xl transition-all cursor-pointer ${
          currentTab === 'tracker'
            ? 'bg-secondary-container text-on-secondary-container font-bold shadow-xs'
            : 'text-on-surface-variant hover:bg-surface-container-highest'
        }`}
      >
        <span className="material-symbols-outlined text-[22px]">assignment_turned_in</span>
        <span className="font-mono text-[11px] mt-0.5">Tracker</span>
      </button>
    </nav>
  );
};
