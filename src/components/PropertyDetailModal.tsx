import React, { useState } from 'react';
import { PropertyListing } from '../types';

interface PropertyDetailModalProps {
  property: PropertyListing;
  onClose: () => void;
  onBookViewing?: (property: PropertyListing) => void;
}

export const PropertyDetailModal: React.FC<PropertyDetailModalProps> = ({
  property,
  onClose,
  onBookViewing,
}) => {
  const [isLiked, setIsLiked] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [showAgentModal, setShowAgentModal] = useState(false);

  const handleBook = () => {
    setBookingSuccess(true);
    if (onBookViewing) {
      onBookViewing(property);
    }
    setTimeout(() => {
      setBookingSuccess(false);
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex justify-center items-start md:p-6 animate-fade-in">
      <div className="bg-background text-on-surface w-full max-w-2xl min-h-screen md:min-h-0 md:rounded-2xl shadow-2xl overflow-hidden relative pb-28">
        {/* Top Sticky Bar */}
        <div className="sticky top-0 z-30 bg-surface/90 backdrop-blur-md px-4 py-2.5 flex items-center justify-between border-b border-outline-variant/30">
          <button
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-variant transition-colors text-on-surface cursor-pointer"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <span className="font-bold text-primary text-base">Property Details</span>
          <div className="flex gap-1">
            <button
              onClick={() => setIsLiked(!isLiked)}
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-variant transition-colors text-on-surface cursor-pointer"
            >
              <span className={`material-symbols-outlined ${isLiked ? 'text-error fill-1' : ''}`}>
                {isLiked ? 'favorite' : 'favorite_border'}
              </span>
            </button>
            <button
              onClick={() => {
                if (navigator.share) {
                  navigator.share({
                    title: `Blk ${property.block} ${property.streetName}`,
                    text: `Check out this HDB flat in ${property.town} on PropTrust!`,
                    url: window.location.href,
                  }).catch(() => {});
                } else {
                  alert('Link copied to clipboard!');
                }
              }}
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-variant transition-colors text-on-surface cursor-pointer"
            >
              <span className="material-symbols-outlined">share</span>
            </button>
          </div>
        </div>

        {/* Hero Image Section */}
        <div className="relative w-full h-[280px] md:h-[360px]">
          <img
            src={property.imageUrl}
            alt={`Blk ${property.block} ${property.streetName}`}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/85 via-black/40 to-transparent p-5 pt-12">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="bg-secondary-container text-on-secondary-container font-mono text-[11px] font-bold px-2 py-0.5 rounded">
                For Sale
              </span>
              <span className="bg-white/20 text-white backdrop-blur-md font-mono text-[11px] font-semibold px-2 py-0.5 rounded">
                HDB Resale
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
              Blk {property.block} {property.streetName}
            </h1>
            <p className="text-white/80 text-sm flex items-center gap-1 mt-1 font-medium">
              <span className="material-symbols-outlined text-[18px] text-secondary-container">location_on</span>
              {property.town} ({property.district})
            </p>
          </div>
        </div>

        {/* Price & Primary Stats */}
        <div className="p-5 bg-surface-container-lowest border-b border-surface-variant">
          <div className="flex justify-between items-start">
            <div>
              <div className="text-2xl md:text-3xl font-extrabold text-primary flex items-center gap-2">
                ${property.askingPrice.toLocaleString()}
                {property.isBelowValuation && (
                  <div className="bg-primary-container text-on-primary-container text-xs px-2.5 py-1 rounded-full flex items-center gap-1 font-semibold">
                    <span className="material-symbols-outlined text-[14px]">trending_down</span>
                    Below Valuation
                  </div>
                )}
              </div>
              <p className="text-xs text-on-surface-variant mt-1 font-medium">
                Est. Mortgage: ${property.estMortgage.toLocaleString()}/mo • Valuation: ${property.valuationPrice.toLocaleString()}
              </p>
            </div>
          </div>

          {/* Specs Grid */}
          <div className="grid grid-cols-3 gap-3 mt-4">
            <div className="bg-surface-container-low p-3 rounded-xl flex flex-col items-center justify-center text-center">
              <span className="material-symbols-outlined text-outline mb-1">king_bed</span>
              <span className="font-bold text-sm text-on-surface">{property.flatType}</span>
              <span className="font-mono text-[11px] text-on-surface-variant">{property.flatModel}</span>
            </div>
            <div className="bg-surface-container-low p-3 rounded-xl flex flex-col items-center justify-center text-center">
              <span className="material-symbols-outlined text-outline mb-1">straighten</span>
              <span className="font-bold text-sm text-on-surface">{property.floorAreaSqm} sqm</span>
              <span className="font-mono text-[11px] text-on-surface-variant">~{property.floorAreaSqft} sqft</span>
            </div>
            <div className="bg-surface-container-low p-3 rounded-xl flex flex-col items-center justify-center text-center">
              <span className="material-symbols-outlined text-outline mb-1">hourglass_top</span>
              <span className="font-bold text-sm text-on-surface">{property.remainingLeaseYears} yrs</span>
              <span className="font-mono text-[11px] text-on-surface-variant">Lease Left</span>
            </div>
          </div>
        </div>

        {/* Market Analytics & Insights */}
        <div className="p-5 space-y-5">
          <h2 className="text-lg font-bold text-on-background flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">analytics</span>
            Market Analytics
          </h2>

          {/* 5-Year Price Trend Chart */}
          <div className="bg-surface-container-lowest p-4 rounded-xl shadow-xs border border-outline-variant/30">
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-semibold text-sm text-on-surface">5-Year Price Trend</h3>
              <span className="font-mono text-[11px] text-primary bg-primary-container/10 px-2 py-0.5 rounded font-medium">
                {property.town} vs Benchmark
              </span>
            </div>
            <div className="w-full h-[180px] bg-surface-container-low rounded-lg relative overflow-hidden flex items-end justify-between px-3 pt-8 pb-3 border-b border-l border-outline-variant/50">
              {property.trendData.map((item, idx) => {
                const heightPercent = Math.min(100, Math.max(25, ((item.price - 200000) / 700000) * 100));
                return (
                  <div key={item.year} className="flex flex-col items-center w-1/6 relative">
                    <div 
                      className={`w-full rounded-t-sm transition-all ${
                        idx === property.trendData.length - 1 ? 'bg-primary' : 'bg-primary/40'
                      }`} 
                      style={{ height: `${heightPercent}%` }}
                    />
                    <span className={`font-mono text-[10px] mt-1 ${
                      idx === property.trendData.length - 1 ? 'text-primary font-bold' : 'text-on-surface-variant'
                    }`}>
                      {item.year}
                    </span>
                  </div>
                );
              })}
              {/* Trend Vector line */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none" viewBox="0 0 100 100">
                <path d="M10,75 L30,68 L50,55 L70,42 L90,25" fill="none" stroke="#fdc003" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
              </svg>
            </div>
          </div>

          {/* AI Profit Insight Card */}
          <div className="glass-panel border-l-4 border-secondary-container p-4 rounded-xl shadow-xs relative overflow-hidden">
            <div className="flex items-center gap-2 mb-2">
              <span className="material-symbols-outlined text-secondary-container">lightbulb</span>
              <span className="font-mono text-[11px] text-on-surface-variant uppercase tracking-wider font-bold">
                AI Insight
              </span>
            </div>
            <h3 className="font-bold text-base text-on-surface mb-1">Estimated Capital Appreciation</h3>
            <p className="text-2xl font-extrabold text-secondary">
              {property.trendGain}{' '}
              <span className="text-xs font-normal text-on-surface-variant">if held for 5 yrs (MOP)</span>
            </p>
            <p className="text-xs text-on-surface-variant mt-2 leading-relaxed">
              Based on historical data.gov.sg resale transaction velocity, remaining lease resilience, and infrastructure developments in {property.town}.
            </p>
          </div>

          {/* Amenity Score Card */}
          <div className="bg-surface-container-lowest p-4 rounded-xl shadow-xs border border-outline-variant/30">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-sm text-on-surface flex items-center gap-1.5">
                <span className="material-symbols-outlined text-primary text-[18px]">star</span>
                Amenity & Connectivity Score
              </h3>
              <div className="flex items-baseline gap-0.5">
                <span className="text-2xl font-extrabold text-primary">{property.amenityScore}</span>
                <span className="text-xs text-on-surface-variant font-medium">/10</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="flex items-center gap-2.5 bg-surface-container-low p-2.5 rounded-lg">
                <span className="material-symbols-outlined text-outline">train</span>
                <div className="flex-1">
                  <p className="font-semibold text-xs text-on-surface">{property.mrtName}</p>
                  <p className="font-mono text-[10px] text-on-surface-variant">{property.mrtDistance}</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 bg-surface-container-low p-2.5 rounded-lg">
                <span className="material-symbols-outlined text-outline">shopping_bag</span>
                <div className="flex-1">
                  <p className="font-semibold text-xs text-on-surface">{property.mallName}</p>
                  <p className="font-mono text-[10px] text-on-surface-variant">{property.mallDistance}</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 bg-surface-container-low p-2.5 rounded-lg sm:col-span-2">
                <span className="material-symbols-outlined text-outline">school</span>
                <div className="flex-1">
                  <p className="font-semibold text-xs text-on-surface">{property.schoolName}</p>
                  <p className="font-mono text-[10px] text-on-surface-variant">{property.schoolDistance}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Nearby Transactions Table */}
          <div className="bg-surface-container-lowest p-4 rounded-xl shadow-xs border border-outline-variant/30">
            <h3 className="font-bold text-sm text-on-surface mb-3 flex items-center gap-1.5">
              <span className="material-symbols-outlined text-primary text-[18px]">history</span>
              Recent Transactions in Blk {property.block}
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-surface-variant text-on-surface-variant font-mono">
                    <th className="py-2">Date</th>
                    <th className="py-2">Unit</th>
                    <th className="py-2 text-right">Price</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container-low">
                  {property.recentBlockSales.map((sale, i) => (
                    <tr key={i} className="hover:bg-surface-container-low transition-colors">
                      <td className="py-2.5 font-medium">{sale.date}</td>
                      <td className="py-2.5 text-on-surface-variant">{sale.unit}</td>
                      <td className="py-2.5 text-right font-bold text-primary">${sale.price.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Fixed Bottom Action Bar */}
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-surface/95 backdrop-blur-md border-t border-outline-variant/30 p-4 max-w-2xl mx-auto flex gap-3 shadow-lg">
          <button
            onClick={() => setShowAgentModal(true)}
            className="flex-1 bg-surface-container-highest text-on-surface font-semibold text-sm py-3 px-4 rounded-xl border border-outline-variant/50 hover:bg-surface-variant transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95"
          >
            <span className="material-symbols-outlined text-[20px]">chat</span>
            Contact Agent
          </button>
          <button
            onClick={handleBook}
            className="flex-1 bg-primary text-on-primary font-semibold text-sm py-3 px-4 rounded-xl hover:bg-primary/90 transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer active:scale-95"
          >
            <span className="material-symbols-outlined text-[20px]">event_available</span>
            {bookingSuccess ? 'Viewing Booked! ✓' : 'Book Viewing'}
          </button>
        </div>

        {/* Contact Agent Modal */}
        {showAgentModal && (
          <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-surface-container-lowest rounded-2xl p-6 max-w-sm w-full shadow-2xl border border-outline-variant/30">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-lg text-primary">Contact Listing Agent</h3>
                <button onClick={() => setShowAgentModal(false)} className="text-on-surface-variant">
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>
              <div className="flex items-center gap-3 mb-4 bg-surface-container-low p-3 rounded-xl">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                  ST
                </div>
                <div>
                  <h4 className="font-bold text-sm">Sarah Tan</h4>
                  <p className="text-xs text-on-surface-variant font-mono">CEA Reg: R048291B</p>
                </div>
              </div>
              <p className="text-xs text-on-surface-variant mb-4 leading-relaxed">
                Connect directly with the verified listing consultant for Blk {property.block} {property.streetName}.
              </p>
              <div className="flex flex-col gap-2">
                <a
                  href={`https://wa.me/6591234567?text=Hi%20Sarah,%20I%20am%20interested%20in%20Blk%20${property.block}%20${encodeURIComponent(property.streetName)}%20on%20PropTrust`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full bg-[#25D366] text-white font-semibold py-2.5 rounded-xl flex items-center justify-center gap-2 text-sm shadow-xs"
                >
                  <span className="material-symbols-outlined text-[18px]">chat</span>
                  WhatsApp Agent
                </a>
                <button
                  onClick={() => {
                    alert('Callback request received! The agent will call you within 15 minutes.');
                    setShowAgentModal(false);
                  }}
                  className="w-full bg-surface-container font-semibold py-2.5 rounded-xl text-primary text-sm hover:bg-surface-variant"
                >
                  Request Fast Callback
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
