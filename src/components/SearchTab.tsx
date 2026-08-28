import React, { useState, useEffect } from 'react';
import { PropertyListing, HDBRecord } from '../types';
import { FEATURED_LISTINGS } from '../data/mockData';

export const SearchTab: React.FC<{
  onSelectProperty: (property: PropertyListing) => void;
  onOpenAI: () => void;
}> = ({ onSelectProperty, onOpenAI }) => {
  const [selectedTown, setSelectedTown] = useState('All Towns');
  const [selectedType, setSelectedType] = useState('All Types');
  
  // Pagination State for Government Data
  const [limit, setLimit] = useState('5');
  const [offset, setOffset] = useState<number>(0);
  const [total, setTotal] = useState<number>(0);
  
  const [govRecords, setGovRecords] = useState<HDBRecord[]>([]);
  const [loading, setLoading] = useState(false);

  const TOWNS = ['All Towns', 'Ang Mo Kio', 'Bishan', 'Toa Payoh', 'Tampines', 'Punggol', 'Sengkang', 'Woodlands'];
  const TYPES = ['All Types', '2-Room', '3-Room', '4-Room', '5-Room', 'Executive'];

  // Handle pagination control limit change
  const handleLimitChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setLimit(e.target.value);
    setOffset(0); // Reset to page 1 on limit change
  };

  const fetchGovernmentData = async () => {
    setLoading(true);
    try {
      const qParam = selectedTown !== 'All Towns' ? selectedTown : '';
      const limitVal = limit === 'All' ? '500' : limit;
      
      const res = await fetch(`/api/hdb-resale?limit=${limitVal}&q=${encodeURIComponent(qParam)}&offset=${offset}`);
      const json = await res.json();
      
      if (json && json.result && Array.isArray(json.result.records)) {
        setGovRecords(json.result.records);
        setTotal(json.result.total || 0);
      } else {
        setGovRecords([]);
        setTotal(0);
      }
    } catch (err) {
      console.error('Failed to load HDB resale records:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGovernmentData();
  }, [limit, offset, selectedTown]); // Refetch on pagination or town change

  return (
    <div className="space-y-6 pb-24">
      <section className="space-y-1">
        <h2 className="text-2xl md:text-3xl font-bold text-primary tracking-tight">
          Advanced Search
        </h2>
        <p className="text-xs md:text-sm text-on-surface-variant">
          Explore curated listings or browse verified transaction records directly from data.gov.sg.
        </p>
      </section>

      {/* Smart Filters (Client-side visual for curated, parameter for API) */}
      <section className="bg-surface-container-lowest p-4 md:p-5 rounded-2xl border border-outline-variant/30 shadow-xs space-y-4">
        <div className="flex items-center gap-2 text-primary font-bold text-sm mb-2 border-b border-surface-variant pb-2">
          <span className="material-symbols-outlined text-[20px]">filter_list</span>
          Filtering Parameters
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">HDB Town</label>
            <div className="flex flex-wrap gap-1.5">
              {TOWNS.map((town) => (
                <button
                  key={town}
                  onClick={() => {
                    setSelectedTown(town);
                    setOffset(0); // Reset pagination on filter change
                  }}
                  className={`text-[11px] px-3 py-1.5 rounded-full font-medium transition-all ${
                    selectedTown === town
                      ? 'bg-primary text-on-primary shadow-xs'
                      : 'bg-surface-container hover:bg-surface-variant text-on-surface'
                  }`}
                >
                  {town}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">Flat Type</label>
            <div className="flex flex-wrap gap-1.5">
              {TYPES.map((type) => (
                <button
                  key={type}
                  onClick={() => setSelectedType(type)}
                  className={`text-[11px] px-3 py-1.5 rounded-full font-medium transition-all ${
                    selectedType === type
                      ? 'bg-secondary-container text-on-secondary-container font-bold shadow-xs'
                      : 'bg-surface-container hover:bg-surface-variant text-on-surface'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PropTrust Curated & Verified Listings */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-secondary text-[22px]">verified</span>
          <h3 className="text-lg font-bold text-on-surface">Verified Exclusive Listings</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {FEATURED_LISTINGS.filter(
            (p) =>
              (selectedTown === 'All Towns' || p.town === selectedTown) &&
              (selectedType === 'All Types' || p.flatType === selectedType)
          ).map((item) => (
            <div
              key={item.id}
              onClick={() => onSelectProperty(item)}
              className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-xs border border-outline-variant/30 hover:shadow-md hover:border-primary/50 transition-all cursor-pointer flex"
            >
              <div className="w-2/5 h-36 relative">
                <img
                  src={item.imageUrl}
                  alt={item.streetName}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-2 left-2">
                  <span className="bg-secondary-container text-on-secondary-container font-mono text-[9px] font-bold px-1.5 py-0.5 rounded">
                    ★ {item.amenityScore}
                  </span>
                </div>
              </div>
              <div className="w-3/5 p-3 flex flex-col justify-between">
                <div>
                  <h4 className="font-bold text-sm text-on-surface line-clamp-1">
                    Blk {item.block} {item.streetName}
                  </h4>
                  <p className="text-[11px] text-on-surface-variant">{item.town}</p>
                  
                  <div className="text-primary font-extrabold text-base mt-1">
                    ${item.askingPrice.toLocaleString()}
                  </div>
                </div>
                
                <div className="flex items-center gap-1.5 text-[10px] font-mono text-on-surface-variant bg-surface-container-low p-1.5 rounded border border-outline-variant/20 mt-2">
                  <span>{item.flatType}</span>
                  <span>•</span>
                  <span>{item.remainingLeaseYears} yrs left</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Official data.gov.sg Integration */}
      <section className="bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/30 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-surface-variant pb-3">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[22px]">database</span>
            <div>
              <h3 className="text-lg font-bold text-on-surface leading-tight">Official HDB Transaction Data</h3>
              <p className="text-[10px] font-mono text-on-surface-variant">Live from data.gov.sg API (Resource ID: d_8b8...)</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold text-on-surface-variant uppercase">Show:</span>
            <select
              value={limit}
              onChange={handleLimitChange}
              className="bg-surface-container-high border border-outline-variant/40 rounded-lg px-2 py-1 text-xs outline-none focus:border-primary font-mono cursor-pointer"
            >
              {['5', '10', '20', '50', '100', 'All'].map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>
        </div>

        {loading ? (
          <div className="py-12 flex flex-col items-center justify-center space-y-3">
            <span className="material-symbols-outlined text-primary text-[32px] animate-spin">refresh</span>
            <p className="text-xs text-on-surface-variant font-mono">Querying data.gov.sg records...</p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs whitespace-nowrap">
                <thead>
                  <tr className="bg-surface-container-low text-on-surface-variant font-bold border-b border-surface-variant">
                    <th className="p-3 rounded-tl-lg">Town / Block</th>
                    <th className="p-3">Flat Type & Area</th>
                    <th className="p-3">Remaining Lease</th>
                    <th className="p-3 text-right rounded-tr-lg">Resale Price</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container-low">
                  {govRecords.map((record) => (
                    <tr key={record._id} className="hover:bg-surface-container transition-colors">
                      <td className="p-3">
                        <div className="font-bold text-on-surface">{record.town}</div>
                        <div className="text-[11px] text-on-surface-variant mt-0.5">
                          Blk {record.block} {record.street_name}
                        </div>
                      </td>
                      <td className="p-3 font-mono">
                        <div className="text-on-surface font-semibold">{record.flat_type}</div>
                        <div className="text-[10px] text-on-surface-variant mt-0.5">
                          {record.floor_area_sqm} sqm • {record.flat_model}
                        </div>
                      </td>
                      <td className="p-3 text-on-surface-variant font-mono">
                        {record.remaining_lease}
                      </td>
                      <td className="p-3 text-right">
                        <div className="font-extrabold text-primary text-sm">
                          ${parseInt(String(record.resale_price)).toLocaleString()}
                        </div>
                        <div className="text-[10px] text-on-surface-variant font-mono mt-0.5">
                          {record.month}
                        </div>
                      </td>
                    </tr>
                  ))}
                  {govRecords.length === 0 && (
                    <tr>
                      <td colSpan={4} className="p-8 text-center text-on-surface-variant text-sm">
                        No official transaction records found for this criteria.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination Controls */}
            {govRecords.length > 0 && (
              <div className="flex flex-col sm:flex-row justify-between items-center mt-2 px-2 gap-3 pt-3 border-t border-surface-variant">
                <div className="text-[11px] text-on-surface-variant font-mono font-medium">
                  Showing {offset + 1} to {Math.min(offset + govRecords.length, total)} of {total.toLocaleString()} records
                </div>
                <div className="flex gap-2">
                  <button 
                    disabled={offset === 0} 
                    onClick={() => setOffset(Math.max(0, offset - (limit === 'All' ? 500 : parseInt(limit))))}
                    className="px-4 py-1.5 border border-outline-variant/50 rounded-lg bg-surface text-xs font-semibold text-on-surface hover:bg-surface-container disabled:opacity-30 transition-colors cursor-pointer"
                  >
                    Previous
                  </button>
                  <button 
                    disabled={offset + govRecords.length >= total} 
                    onClick={() => setOffset(offset + (limit === 'All' ? 500 : parseInt(limit)))}
                    className="px-4 py-1.5 border border-outline-variant/50 rounded-lg bg-surface text-xs font-semibold text-on-surface hover:bg-surface-container disabled:opacity-30 transition-colors cursor-pointer"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
};
