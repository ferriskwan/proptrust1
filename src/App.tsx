import React, { useState, useEffect } from 'react';

type HDBRecord = {
  _id: number;
  block: string;
  street_name: string;
  town: string;
  flat_type: string;
  flat_model: string;
  resale_price: string;
  floor_area_sqm: string;
  remaining_lease: string;
  month: string;
};

export default function App() {
  const [limit, setLimit] = useState<string>("5");
  const [offset, setOffset] = useState<number>(0);
  const [total, setTotal] = useState<number>(0);
  const [data, setData] = useState<HDBRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [aiPrompt, setAiPrompt] = useState("");
  const [aiResponse, setAiResponse] = useState("");
  const [aiLoading, setAiLoading] = useState(false);

  useEffect(() => {
    fetchData();
  }, [limit, offset]);

  const handleLimitChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setLimit(e.target.value);
    setOffset(0); // Reset to page 1 on limit change
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      const numericLimit = limit === 'All' ? 500 : parseInt(limit);
      const res = await fetch(`/api/hdb-resale?limit=${numericLimit}&offset=${offset}`);
      const json = await res.json();
      setData(json?.result?.records || []);
      setTotal(json?.result?.total || 0);
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  };

  const askAI = async () => {
    if (!aiPrompt) return;
    setAiLoading(true);
    try {
      const res = await fetch("/api/gemini", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: aiPrompt })
      });
      const json = await res.json();
      setAiResponse(json.result);
    } catch (e) {
      setAiResponse("Failed to get AI insight.");
    }
    setAiLoading(false);
  };

  useEffect(() => {
    if (document.getElementById('disqus-script')) return;

    (window as any).disqus_config = function () {
      this.page.url = window.location.href;
      this.page.identifier = 'proptrust-home';
    };

    const d = document, s = d.createElement('script');
    s.id = 'disqus-script';
    s.src = 'https://proptrust.disqus.com/embed.js';
    s.setAttribute('data-timestamp', String(+new Date()));
    (d.head || d.body).appendChild(s);
  }, []);

  return (
    <div className="pb-32 pt-20 max-w-4xl mx-auto px-5">
      <header className="fixed top-0 left-0 w-full z-50 bg-surface/80 backdrop-blur-md shadow-sm flex justify-between items-center px-5 py-2">
        <button className="text-primary"><span className="material-symbols-outlined">analytics</span></button>
        <div className="font-bold text-primary text-xl">PropTrust</div>
        <button className="text-on-surface-variant"><span className="material-symbols-outlined">notifications</span></button>
      </header>

      <section className="mt-4">
        <h1 className="text-3xl font-bold text-primary mb-4">Advanced Search</h1>
        <div className="flex items-center space-x-2 bg-surface-container-high rounded-full p-2 pl-4 mb-4 shadow-sm border border-outline-variant/30">
          <span className="material-symbols-outlined text-outline">search</span>
          <input className="bg-transparent border-none focus:ring-0 w-full outline-none" placeholder="Search town, MRT, or block..." />
        </div>

        <div className="flex items-center justify-between bg-surface-container-low p-4 rounded-xl border border-outline-variant/30 mb-8">
          <span className="font-semibold">Results to show:</span>
          <select value={limit} onChange={handleLimitChange} className="bg-surface border border-outline-variant rounded p-2 outline-none">
            {["5", "10", "20", "50", "100", "All"].map(opt => <option key={opt} value={opt}>{opt}</option>)}
          </select>
        </div>
      </section>

      <section className="grid gap-4 mb-8">
        <h2 className="text-xl font-semibold flex items-center gap-2"><span className="material-symbols-outlined text-primary">history</span> Recent Transactions</h2>
        {loading ? <p>Loading...</p> : (
          <div className="overflow-x-auto rounded-xl border border-outline-variant/30 shadow-sm bg-surface-container-lowest">
            <table className="w-full text-left">
              <thead className="bg-surface-container-low">
                <tr>
                  <th className="p-3 text-sm text-on-surface-variant">Town / Block</th>
                  <th className="p-3 text-sm text-on-surface-variant">Type</th>
                  <th className="p-3 text-sm text-on-surface-variant">Area/Lease</th>
                  <th className="p-3 text-sm text-on-surface-variant text-right">Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-variant">
                {Array.isArray(data) && data.map(item => (
                  <tr key={item._id} className="hover:bg-surface-container transition-colors">
                    <td className="p-3">
                      <div className="font-bold">{item.town}</div>
                      <div className="text-xs text-on-surface-variant">{item.block} {item.street_name}</div>
                    </td>
                    <td className="p-3 font-mono text-sm">{item.flat_type}</td>
                    <td className="p-3 text-xs text-on-surface-variant">
                      <div>{item.floor_area_sqm} sqm</div>
                      <div>{item.remaining_lease} left</div>
                    </td>
                    <td className="p-3 text-right font-bold text-primary">
                      ${parseInt(item.resale_price).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        
        {!loading && data.length > 0 && (
          <div className="flex justify-between items-center mt-2 px-2">
            <div className="text-sm text-on-surface-variant">
              Showing {offset + 1} to {Math.min(offset + data.length, total)} of {total.toLocaleString()} records
            </div>
            <div className="flex gap-2">
              <button 
                disabled={offset === 0} 
                onClick={() => setOffset(Math.max(0, offset - (limit === 'All' ? 500 : parseInt(limit))))}
                className="px-4 py-1.5 border border-outline-variant/50 rounded-lg bg-surface text-sm font-semibold hover:bg-surface-container disabled:opacity-30 transition-colors"
              >
                Previous
              </button>
              <button 
                disabled={offset + data.length >= total} 
                onClick={() => setOffset(offset + (limit === 'All' ? 500 : parseInt(limit)))}
                className="px-4 py-1.5 border border-outline-variant/50 rounded-lg bg-surface text-sm font-semibold hover:bg-surface-container disabled:opacity-30 transition-colors"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </section>

      <section className="glass-panel border-l-4 border-secondary-container rounded-xl p-6 shadow-sm mb-8">
        <div className="flex items-center gap-2 mb-4">
          <span className="material-symbols-outlined text-secondary-container">psychology</span>
          <h2 className="text-lg font-bold">AI Financial & Location Advisor</h2>
        </div>
        <textarea 
          className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg p-3 outline-none focus:border-primary mb-3 min-h-[100px]"
          placeholder="e.g. I earn $8k/mo with $120k cash. Can I afford a 4-room in Bishan? What are the amenities there?"
          value={aiPrompt}
          onChange={(e) => setAiPrompt(e.target.value)}
        />
        <button 
          onClick={askAI} 
          disabled={aiLoading}
          className="bg-primary text-on-primary px-6 py-2 rounded-full font-semibold hover:bg-primary/90 disabled:opacity-50 flex items-center gap-2"
        >
          {aiLoading ? "Thinking..." : "Ask AI"}
        </button>
        {aiResponse && (
          <div className="mt-4 bg-surface p-4 rounded-lg border border-outline-variant/30 text-sm whitespace-pre-wrap leading-relaxed">
            {aiResponse}
          </div>
        )}
      </section>

      <section className="bg-surface-container-lowest rounded-xl p-6 border border-outline-variant/30 shadow-sm">
        <h2 className="text-xl font-semibold mb-4">Community Discussion</h2>
        <div id="disqus_thread"></div>
      </section>
    </div>
  );
}
