import React, { useState } from 'react';
import { MOCK_JOURNEY_STEPS, MOCK_VIEWINGS, MOCK_DOCUMENTS } from '../data/mockData';
import { JourneyStep, RequiredDocument, ViewingAppointment } from '../types';

export const TrackerTab: React.FC = () => {
  const [steps, setSteps] = useState<JourneyStep[]>(MOCK_JOURNEY_STEPS);
  const [documents, setDocuments] = useState<RequiredDocument[]>(MOCK_DOCUMENTS);
  const [viewings, setViewings] = useState<ViewingAppointment[]>(MOCK_VIEWINGS);
  const [pushEnabled, setPushEnabled] = useState(true);
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'agent'; text: string; time: string }>>([
    { sender: 'agent', text: 'Hi! I am Sarah Tan, your dedicated PropTrust consultant. Feel free to ask me anything about your OTP or HFE timeline.', time: '10:00 AM' },
  ]);
  const [inputMsg, setInputMsg] = useState('');

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMsg.trim()) return;
    const userText = inputMsg;
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setMessages((prev) => [...prev, { sender: 'user', text: userText, time: now }]);
    setInputMsg('');

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'agent',
          text: `Thanks for the update! I have recorded that regarding "${userText}". I will assist with verifying your documents with HDB.`,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    }, 1000);
  };

  const handleUploadDoc = (id: string) => {
    setDocuments((prev) =>
      prev.map((doc) => (doc.id === id ? { ...doc, status: 'uploaded' } : doc))
    );
  };

  return (
    <div className="space-y-6 pb-24">
      {/* Header */}
      <section className="space-y-1">
        <h2 className="text-2xl md:text-3xl font-bold text-primary tracking-tight">
          Viewing & Process Tracker
        </h2>
        <p className="text-xs md:text-sm text-on-surface-variant">
          Track your official Singapore HDB resale journey, viewing appointments, and deadlines.
        </p>
      </section>

      {/* Top Reminder Banner */}
      <div className="bg-primary text-on-primary p-4 rounded-2xl shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
            <span className="material-symbols-outlined text-[22px]">notification_important</span>
          </div>
          <div>
            <div className="font-bold text-sm">Reminder: Submit OTP Copy</div>
            <div className="text-xs text-white/80 font-mono">Deadline: 28 Oct 2023 (In 4 days)</div>
          </div>
        </div>
        <button
          onClick={() => handleUploadDoc('doc-2')}
          className="bg-white text-primary font-bold text-xs px-3.5 py-2 rounded-xl shadow-xs hover:bg-white/90 transition-colors cursor-pointer"
        >
          Upload Now
        </button>
      </div>

      {/* Resale Journey Tracker */}
      <section className="bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/30 shadow-xs space-y-4">
        <h3 className="font-bold text-base text-on-surface flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">timeline</span>
          HDB Resale Journey
        </h3>

        <div className="space-y-4 relative">
          {steps.map((step, idx) => {
            const isCompleted = step.status === 'completed';
            const isInProgress = step.status === 'in_progress';
            return (
              <div key={step.id} className="flex gap-3 relative">
                {/* Timeline connector */}
                {idx < steps.length - 1 && (
                  <div
                    className={`absolute left-4 top-8 bottom-0 w-0.5 -ml-[1px] ${
                      isCompleted ? 'bg-primary' : 'bg-outline-variant/40'
                    }`}
                  />
                )}

                {/* Step Circle */}
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 z-10 ${
                    isCompleted
                      ? 'bg-primary text-on-primary'
                      : isInProgress
                      ? 'bg-secondary-container text-on-secondary-container ring-4 ring-secondary-container/30'
                      : 'bg-surface-variant text-on-surface-variant'
                  }`}
                >
                  {isCompleted ? '✓' : step.id}
                </div>

                {/* Step Content */}
                <div className="flex-1 bg-surface-container-low p-3 rounded-xl border border-outline-variant/20">
                  <div className="flex justify-between items-center">
                    <h4 className="font-bold text-sm text-on-surface">{step.title}</h4>
                    <span
                      className={`font-mono text-[10px] font-bold px-2 py-0.5 rounded ${
                        isCompleted
                          ? 'bg-primary-container text-on-primary-container'
                          : isInProgress
                          ? 'bg-secondary-container text-on-secondary-container'
                          : 'bg-surface text-on-surface-variant'
                      }`}
                    >
                      {isCompleted ? 'Completed' : isInProgress ? 'In Progress' : 'Upcoming'}
                    </span>
                  </div>
                  <p className="text-xs text-on-surface-variant mt-0.5">{step.subtitle}</p>

                  {isInProgress && typeof step.progressPercent === 'number' && (
                    <div className="mt-2.5 space-y-1">
                      <div className="flex justify-between text-[10px] font-mono font-semibold text-on-surface-variant">
                        <span>Progress</span>
                        <span>{step.progressPercent}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-surface-variant rounded-full overflow-hidden">
                        <div
                          className="h-full bg-secondary transition-all"
                          style={{ width: `${step.progressPercent}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Upcoming Viewings Card */}
      <section className="bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/30 shadow-xs space-y-4">
        <h3 className="font-bold text-base text-on-surface flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">calendar_month</span>
          Upcoming Flat Viewings
        </h3>

        {viewings.map((viewing) => (
          <div key={viewing.id} className="bg-surface-container-low p-4 rounded-xl space-y-3">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-bold text-sm text-on-surface">{viewing.propertyTitle}</h4>
                <p className="text-xs text-on-surface-variant">{viewing.unit}</p>
              </div>
              <span className="bg-primary/10 text-primary font-mono text-[10px] font-bold px-2 py-0.5 rounded">
                {viewing.status}
              </span>
            </div>

            <div className="flex items-center gap-4 text-xs font-mono text-on-surface-variant pt-2 border-t border-surface-variant">
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px] text-primary">event</span>
                {viewing.date}
              </span>
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px] text-secondary">schedule</span>
                {viewing.time}
              </span>
            </div>

            <div className="flex gap-2 pt-1">
              <button
                onClick={() => alert(`Synchronized viewing at ${viewing.propertyTitle} to calendar!`)}
                className="flex-1 bg-surface-container-highest text-primary font-semibold text-xs py-2 rounded-lg hover:bg-surface-variant transition-colors flex items-center justify-center gap-1 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]">sync</span>
                Sync to Calendar
              </button>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  viewing.propertyTitle + ' Singapore'
                )}`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 bg-primary text-on-primary font-semibold text-xs py-2 rounded-lg hover:bg-primary/90 transition-colors flex items-center justify-center gap-1 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]">directions</span>
                Directions
              </a>
            </div>
          </div>
        ))}
      </section>

      {/* Deadline Alert & Push Notification Card */}
      <section className="bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/30 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-base text-on-surface flex items-center gap-2">
            <span className="material-symbols-outlined text-secondary">notifications_active</span>
            Milestone Notifications & Alerts
          </h3>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={pushEnabled}
              onChange={(e) => setPushEnabled(e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-outline-variant peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
          </label>
        </div>

        <div className="space-y-2">
          {documents.map((doc) => (
            <div
              key={doc.id}
              className="flex items-center justify-between p-3 bg-surface-container-low rounded-xl"
            >
              <div className="flex items-center gap-2.5">
                <span
                  className={`material-symbols-outlined text-[20px] ${
                    doc.status === 'uploaded' ? 'text-primary' : 'text-error'
                  }`}
                >
                  {doc.status === 'uploaded' ? 'check_circle' : 'warning'}
                </span>
                <div>
                  <div className="font-bold text-xs text-on-surface">{doc.title}</div>
                  {doc.deadline && (
                    <div className="text-[10px] text-on-surface-variant font-mono">
                      Due: {doc.deadline}
                    </div>
                  )}
                </div>
              </div>

              {doc.status === 'uploaded' ? (
                <span className="text-[11px] font-mono text-primary font-bold">Uploaded ✓</span>
              ) : (
                <button
                  onClick={() => handleUploadDoc(doc.id)}
                  className="bg-secondary-container text-on-secondary-container font-mono text-[11px] font-bold px-3 py-1 rounded-lg hover:bg-secondary-container/80 transition-colors cursor-pointer"
                >
                  Upload
                </button>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Dedicated Consultant Card */}
      <section className="bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/30 shadow-xs flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary text-lg">
            ST
          </div>
          <div>
            <h4 className="font-bold text-sm text-on-surface">Sarah Tan</h4>
            <p className="text-xs text-on-surface-variant font-mono">
              Senior Property Consultant • CEA R048291B
            </p>
          </div>
        </div>

        <button
          onClick={() => setChatOpen(true)}
          className="bg-primary text-on-primary font-semibold text-xs px-4 py-2.5 rounded-xl hover:bg-primary/90 transition-all flex items-center gap-1.5 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[16px]">chat</span>
          Chat
        </button>
      </section>

      {/* In-app Chat Modal */}
      {chatOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-surface-container-lowest rounded-2xl max-w-md w-full h-[500px] shadow-2xl flex flex-col overflow-hidden border border-outline-variant/30">
            {/* Chat Header */}
            <div className="p-4 bg-surface-container-low border-b border-outline-variant/30 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary text-xs">
                  ST
                </div>
                <div>
                  <h4 className="font-bold text-xs text-on-surface">Sarah Tan</h4>
                  <span className="text-[10px] text-primary flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
                    Online
                  </span>
                </div>
              </div>
              <button onClick={() => setChatOpen(false)} className="text-on-surface-variant">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-surface">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`p-3 rounded-2xl max-w-[80%] text-xs ${
                      m.sender === 'user'
                        ? 'bg-primary text-on-primary rounded-tr-xs'
                        : 'bg-surface-container-high text-on-surface rounded-tl-xs'
                    }`}
                  >
                    {m.text}
                  </div>
                  <span className="text-[9px] font-mono text-outline mt-0.5 px-1">{m.time}</span>
                </div>
              ))}
            </div>

            {/* Chat Input */}
            <form
              onSubmit={handleSendMessage}
              className="p-3 bg-surface-container-low border-t border-outline-variant/30 flex gap-2"
            >
              <input
                type="text"
                value={inputMsg}
                onChange={(e) => setInputMsg(e.target.value)}
                placeholder="Type your question..."
                className="flex-1 bg-surface border border-outline-variant/40 rounded-xl px-3 py-2 text-xs outline-none focus:border-primary"
              />
              <button
                type="submit"
                className="bg-primary text-on-primary p-2 rounded-xl flex items-center justify-center hover:bg-primary/90"
              >
                <span className="material-symbols-outlined text-[18px]">send</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
