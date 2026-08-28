import React, { useState } from 'react';
import { TabType, PropertyListing } from './types';
import { TopAppBar } from './components/TopAppBar';
import { BottomNavBar } from './components/BottomNavBar';
import { HomeTab } from './components/HomeTab';
import { SearchTab } from './components/SearchTab';
import { CalculatorTab } from './components/CalculatorTab';
import { TrackerTab } from './components/TrackerTab';
import { PropertyDetailModal } from './components/PropertyDetailModal';
import { AIAssistantModal } from './components/AIAssistantModal';

export default function App() {
  const [currentTab, setCurrentTab] = useState<TabType>('home');
  const [selectedProperty, setSelectedProperty] = useState<PropertyListing | null>(null);
  const [showAI, setShowAI] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);

  const handleOpenAI = (prompt?: string) => {
    setAiPrompt(prompt || '');
    setShowAI(true);
  };

  return (
    <div className="min-h-screen bg-background text-on-surface font-sans antialiased selection:bg-secondary-container selection:text-on-secondary-container">
      {/* Top Header */}
      <TopAppBar
        currentTab={currentTab}
        onOpenAI={() => handleOpenAI()}
        onOpenNotifications={() => setShowNotifications(true)}
      />

      {/* Main Page Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-20 pb-20">
        {currentTab === 'home' && (
          <HomeTab
            onSelectTab={setCurrentTab}
            onSelectProperty={setSelectedProperty}
            onOpenAI={() => handleOpenAI()}
          />
        )}

        {currentTab === 'search' && (
          <SearchTab
            onSelectProperty={setSelectedProperty}
            onOpenAI={() => handleOpenAI()}
          />
        )}

        {currentTab === 'calculator' && (
          <CalculatorTab
            onOpenAI={(prompt) => handleOpenAI(prompt)}
          />
        )}

        {currentTab === 'tracker' && (
          <TrackerTab />
        )}
      </main>

      {/* Bottom Navigation */}
      <BottomNavBar
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
      />

      {/* Property Details Modal */}
      {selectedProperty && (
        <PropertyDetailModal
          property={selectedProperty}
          onClose={() => setSelectedProperty(null)}
          onBookViewing={(p) => {
            // Can switch to tracker tab if requested
          }}
        />
      )}

      {/* AI Assistant Modal */}
      {showAI && (
        <AIAssistantModal
          initialPrompt={aiPrompt}
          onClose={() => setShowAI(false)}
        />
      )}

      {/* Notifications Drawer */}
      {showNotifications && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex justify-end p-0 md:p-4">
          <div className="bg-surface-container-lowest text-on-surface w-full max-w-sm h-full md:h-auto md:max-h-[80vh] md:rounded-2xl shadow-2xl p-5 flex flex-col border border-outline-variant/30 animate-fade-in">
            <div className="flex justify-between items-center pb-3 border-b border-surface-variant">
              <h3 className="font-bold text-base text-primary flex items-center gap-2">
                <span className="material-symbols-outlined text-[20px]">notifications</span>
                Notifications & Alerts
              </h3>
              <button
                onClick={() => setShowNotifications(false)}
                className="w-8 h-8 rounded-full hover:bg-surface-variant flex items-center justify-center text-on-surface-variant cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>

            <div className="space-y-3 py-4 overflow-y-auto flex-1 text-xs">
              <div className="bg-surface-container-low p-3.5 rounded-xl border border-primary/20 space-y-1">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-primary">OTP Submission Deadline</span>
                  <span className="text-[10px] text-error font-bold font-mono">Action Req</span>
                </div>
                <p className="text-on-surface-variant">
                  Your Option to Purchase (OTP) copy must be submitted to HDB by 28 Oct 2023.
                </p>
              </div>

              <div className="bg-surface-container-low p-3.5 rounded-xl space-y-1">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-on-surface">Upcoming Viewing</span>
                  <span className="text-[10px] text-outline font-mono">24 Oct</span>
                </div>
                <p className="text-on-surface-variant">
                  Viewing confirmed for Blk 234 Bishan St 22 (#10-124) at 14:00 - 14:30.
                </p>
              </div>

              <div className="bg-surface-container-low p-3.5 rounded-xl space-y-1">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-on-surface">HFE Status Update</span>
                  <span className="text-[10px] text-primary font-bold font-mono">Approved</span>
                </div>
                <p className="text-on-surface-variant">
                  Your HDB Flat Eligibility assessment has been approved for HDB Concessionary Loan.
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                setShowNotifications(false);
                setCurrentTab('tracker');
              }}
              className="w-full bg-primary text-on-primary font-bold text-xs py-2.5 rounded-xl hover:bg-primary/90 transition-colors cursor-pointer"
            >
              Open Process Tracker
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
