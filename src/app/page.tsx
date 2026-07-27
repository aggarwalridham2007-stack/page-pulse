"use client";

import { useState } from 'react';
import { Search, Loader2, AlertCircle, Clock, LayoutTemplate, Type, Image as ImageIcon, Code2, Globe } from 'lucide-react';
import { AuditReport } from '@/lib/parser';

export default function Home() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [report, setReport] = useState<AuditReport | null>(null);

  const handleAudit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;

    let targetUrl = url;
    if (!/^https?:\/\//i.test(url)) {
      targetUrl = `https://${url}`;
      setUrl(targetUrl);
    }

    setLoading(true);
    setError(null);
    setReport(null);

    try {
      const res = await fetch(`/api/audit?url=${encodeURIComponent(targetUrl)}`);
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to audit URL');
      }

      setReport(data);
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-16 md:py-24 relative">
      {/* Decorative blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-pulse"></div>
      <div className="absolute top-40 right-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>

      <div className="text-center mb-16 relative z-10">
        <div className="inline-flex items-center justify-center p-2 bg-white/5 rounded-2xl mb-6 border border-white/10 backdrop-blur-md shadow-2xl">
          <Globe className="w-8 h-8 text-purple-400 mr-3" />
          <span className="text-sm font-semibold tracking-widest uppercase bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">URL Auditor Pro</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-white drop-shadow-sm">
          Page <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">Pulse</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
          Instantly dissect any webpage. Uncover response metrics, SEO fundamentals, and structural integrity in milliseconds.
        </p>
      </div>

      <form onSubmit={handleAudit} className="max-w-3xl mx-auto mb-16 relative z-10 group">
        <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
        <div className="relative flex items-center bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl p-2 shadow-2xl">
          <div className="pl-6 pointer-events-none">
            <Search className="h-6 w-6 text-gray-500 group-focus-within:text-purple-400 transition-colors" />
          </div>
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Enter any domain (e.g. example.com)"
            className="block w-full pl-4 pr-32 py-5 text-lg md:text-xl bg-transparent text-white placeholder-gray-500 focus:outline-none"
            required
          />
          <div className="absolute right-3">
            <button
              type="submit"
              disabled={loading}
              className="px-8 py-4 bg-white text-black hover:bg-gray-100 font-bold rounded-2xl shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-105 active:scale-95 flex items-center"
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin h-5 w-5 mr-3 text-purple-600" />
                  Scanning...
                </>
              ) : (
                'Audit URL'
              )}
            </button>
          </div>
        </div>
      </form>

      {error && (
        <div className="max-w-2xl mx-auto mb-12 p-6 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-start text-red-400 animate-in fade-in slide-in-from-bottom-4 backdrop-blur-md">
          <AlertCircle className="h-6 w-6 mr-4 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-lg mb-1 text-red-300">Audit Failed</h3>
            <p className="text-red-400/80">{error}</p>
          </div>
        </div>
      )}

      {report && (
        <div className="max-w-4xl mx-auto relative z-10 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent rounded-[2.5rem] border border-white/10 backdrop-blur-xl"></div>
          
          <div className="relative p-8 md:p-10 border-b border-white/5">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-3 truncate flex items-center">
              {report.pageTitle || 'No Title Found'}
            </h2>
            <p className="text-gray-400 text-lg line-clamp-2 font-light">
              {report.metaDescription || 'No meta description found on this page.'}
            </p>
          </div>
          
          <div className="relative p-8 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            <StatCard 
              icon={<Code2 className="h-6 w-6 text-emerald-400" />}
              label="HTTP Status"
              value={report.httpStatus}
              subtext={report.httpStatus === 200 ? 'Healthy Response' : 'Error Code'}
              glowColor="group-hover:shadow-[0_0_30px_-5px_rgba(52,211,153,0.3)]"
            />
            <StatCard 
              icon={<Clock className="h-6 w-6 text-blue-400" />}
              label="Response Time"
              value={`${report.responseTime}ms`}
              subtext="Time to first byte"
              glowColor="group-hover:shadow-[0_0_30px_-5px_rgba(96,165,250,0.3)]"
            />
            <StatCard 
              icon={<LayoutTemplate className="h-6 w-6 text-purple-400" />}
              label="H1 Tags"
              value={report.h1Count}
              subtext={report.h1Count === 1 ? 'Optimal Structure' : (report.h1Count === 0 ? 'Missing H1' : 'Multiple H1s Found')}
              glowColor="group-hover:shadow-[0_0_30px_-5px_rgba(192,132,252,0.3)]"
            />
            <StatCard 
              icon={<Type className="h-6 w-6 text-pink-400" />}
              label="Word Count"
              value={report.wordCount.toLocaleString()}
              subtext="Approximate body text"
              glowColor="group-hover:shadow-[0_0_30px_-5px_rgba(244,114,182,0.3)]"
            />
            <div className="md:col-span-2">
              <StatCard 
                icon={<ImageIcon className="h-6 w-6 text-amber-400" />}
                label="Images Missing Alt Text"
                value={report.imagesMissingAlt}
                subtext="Accessibility violations detected"
                glowColor={report.imagesMissingAlt > 0 ? "group-hover:shadow-[0_0_30px_-5px_rgba(251,191,36,0.3)]" : "group-hover:shadow-[0_0_30px_-5px_rgba(52,211,153,0.3)]"}
                warning={report.imagesMissingAlt > 0}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ icon, label, value, subtext, glowColor, warning = false }: { icon: React.ReactNode, label: string, value: string | number, subtext: string, glowColor: string, warning?: boolean }) {
  return (
    <div className={`group p-6 rounded-3xl bg-white/[0.02] hover:bg-white/[0.04] border ${warning ? 'border-amber-500/20' : 'border-white/5'} hover:border-white/10 transition-all duration-300 flex items-start space-x-5 overflow-hidden relative ${glowColor}`}>
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
      
      <div className={`p-4 rounded-2xl bg-black/40 border border-white/5 shadow-inner relative z-10 ${warning ? 'shadow-amber-500/10' : ''}`}>
        {icon}
      </div>
      <div className="relative z-10 pt-1">
        <p className="text-sm font-medium text-gray-400 mb-1 uppercase tracking-wider">{label}</p>
        <p className="text-3xl font-black text-white tracking-tight">{value}</p>
        <p className={`text-sm mt-2 ${warning ? 'text-amber-400/80' : 'text-gray-500'}`}>{subtext}</p>
      </div>
    </div>
  );
}
