import React from 'react';
import { TabType } from '../types';

interface TopAppBarProps {
  currentTab: TabType;
  onOpenAI: () => void;
  onOpenNotifications: () => void;
}

export const TopAppBar: React.FC<TopAppBarProps> = ({ currentTab, onOpenAI, onOpenNotifications }) => {
  return (
    <header className="fixed top-0 left-0 right-0 w-full z-40 bg-surface/85 backdrop-blur-md shadow-xs border-b border-outline-variant/30 px-4 md:px-8 py-2.5 h-[64px] flex items-center justify-between">
      <div className="flex items-center gap-2">
        <button 
          onClick={onOpenAI}
          title="Open AI Real Estate Advisor"
          className="p-2 rounded-full text-primary hover:bg-primary-fixed/40 transition-colors active:scale-95 flex items-center justify-center cursor-pointer"
        >
          <span className="material-symbols-outlined text-[24px]">analytics</span>
        </button>
        <span className="hidden sm:inline-block font-mono text-[11px] uppercase tracking-wider text-on-surface-variant font-semibold bg-surface-container px-2 py-0.5 rounded">
          AI INSIGHT
        </span>
      </div>

      <div className="text-center">
        <h1 className="font-bold text-primary text-xl md:text-2xl tracking-tight">
          PropTrust
        </h1>
        <p className="text-[10px] font-mono text-on-surface-variant hidden md:block">
          Official Singapore HDB Resale & AI Advisor
        </p>
      </div>

      <div className="flex items-center gap-2">
        <button 
          onClick={onOpenNotifications}
          title="Notifications"
          className="p-2 rounded-full text-on-surface-variant hover:bg-surface-variant transition-colors active:scale-95 relative flex items-center justify-center cursor-pointer"
        >
          <span className="material-symbols-outlined text-[24px]">notifications</span>
          <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-error rounded-full ring-2 ring-surface"></span>
        </button>
      </div>
    </header>
  );
};
