
import React, { useState, useEffect } from 'react';

interface Props {
  taskId: string;
  onBack: () => void;
}

const VendorRiskTask: React.FC<Props> = ({ taskId, onBack }) => {
  const [isFullscreen, setIsFullscreen] = useState(!!document.fullscreenElement);

  useEffect(() => {
    const handleFsChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(e => console.error(e));
    } else {
      document.exitFullscreen();
    }
  };

  return (
    <div className="bg-background-light dark:bg-background-dark text-[#0d141b] dark:text-slate-200 font-display min-h-screen">
      <header className="sticky top-0 z-50 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-[1400px] mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex flex-col">
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">ABC Risk & VFA Review</h1>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Task ID:</span>
              <span className="text-xs font-mono font-bold text-slate-600 dark:text-slate-400">{taskId}</span>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-right">
              <p className="text-[10px] uppercase font-bold text-slate-400 leading-none mb-1">SLA Due Date</p>
              <p className="text-sm font-bold text-rose-600">Oct 25, 2023 (2 Days Left)</p>
            </div>
            <div 
              className="w-10 h-10 rounded-full bg-cover bg-center border-2 border-slate-100" 
              style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDd1ujRHjBRUGDet3N_fAkMPqnK6cJuo6xSDKeA-Jlmp10vNw4aY8PIETzhv4M3MlfUNTBNWv5-xiGAHJyiNa_9-y9sbDbTWD9TIZIVtBuCVVzyiuXQu2n0tPEIskxozVFtBxCTLt2l0rvH-7uiVttvPHZ0ohR2u_j-feevfz7CENpReDMpJSAE-wkh_xgnWc-Sf0u7MN61skvmrgnSlcxLhPuXRbEquRj0Ka3KH4jshJsCd8rPUNNcD4tlcZkRODeWQERjb7nDy37U')" }}
            ></div>
            <button 
              onClick={toggleFullscreen}
              className="p-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-primary transition-all"
              title="Toggle Fullscreen"
            >
              <span className="material-symbols-outlined text-[24px]">
                {isFullscreen ? 'fullscreen_exit' : 'fullscreen'}
              </span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1400px] mx-auto px-6 py-8 pb-48">
        {/* Stepper */}
        <div className="flex items-start mb-10 px-4">
          <div className="flex flex-col items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center">
              <span className="material-symbols-outlined text-sm">check</span>
            </div>
            <span className="text-xs font-bold text-slate-500">RFQ Processing</span>
          </div>
          <div className="h-[2px] flex-grow bg-emerald-500 mx-2 mt-[14px]"></div>
          <div className="flex flex-col items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center">
              <span className="material-symbols-outlined text-sm">check</span>
            </div>
            <span className="text-xs font-bold text-slate-500">Vendor Selection</span>
          </div>
          <div className="h-[2px] flex-grow bg-primary mx-2 mt-[14px]"></div>
          <div className="flex flex-col items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-primary text-white flex items-center justify-center ring-4 ring-primary/20">
              <span className="text-xs font-bold">3</span>
            </div>
            <span className="text-xs font-bold text-primary uppercase">Vendor Approval</span>
          </div>
          <div className="h-[2px] flex-grow bg-slate-200 dark:bg-slate-700 mx-2 mt-[14px]"></div>
          <div className="flex flex-col items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-400 flex items-center justify-center">
              <span className="text-xs font-bold">4</span>
            </div>
            <span className="text-xs font-bold text-slate-400">Submitted</span>
          </div>
        </div>

        {/* Summary Banner */}
        <div className="bg-blue-50/50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/30 rounded-xl p-5 mb-6 flex items-start justify-between">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-6 flex-1">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase">RFQ Number</p>
              <p className="text-sm font-bold">RFQ-2023-9921</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase">Quote ID</p>
              <p className="text-sm font-bold">QT-8827</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase">Buying Company</p>
              <p className="text-sm font-bold text-slate-700 dark:text-slate-300">TechGlobal Ltd</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase">Customer Name</p>
              <p className="text-sm font-bold text-slate-700 dark:text-slate-300">FutureSoft S.A.</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase">Contact Person</p>
              <p className="text-sm font-bold text-slate-700 dark:text-slate-300">Alice Johnson</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase">Project Name</p>
              <p className="text-sm font-bold text-slate-700 dark:text-slate-300 truncate">Core Infra 2024 Expansion</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase">Total Estimated Cost</p>
              <p className="text-sm font-bold text-primary">S$ 1,250,000.00</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase">Currency</p>
              <p className="text-sm font-bold">SGD (S$)</p>
            </div>
          </div>
          <button className="ml-8 text-primary font-bold text-sm flex items-center gap-1 hover:underline shrink-0 pt-1">
            View Details <span className="material-symbols-outlined text-lg">open_in_new</span>
          </button>
        </div>

        {/* Site Details Sections */}
        <div className="space-y-6 mb-8">
          {/* NY Headquarters */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm overflow-hidden">
            <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-slate-400">expand_more</span>
                <div>
                  <h3 className="font-bold text-slate-800 dark:text-slate-100">NY Headquarters</h3>
                  <p className="text-[10px] text-slate-500">450 Lexington Ave, New York, NY 10017, USA</p>
                </div>
              </div>
            </div>
            <div className="p-5">
              <div className="flex items-center gap-3 mb-4">
                <h4 className="text-sm font-bold text-slate-600">Enterprise Connectivity Bundle</h4>
                <span className="bg-slate-100 dark:bg-slate-800 text-slate-500 px-2 py-0.5 rounded text-[10px] font-bold">Qty: 12</span>
                <span className="bg-slate-100 dark:bg-slate-800 text-slate-500 px-2 py-0.5 rounded text-[10px] font-bold">Term: 36 Months</span>
              </div>
              <div className="overflow-x-auto border border-slate-100 dark:border-slate-800 rounded-lg mb-6">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500">
                    <tr>
                      <th className="px-3 py-2 border-b">Award</th>
                      <th className="px-3 py-2 border-b">Task ID</th>
                      <th className="px-3 py-2 border-b">Bandwidth</th>
                      <th className="px-3 py-2 border-b">Vendor Name</th>
                      <th className="px-3 py-2 border-b">Type</th>
                      <th className="px-3 py-2 border-b text-right">OTC Cost</th>
                      <th className="px-3 py-2 border-b text-right">RC Cost</th>
                      <th className="px-3 py-2 border-b text-right font-bold text-slate-700 dark:text-slate-300">Total</th>
                      <th className="px-3 py-2 border-b">Valid Till</th>
                      <th className="px-3 py-2 border-b">Status</th>
                      <th className="px-3 py-2 border-b text-center">Flags</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    <tr className="bg-blue-50/20">
                      <td className="px-3 py-3 text-center"><span className="material-symbols-outlined text-primary text-xl">check_box</span></td>
                      <td className="px-3 py-3"><a className="text-primary font-bold hover:underline" href="#">TSK-102</a></td>
                      <td className="px-3 py-3">10 Gbps</td>
                      <td className="px-3 py-3 font-bold">Logistics Vendor Inc.</td>
                      <td className="px-3 py-3">Direct</td>
                      <td className="px-3 py-3 text-right">S$ 5,000</td>
                      <td className="px-3 py-3 text-right">S$ 25,000</td>
                      <td className="px-3 py-3 text-right font-bold">S$ 30,000</td>
                      <td className="px-3 py-3">Dec 31, 2024</td>
                      <td className="px-3 py-3"><span className="bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-bold">Quoted</span></td>
                      <td className="px-3 py-3 text-center"><span className="text-amber-600 font-bold bg-amber-50 px-1.5 py-0.5 rounded border border-amber-100 text-[9px] uppercase">Re-quote</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-slate-100 dark:border-slate-800 rounded-lg overflow-hidden bg-slate-50/30">
                <div className="p-4 border-r border-slate-100 dark:border-slate-800 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-[11px] font-bold text-slate-500 uppercase">Initial Price:</span>
                    <span className="text-sm font-semibold">S$ 42,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[11px] font-bold text-slate-500 uppercase">Final Price:</span>
                    <span className="text-sm font-bold text-primary">S$ 30,000</span>
                  </div>
                  <div className="flex justify-between pt-1 border-t border-slate-200 dark:border-slate-700">
                    <span className="text-[11px] font-bold text-emerald-600 uppercase">Final Saving:</span>
                    <span className="text-sm font-bold text-emerald-600">S$ 12,000</span>
                  </div>
                </div>
                <div className="p-4 border-r border-slate-100 dark:border-slate-800">
                  <p className="text-[11px] font-bold text-slate-500 uppercase mb-1">Reason for Selection:</p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed italic">Most competitive pricing with proven reliability in the region. Technical compliance met 100%.</p>
                </div>
                <div className="p-4">
                  <p className="text-[11px] font-bold text-slate-500 uppercase mb-2">Attachments:</p>
                  <div className="flex flex-wrap gap-2">
                    <div className="flex items-center gap-2 px-2 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded text-xs font-medium cursor-pointer hover:bg-slate-50">
                      <span className="material-symbols-outlined text-sm text-rose-500">picture_as_pdf</span> quote_bundle.pdf
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Austin Branch Office */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm overflow-hidden">
            <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-slate-400">expand_more</span>
                <div>
                  <h3 className="font-bold text-slate-800 dark:text-slate-100">Austin Branch Office</h3>
                  <p className="text-[10px] text-slate-500">123 Tech Lane, Austin, TX 78701, USA</p>
                </div>
              </div>
            </div>
            <div className="p-5">
              <div className="flex items-center gap-3 mb-4">
                <h4 className="text-sm font-bold text-slate-600">Local Fiber Loop Access</h4>
                <span className="bg-slate-100 dark:bg-slate-800 text-slate-500 px-2 py-0.5 rounded text-[10px] font-bold">Qty: 5</span>
                <span className="bg-slate-100 dark:bg-slate-800 text-slate-500 px-2 py-0.5 rounded text-[10px] font-bold">Term: 24 Months</span>
              </div>
              <div className="overflow-x-auto border border-slate-100 dark:border-slate-800 rounded-lg mb-6">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500">
                    <tr>
                      <th className="px-3 py-2 border-b">Award</th>
                      <th className="px-3 py-2 border-b">Task ID</th>
                      <th className="px-3 py-2 border-b">Bandwidth</th>
                      <th className="px-3 py-2 border-b">Vendor Name</th>
                      <th className="px-3 py-2 border-b">Type</th>
                      <th className="px-3 py-2 border-b text-right">OTC Cost</th>
                      <th className="px-3 py-2 border-b text-right">RC Cost</th>
                      <th className="px-3 py-2 border-b text-right font-bold text-slate-700 dark:text-slate-300">Total</th>
                      <th className="px-3 py-2 border-b">Valid Till</th>
                      <th className="px-3 py-2 border-b">Status</th>
                      <th className="px-3 py-2 border-b text-center">Flags</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    <tr className="bg-blue-50/20">
                      <td className="px-3 py-3 text-center"><span className="material-symbols-outlined text-primary text-xl">check_box</span></td>
                      <td className="px-3 py-3"><a className="text-primary font-bold hover:underline" href="#">TSK-108</a></td>
                      <td className="px-3 py-3">1 Gbps</td>
                      <td className="px-3 py-3 font-bold">Austin Tech Sol.</td>
                      <td className="px-3 py-3">Direct</td>
                      <td className="px-3 py-3 text-right">S$ 1,200</td>
                      <td className="px-3 py-3 text-right">S$ 4,500</td>
                      <td className="px-3 py-3 text-right font-bold">S$ 5,700</td>
                      <td className="px-3 py-3">Jan 15, 2025</td>
                      <td className="px-3 py-3"><span className="bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-bold">Quoted</span></td>
                      <td className="px-3 py-3 text-center"><span className="text-amber-600 font-bold bg-amber-50 px-1.5 py-0.5 rounded border border-amber-100 text-[9px] uppercase">Re-quote</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-slate-100 dark:border-slate-800 rounded-lg overflow-hidden bg-slate-50/30">
                <div className="p-4 border-r border-slate-100 dark:border-slate-800 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-[11px] font-bold text-slate-500 uppercase">Initial Price:</span>
                    <span className="text-sm font-semibold">S$ 6,500</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[11px] font-bold text-slate-500 uppercase">Final Price:</span>
                    <span className="text-sm font-bold text-primary">S$ 5,700</span>
                  </div>
                  <div className="flex justify-between pt-1 border-t border-slate-200 dark:border-slate-700">
                    <span className="text-[11px] font-bold text-emerald-600 uppercase">Final Saving:</span>
                    <span className="text-sm font-bold text-emerald-600">S$ 800</span>
                  </div>
                </div>
                <div className="p-4 border-r border-slate-100 dark:border-slate-800">
                  <p className="text-[11px] font-bold text-slate-500 uppercase mb-1">Reason for Selection:</p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed italic">Preferred local vendor for Austin deployments. High service level agreement match.</p>
                </div>
                <div className="p-4">
                  <p className="text-[11px] font-bold text-slate-500 uppercase mb-2">Attachments:</p>
                  <div className="flex flex-wrap gap-2">
                    <div className="flex items-center gap-2 px-2 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded text-xs font-medium cursor-pointer hover:bg-slate-50">
                      <span className="material-symbols-outlined text-sm text-rose-500">picture_as_pdf</span> tech_sol_proposal.pdf
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* VFA Assessment Card */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm mb-6">
          <div className="p-6">
            <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
              <span className="material-symbols-outlined text-slate-400">payments</span>
              Vendor Financial Assessment (VFA)
            </h3>
            <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 mb-6 rounded-r-lg">
              <div className="flex gap-3">
                <span className="material-symbols-outlined text-blue-500 text-xl">info</span>
                <p className="text-sm text-blue-800 dark:text-blue-300 leading-relaxed">
                  VFA Attachment is required for purchase commitments above <strong>S$1M</strong> (S$500K equivalent for offices). Please attach copy of relevant VFA result undertaken within the last 12 months, unless VFA is exempted.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
              <div className="lg:col-span-2 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-xl p-8 flex flex-col items-center justify-center bg-slate-50/20 hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-colors cursor-pointer group">
                <span className="material-symbols-outlined text-4xl text-slate-300 group-hover:text-primary transition-colors mb-2">cloud_upload</span>
                <p className="text-xs font-bold text-slate-500 uppercase mb-1">Drag and drop VFA files here</p>
                <p className="text-[10px] text-slate-400">PDF, PNG, JPG, or DOCX up to 10MB</p>
                <button className="mt-4 px-4 py-1.5 border border-slate-300 dark:border-slate-700 rounded-lg text-xs font-bold hover:bg-white dark:hover:bg-slate-800">Browse Files</button>
              </div>
              <div className="flex flex-col justify-end gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Description <span className="text-rose-500">*</span></label>
                  <textarea className="w-full rounded-lg border-slate-200 dark:bg-slate-800 dark:border-slate-700 focus:ring-primary focus:border-primary text-sm p-3 dark:text-white" placeholder="Provide context for this assessment..." rows={4}></textarea>
                </div>
                <button className="w-full h-11 bg-primary text-white rounded-lg font-bold text-sm hover:opacity-90 transition-all shadow-sm">
                  Add to List
                </button>
              </div>
            </div>
            <div className="overflow-x-auto rounded-lg border border-slate-100 dark:border-slate-800">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800">
                  <tr>
                    <th className="px-4 py-3 font-bold text-slate-500 uppercase">File Name</th>
                    <th className="px-4 py-3 font-bold text-slate-500 uppercase">Uploaded By</th>
                    <th className="px-4 py-3 font-bold text-slate-500 uppercase">Date</th>
                    <th className="px-4 py-3 font-bold text-slate-500 uppercase">Description</th>
                    <th className="px-4 py-3 font-bold text-slate-500 uppercase text-center">Attachment</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  <tr>
                    <td className="px-4 py-3 font-bold flex items-center gap-2">
                      <span className="material-symbols-outlined text-rose-500 text-sm">picture_as_pdf</span>
                      VFA_Report_FY23_Logistics.pdf
                    </td>
                    <td className="px-4 py-3">Marcus Chen</td>
                    <td className="px-4 py-3">Oct 12, 2023</td>
                    <td className="px-4 py-3 text-slate-500">Annual financial review for Singapore operations.</td>
                    <td className="px-4 py-3 text-center">
                      <button className="text-primary hover:underline font-bold inline-flex items-center gap-1">
                        <span className="material-symbols-outlined text-sm">download</span> Download
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* ABC Risk Attachment Card */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm mb-6">
          <div className="p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-slate-400">policy</span>
              ABC Risk Attachment <span className="text-rose-500">*</span>
            </h3>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
              <div className="lg:col-span-2 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-xl p-8 flex flex-col items-center justify-center bg-slate-50/20 hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-colors cursor-pointer group">
                <span className="material-symbols-outlined text-4xl text-slate-300 group-hover:text-primary transition-colors mb-2">cloud_upload</span>
                <p className="text-xs font-bold text-slate-500 uppercase mb-1">Drag and drop ABC files here</p>
                <p className="text-[10px] text-slate-400">PDF, PNG, JPG, or DOCX up to 10MB</p>
                <button className="mt-4 px-4 py-1.5 border border-slate-300 dark:border-slate-700 rounded-lg text-xs font-bold hover:bg-white dark:hover:bg-slate-800">Browse Files</button>
              </div>
              <div className="flex flex-col justify-end gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Description <span className="text-rose-500">*</span></label>
                  <textarea className="w-full rounded-lg border-slate-200 dark:bg-slate-800 dark:border-slate-700 focus:ring-primary focus:border-primary text-sm p-3 dark:text-white" placeholder="Provide context for this attachment..." rows={4}></textarea>
                </div>
                <button className="w-full h-11 bg-primary text-white rounded-lg font-bold text-sm hover:opacity-90 transition-all shadow-sm">
                  Add to List
                </button>
              </div>
            </div>
            <div className="overflow-x-auto rounded-lg border border-slate-100 dark:border-slate-800">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800">
                  <tr>
                    <th className="px-4 py-3 font-bold text-slate-500 uppercase">File Name</th>
                    <th className="px-4 py-3 font-bold text-slate-500 uppercase">Uploaded By</th>
                    <th className="px-4 py-3 font-bold text-slate-500 uppercase">Date</th>
                    <th className="px-4 py-3 font-bold text-slate-500 uppercase">Description</th>
                    <th className="px-4 py-3 font-bold text-slate-500 uppercase text-center">Attachment</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="px-4 py-10 text-center text-slate-400 italic font-medium bg-slate-50/10" colSpan={5}>
                      No ABC risk documents uploaded yet. This section is required.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* ABC Risk Assessment Questionnaire */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm mb-6">
          <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center">
            <div>
              <h3 className="text-base font-extrabold flex items-center gap-2">
                <span className="material-symbols-outlined text-slate-400">fact_check</span>
                ABC Risk Assessment <span className="text-rose-500 ml-1">*</span>
              </h3>
              <p className="text-[11px] font-bold text-slate-500 uppercase tracking-tight mt-0.5 ml-7">Anti-Bribery and Corruption (ABC) Risk Assessment</p>
            </div>
            <button className="p-1 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
              <span className="material-symbols-outlined">expand_less</span>
            </button>
          </div>
          <div className="p-6">
            <div className="space-y-0 divide-y divide-slate-100 dark:divide-slate-800">
              {/* Question 1 */}
              <div className="py-5 first:pt-0 flex flex-col md:flex-row justify-between gap-8">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-5 h-5 bg-slate-100 dark:bg-slate-800 rounded text-[10px] font-bold flex items-center justify-center">01</span>
                    <p className="font-bold text-slate-900 dark:text-slate-100">Country Risk</p>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed ml-7">
                    Is the country where the awarded supplier entity is registered deemed to have a high level of corruption risk? Please refer to the Transparency International Corruption Perceptions Index (CPI). A country with a Corruption Perceptions Index (CPI) score below 40 is deemed to have a high level of corruption risk.
                  </p>
                </div>
                <div className="flex gap-6 items-center bg-slate-50 dark:bg-slate-800 px-4 py-2 rounded-lg shrink-0 h-fit self-center">
                  <label className="flex items-center gap-2 cursor-pointer"><input className="text-primary focus:ring-primary w-4 h-4" name="q1" type="radio" /><span className="text-sm font-bold">Yes</span></label>
                  <label className="flex items-center gap-2 cursor-pointer"><input defaultChecked className="text-primary focus:ring-primary w-4 h-4" name="q1" type="radio" /><span className="text-sm font-bold">No</span></label>
                </div>
              </div>
              {/* Question 2 */}
              <div className="py-5 flex flex-col md:flex-row justify-between gap-8">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-5 h-5 bg-slate-100 dark:bg-slate-800 rounded text-[10px] font-bold flex items-center justify-center">02</span>
                    <p className="font-bold text-slate-900 dark:text-slate-100">Conflict of Interest</p>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed ml-7">
                    Has it come to our attention that there is or may be a potential conflict of interest (e.g., a Singtel/Optus/NCS employee has a vested interest in the awarded supplier)?
                  </p>
                </div>
                <div className="flex gap-6 items-center bg-slate-50 dark:bg-slate-800 px-4 py-2 rounded-lg shrink-0 h-fit self-center">
                  <label className="flex items-center gap-2 cursor-pointer"><input className="text-primary focus:ring-primary w-4 h-4" name="q2" type="radio" /><span className="text-sm font-bold">Yes</span></label>
                  <label className="flex items-center gap-2 cursor-pointer"><input defaultChecked className="text-primary focus:ring-primary w-4 h-4" name="q2" type="radio" /><span className="text-sm font-bold">No</span></label>
                </div>
              </div>
              {/* Question 3 */}
              <div className="py-5 flex flex-col md:flex-row justify-between gap-8">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-5 h-5 bg-slate-100 dark:bg-slate-800 rounded text-[10px] font-bold flex items-center justify-center">03</span>
                    <p className="font-bold text-slate-900 dark:text-slate-100">Agency Arrangements</p>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed ml-7">
                    Will the awarded supplier be representing or acting on behalf of Singtel/Optus/NCS in a sales or commercial agreement (e.g., channel partners, resellers, agents)?
                  </p>
                </div>
                <div className="flex gap-6 items-center bg-slate-50 dark:bg-slate-800 px-4 py-2 rounded-lg shrink-0 h-fit self-center">
                  <label className="flex items-center gap-2 cursor-pointer"><input className="text-primary focus:ring-primary w-4 h-4" name="q3" type="radio" /><span className="text-sm font-bold">Yes</span></label>
                  <label className="flex items-center gap-2 cursor-pointer"><input defaultChecked className="text-primary focus:ring-primary w-4 h-4" name="q3" type="radio" /><span className="text-sm font-bold">No</span></label>
                </div>
              </div>
              {/* Question 4 */}
              <div className="py-5 last:pb-0 flex flex-col md:flex-row justify-between gap-8">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-5 h-5 bg-slate-100 dark:bg-slate-800 rounded text-[10px] font-bold flex items-center justify-center">04</span>
                    <p className="font-bold text-slate-900 dark:text-slate-100">Adverse News / Publicity</p>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed ml-7">
                    Has it come to our attention (on a best-effort basis) that the awarded supplier, or any of its key employees, directors, or officers, have been the subject of adverse news reports; or have been investigated, convicted, sanctioned, or debarred for bribery, fraud, dishonesty, or other similar criminal conduct?
                  </p>
                </div>
                <div className="flex gap-6 items-center bg-slate-50 dark:bg-slate-800 px-4 py-2 rounded-lg shrink-0 h-fit self-center">
                  <label className="flex items-center gap-2 cursor-pointer"><input className="text-primary focus:ring-primary w-4 h-4" name="q4" type="radio" /><span className="text-sm font-bold">Yes</span></label>
                  <label className="flex items-center gap-2 cursor-pointer"><input defaultChecked className="text-primary focus:ring-primary w-4 h-4" name="q4" type="radio" /><span className="text-sm font-bold">No</span></label>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Information Card */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm mb-10">
          <div className="p-6">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <span className="material-symbols-outlined text-slate-400">list_alt</span>
              Additional Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Sourcing Method <span className="text-rose-500 font-bold">*</span></label>
                <select className="w-full h-11 px-3 rounded-lg border border-slate-200 dark:bg-slate-800 dark:border-slate-700 focus:ring-primary focus:border-primary text-sm font-medium dark:text-white">
                  <option disabled defaultValue="" value="">Select method...</option>
                  <option value="otp">One-Time Purchase</option>
                  <option value="contract">Contract</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">SAP Purchase Doc Type <span className="text-rose-500 font-bold">*</span></label>
                <select className="w-full h-11 px-3 rounded-lg border border-slate-200 dark:bg-slate-800 dark:border-slate-700 focus:ring-primary focus:border-primary text-sm font-medium dark:text-white">
                  <option disabled defaultValue="" value="">Select type...</option>
                  <option value="NB">NB - Standard PO</option>
                  <option value="FO">FO - Framework Order</option>
                  <option value="WK">WK - Value Contract</option>
                </select>
              </div>
              <div className="md:col-span-2 relative">
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">SAP Purchasing Group <span className="text-rose-500 font-bold">*</span></label>
                <div className="group/dropdown relative">
                  <div className="flex items-center justify-between w-full h-11 px-4 rounded-lg border border-slate-200 dark:bg-slate-800 dark:border-slate-700 cursor-pointer hover:border-slate-300 transition-colors">
                    <span className="text-sm text-slate-400">Select multiple groups...</span>
                    <span className="material-symbols-outlined text-slate-400">expand_more</span>
                  </div>
                  <div className="hidden group-focus-within/dropdown:block absolute z-20 top-full left-0 right-0 mt-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl max-h-48 overflow-y-auto">
                    <div className="p-2 space-y-1">
                      <label className="flex items-center gap-3 p-2 hover:bg-slate-50 dark:hover:bg-slate-700 rounded cursor-pointer">
                        <input className="rounded text-primary focus:ring-primary" type="checkbox" />
                        <span className="text-sm font-medium dark:text-white">Group A1 (Global)</span>
                      </label>
                      <label className="flex items-center gap-3 p-2 hover:bg-slate-50 dark:hover:bg-slate-700 rounded cursor-pointer">
                        <input className="rounded text-primary focus:ring-primary" type="checkbox" />
                        <span className="text-sm font-medium dark:text-white">Group S2 (SEA)</span>
                      </label>
                      <label className="flex items-center gap-3 p-2 hover:bg-slate-50 dark:hover:bg-slate-700 rounded cursor-pointer">
                        <input className="rounded text-primary focus:ring-primary" type="checkbox" />
                        <span className="text-sm font-medium dark:text-white">Group E1 (Europe)</span>
                      </label>
                      <label className="flex items-center gap-3 p-2 hover:bg-slate-50 dark:hover:bg-slate-700 rounded cursor-pointer">
                        <input className="rounded text-primary focus:ring-primary" type="checkbox" />
                        <span className="text-sm font-medium dark:text-white">Group L4 (Logistics)</span>
                      </label>
                      <label className="flex items-center gap-3 p-2 hover:bg-slate-50 dark:hover:bg-slate-700 rounded cursor-pointer">
                        <input className="rounded text-primary focus:ring-primary" type="checkbox" />
                        <span className="text-sm font-medium dark:text-white">Group M5 (Maintenance)</span>
                      </label>
                      <label className="flex items-center gap-3 p-2 hover:bg-slate-50 dark:hover:bg-slate-700 rounded cursor-pointer">
                        <input className="rounded text-primary focus:ring-primary" type="checkbox" />
                        <span className="text-sm font-medium dark:text-white">Group IT1 (Infrastructure)</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Process Timeline Card */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm mb-10">
          <div className="p-6">
            <h3 className="text-lg font-bold mb-8 flex items-center gap-2">
              <span className="material-symbols-outlined text-slate-400">history</span>
              Process Timeline
            </h3>
            <div className="space-y-0">
              {/* Timeline Item 1 */}
              <div className="flex gap-6 relative pb-8">
                <div className="absolute left-5 top-10 bottom-0 w-[2px] bg-slate-200 dark:bg-slate-700"></div>
                <div className="relative z-10">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                    <span className="material-symbols-outlined text-xl">check_circle</span>
                  </div>
                </div>
                <div className="flex-1 pt-0.5">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-sm">RFQ Processed</h4>
                      <p className="text-xs text-slate-500 mt-0.5">System validated and RFQ created successfully.</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Oct 10, 2023</p>
                      <p className="text-[10px] text-slate-400 uppercase font-bold">09:15 AM</p>
                    </div>
                  </div>
                </div>
              </div>
              {/* Timeline Item 2 */}
              <div className="flex gap-6 relative pb-8">
                <div className="absolute left-5 top-10 bottom-0 w-[2px] bg-slate-200 dark:bg-slate-700"></div>
                <div className="relative z-10">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                    <span className="material-symbols-outlined text-xl">person</span>
                  </div>
                </div>
                <div className="flex-1 pt-0.5">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-sm">Vendor Selection Complete</h4>
                      <p className="text-xs text-slate-500 mt-0.5">Sourcing Manager selected Logistics Vendor Inc. as primary awardee.</p>
                      <div className="mt-2 text-[11px] bg-slate-50 dark:bg-slate-800 p-2 rounded border border-slate-100 dark:border-slate-700 text-slate-600 dark:text-slate-400 italic">
                        "Vendor matches all technical criteria and offers significant regional saving." - Alice Johnson
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Oct 12, 2023</p>
                      <p className="text-[10px] text-slate-400 uppercase font-bold">02:30 PM</p>
                    </div>
                  </div>
                </div>
              </div>
              {/* Timeline Item 3 */}
              <div className="flex gap-6 relative">
                <div className="relative z-10">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary animate-pulse">
                    <span className="material-symbols-outlined text-xl">rate_review</span>
                  </div>
                </div>
                <div className="flex-1 pt-0.5">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-sm text-primary">Awaiting ABC Risk & VFA Review</h4>
                      <p className="text-xs text-slate-500 mt-0.5">Compliance team triggered for deep-dive financial and risk assessment.</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-bold text-primary">In Progress</p>
                      <p className="text-[10px] text-slate-400 uppercase font-bold">Current Step</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="fixed bottom-0 left-0 right-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 py-4 px-6 shadow-[0_-8px_30px_rgba(0,0,0,0.05)] z-[60]">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3 text-slate-500 bg-slate-100 dark:bg-slate-800 px-4 py-2 rounded-full">
            <span className="material-symbols-outlined text-xl text-primary">info</span>
            <span className="text-xs font-bold uppercase tracking-wide">Pending: Mandatory ABC Risk Assessments & Attachments</span>
          </div>
          <div className="flex items-center gap-4 w-full md:w-auto">
            <button 
              onClick={onBack}
              className="flex-1 md:flex-none px-10 h-11 rounded-lg border border-slate-300 dark:border-slate-700 font-extrabold text-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors dark:text-white"
            >
              Cancel
            </button>
            <button className="flex-1 md:flex-none px-16 h-11 rounded-lg bg-primary text-white font-extrabold text-sm hover:bg-primary/90 shadow-lg shadow-primary/30 transition-all flex items-center justify-center gap-2">
              Submit
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default VendorRiskTask;
