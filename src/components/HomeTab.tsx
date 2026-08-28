import React from 'react';
import { PropertyListing, TabType } from '../types';
import { FEATURED_LISTINGS } from '../data/mockData';
import { DisqusSection } from './DisqusSection';

interface HomeTabProps {
  onSelectTab: (tab: TabType) => void;
  onSelectProperty: (property: PropertyListing) => void;
  onOpenAI: () => void;
}

export const HomeTab: React.FC<HomeTabProps> = ({
  onSelectTab,
  onSelectProperty,
  onOpenAI,
}) => {
  return (
    <div className="space-y-6 pb-24">
      {/* Hero Welcome Banner */}
      <section className="bg-gradient-to-br from-primary to-[#002b70] text-on-primary rounded-3xl p-6 md:p-8 shadow-md relative overflow-hidden">
        <div className="relative z-10 max-w-xl space-y-3">
          <div className="inline-flex items-center gap-1.5 bg-white/15 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-mono font-semibold">
            <span className="w-2 h-2 rounded-full bg-secondary-container animate-pulse"></span>
            Singapore HDB Resale & AI Advisor
          </div>
          <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight leading-tight">
            Transparent Pricing. Instant AI Affordability.
          </h2>
          <p className="text-xs md:text-sm text-white/80 leading-relaxed">
            Search live data.gov.sg resale records, simulate your 30% MSR loan eligibility, and explore amenity scores for every block in Singapore.
          </p>

          <div className="flex flex-wrap gap-2.5 pt-2">
            <button
              onClick={() => onSelectTab('search')}
              className="bg-secondary-container text-on-secondary-container font-bold text-xs md:text-sm px-5 py-2.5 rounded-full hover:bg-secondary-container/90 transition-all flex items-center gap-1.5 shadow-xs cursor-pointer active:scale-95"
            >
              <span className="material-symbols-outlined text-[18px]">search</span>
              Explore Resale Listings
            </button>
            <button
              onClick={() => onSelectTab('calculator')}
              className="bg-white/20 text-white backdrop-blur-md font-semibold text-xs md:text-sm px-5 py-2.5 rounded-full hover:bg-white/30 transition-all flex items-center gap-1.5 cursor-pointer active:scale-95"
            >
              <span className="material-symbols-outlined text-[18px]">calculate</span>
              Calculate Mortgage
            </button>
          </div>
        </div>

        {/* Decorative background vectors */}
        <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-white/5 rounded-full blur-2xl pointer-events-none"></div>
      </section>

      {/* Quick Metrics Bar */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/30 shadow-xs text-center">
          <span className="font-mono text-xl md:text-2xl font-extrabold text-primary">239k+</span>
          <p className="text-[11px] text-on-surface-variant font-medium mt-0.5">data.gov.sg Records</p>
        </div>
        <div className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/30 shadow-xs text-center">
          <span className="font-mono text-xl md:text-2xl font-extrabold text-secondary">2.6%</span>
          <p className="text-[11px] text-on-surface-variant font-medium mt-0.5">HDB Concessionary Rate</p>
        </div>
        <div className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/30 shadow-xs text-center">
          <span className="font-mono text-xl md:text-2xl font-extrabold text-primary">30%</span>
          <p className="text-[11px] text-on-surface-variant font-medium mt-0.5">MSR Statutory Limit</p>
        </div>
        <div className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/30 shadow-xs text-center">
          <span className="font-mono text-xl md:text-2xl font-extrabold text-secondary">9.2★</span>
          <p className="text-[11px] text-on-surface-variant font-medium mt-0.5">Avg. Amenity Index</p>
        </div>
      </section>

      {/* Featured Verified Resale Units */}
      <section className="space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-lg md:text-xl font-bold text-on-surface">
              Featured Verified Units
            </h3>
            <p className="text-xs text-on-surface-variant">
              Inspected listings with complete 5-year trend data and amenity benchmarks.
            </p>
          </div>
          <button
            onClick={() => onSelectTab('search')}
            className="text-xs font-mono font-bold text-primary hover:underline flex items-center gap-0.5"
          >
            View All ({FEATURED_LISTINGS.length}) &rarr;
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {FEATURED_LISTINGS.slice(0, 3).map((item) => (
            <div
              key={item.id}
              onClick={() => onSelectProperty(item)}
              className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-xs border border-outline-variant/30 hover:shadow-md hover:border-primary/50 transition-all cursor-pointer group"
            >
              <div className="relative h-44 w-full">
                <img
                  src={item.imageUrl}
                  alt={`Blk ${item.block} ${item.streetName}`}
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-2.5 left-2.5 flex gap-1">
                  <span className="bg-secondary-container text-on-secondary-container font-mono text-[10px] font-bold px-2 py-0.5 rounded">
                    For Sale
                  </span>
                  {item.isBelowValuation && (
                    <span className="bg-primary-container text-on-primary-container font-mono text-[10px] font-bold px-2 py-0.5 rounded">
                      Below Valuation
                    </span>
                  )}
                </div>
                <div className="absolute bottom-2 right-2 bg-black/60 backdrop-blur-xs text-white font-mono text-[10px] px-2 py-0.5 rounded">
                  ★ {item.amenityScore}/10
                </div>
              </div>

              <div className="p-4 space-y-1.5">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-bold text-sm text-on-surface group-hover:text-primary transition-colors">
                      Blk {item.block} {item.streetName}
                    </h4>
                    <p className="text-xs text-on-surface-variant">{item.town} ({item.district})</p>
                  </div>
                  <div className="text-right">
                    <div className="text-base font-extrabold text-primary">
                      ${item.askingPrice.toLocaleString()}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-surface-variant text-[11px] font-mono text-on-surface-variant">
                  <span>{item.flatType}</span>
                  <span>•</span>
                  <span>{item.floorAreaSqm} sqm</span>
                  <span>•</span>
                  <span>{item.remainingLeaseYears} yrs lease</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* AI Financial & Surroundings Assistant Banner */}
      <section className="glass-panel border-l-4 border-secondary-container rounded-2xl p-6 shadow-xs flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="space-y-1 text-center md:text-left">
          <div className="inline-flex items-center gap-1 text-secondary font-bold text-xs uppercase tracking-wider">
            <span className="material-symbols-outlined text-[18px]">psychology</span>
            AI Advisor Instant Assistance
          </div>
          <h3 className="font-bold text-lg text-on-surface">
            Have questions about MSR, CPF grants, or MRT walking times?
          </h3>
          <p className="text-xs text-on-surface-variant max-w-lg">
            Our AI model evaluates your income, grants eligibility, and nearby primary schools across Singapore estates in seconds.
          </p>
        </div>
        <button
          onClick={onOpenAI}
          className="bg-primary text-on-primary font-bold text-xs px-6 py-3 rounded-full hover:bg-primary/90 transition-all shadow-xs cursor-pointer shrink-0"
        >
          Ask AI Advisor Now
        </button>
      </section>

      {/* Community Discussion Section */}
      <DisqusSection />
    </div>
  );
};
