
import React, { useState, useEffect } from 'react';

interface Props {
  taskId: string;
  onBack: () => void;
}

const VendorApprovalTask: React.FC<Props> = ({ taskId, onBack }) => {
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
    <div className="flex flex-col h-screen overflow-hidden bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display">
      <div className="flex flex-1 overflow-hidden relative">
        <main className="flex-1 overflow-y-auto pb-24 scroll-smooth custom-scrollbar">
          {/* Page Header */}
          <div className="sticky top-0 z-10 bg-white/95 dark:bg-[#1A2633]/95 backdrop-blur-sm border-b border-slate-200 dark:border-[#2d3b4a] shadow-sm">
            <div className="px-6 py-4 max-w-7xl mx-auto">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Vendor Selection Approval</h1>
                    <span className="bg-amber-100 text-amber-800 text-xs font-bold px-2.5 py-0.5 rounded border border-amber-200 uppercase tracking-wide">Pending</span>
                  </div>
                  <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-slate-500 dark:text-slate-400">
                    <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[16px]">tag</span> <span>Task ID: {taskId}</span></span>
                    <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[16px]">person</span> <span>Submitted by: Alice Chen</span></span>
                    <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[16px]">calendar_today</span> <span>Oct 20, 2023</span></span>
                  </div>
                </div>
                <div className="flex items-center gap-5 min-w-max">
                  <div className="text-right">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">SLA Due Date</p>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">Oct 24, 2023</p>
                    <p className="text-xs font-medium text-amber-600">2 Days Left</p>
                  </div>
                  <div className="size-10 rounded-full bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-500 flex items-center justify-center border border-amber-100 dark:border-amber-900/30">
                    <span className="material-symbols-outlined">timer</span>
                  </div>
                  <button 
                    onClick={toggleFullscreen}
                    className="p-2.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-primary transition-all border border-slate-200 dark:border-slate-700"
                    title="Toggle Fullscreen"
                  >
                    <span className="material-symbols-outlined text-[20px]">
                      {isFullscreen ? 'fullscreen_exit' : 'fullscreen'}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="px-6 py-8 max-w-7xl mx-auto space-y-6">
            {/* Stepper Section */}
            <section className="bg-white dark:bg-[#1A2633] rounded-xl border border-slate-200 dark:border-[#2d3b4a] shadow-sm p-5">
              <div className="w-full">
                <div className="flex justify-between w-full relative px-12">
                  <div className="absolute top-4 left-[12%] right-[12%] h-[2px] bg-slate-200 dark:bg-slate-700 -z-0"></div>
                  <div className="absolute top-4 left-[12%] w-[51%] h-[2px] bg-primary -z-0"></div>

                  <div className="flex flex-col items-center relative z-10 bg-white dark:bg-[#1A2633]">
                    <div className="step-circle w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold text-sm transition-colors border-[#137fec] text-[#137fec] bg-[#eff6ff] dark:bg-[#1A2633]">
                      <span className="material-symbols-outlined text-[16px]">check</span>
                    </div>
                    <div className="mt-2 text-xs font-medium text-slate-900 dark:text-white">RFQ Processing</div>
                  </div>
                  <div className="flex flex-col items-center relative z-10 bg-white dark:bg-[#1A2633]">
                    <div className="step-circle w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold text-sm transition-colors border-[#137fec] text-[#137fec] bg-[#eff6ff] dark:bg-[#1A2633]">
                      <span className="material-symbols-outlined text-[16px]">check</span>
                    </div>
                    <div className="mt-2 text-xs font-medium text-slate-900 dark:text-white">Vendor Selection</div>
                  </div>
                  <div className="flex flex-col items-center relative z-10 bg-white dark:bg-[#1A2633]">
                    <div className="step-circle w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold text-sm transition-colors bg-[#137fec] border-[#137fec] text-white shadow-[0_0_0_4px_rgba(19,127,236,0.1)]">
                      3
                    </div>
                    <div className="mt-2 text-xs font-bold text-primary">Vendor Approval</div>
                  </div>
                  <div className="flex flex-col items-center relative z-10 bg-white dark:bg-[#1A2633]">
                    <div className="step-circle w-8 h-8 rounded-full border-2 border-slate-200 dark:border-slate-600 bg-white dark:bg-[#1A2633] text-slate-400 flex items-center justify-center font-bold text-sm transition-colors">
                      4
                    </div>
                    <div className="mt-2 text-xs font-medium text-slate-400">Submitted</div>
                  </div>
                </div>
              </div>
            </section>

            {/* Target Summary Section */}
            <section className="bg-white dark:bg-[#1A2633] rounded-xl border border-slate-200 dark:border-[#2d3b4a] shadow-sm p-5">
              <div className="flex items-center gap-2 mb-4 pb-2 border-b border-slate-100 dark:border-slate-800">
                <span className="material-symbols-outlined text-primary">summarize</span>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">Target Summary</h3>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-8">
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">RFQ Number</p>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">RFQ-2023-8492</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Quote ID</p>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">Q-2023-11-004</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Buying Company</p>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">Acme Global Inc.</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Customer Name</p>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">TechCorp Solutions</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Contact Person</p>
                  <div className="flex items-center gap-2">
                    <div className="size-5 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-[10px] font-bold">JS</div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">John Smith</p>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Project Name</p>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">Data Center Expansion Q4</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Total Estimated Cost (OTC + RC)</p>
                  <p className="text-sm font-bold text-slate-900 dark:text-white font-mono">S$ 145,200.00</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Currency</p>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">SGD</p>
                </div>
              </div>
            </section>

            {/* Vendor Award Details */}
            <section className="space-y-6">
              <section className="bg-white dark:bg-[#1A2633] rounded-xl border border-slate-200 dark:border-[#2d3b4a] shadow-sm overflow-hidden">
                <div className="px-5 py-4 border-b border-slate-200 dark:border-[#2d3b4a] flex items-center gap-4 bg-white dark:bg-[#1A2633]">
                  <div className="size-10 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-primary flex items-center justify-center border border-blue-100 dark:border-blue-900/30">
                    <span className="material-symbols-outlined">apartment</span>
                  </div>
                  <div>
                    <div className="flex items-center gap-3">
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">New York Headquarters</h3>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Site Location: NY-HQ-001</p>
                  </div>
                </div>
                <div className="border-b border-slate-200 dark:border-[#2d3b4a] last:border-0">
                  <div className="bg-slate-50 dark:bg-[#1f2d3d] px-5 py-3 border-y border-slate-200 dark:border-[#2d3b4a] flex flex-col md:flex-row md:items-center justify-between gap-2">
                    <div className="flex items-center gap-2 flex-wrap text-sm font-bold">
                      <span className="material-symbols-outlined text-slate-400 text-sm">inventory_2</span>
                      <h4 className="text-slate-800 dark:text-slate-200">Enterprise Rack Bundle v2</h4>
                      <span className="bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 text-[10px] font-bold px-2 py-0.5 rounded-full border border-slate-300 dark:border-slate-600">[Qty: 1]</span>
                      <span className="bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 text-[10px] font-bold px-2 py-0.5 rounded-full border border-slate-300 dark:border-slate-600">[Term: 36 Months]</span>
                    </div>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left whitespace-nowrap">
                      <thead className="text-[11px] text-slate-500 uppercase bg-slate-50/50 dark:bg-[#1A2633] border-b border-slate-100 dark:border-[#2d3b4a]">
                        <tr>
                          <th className="px-5 py-3 font-semibold text-center">Award</th>
                          <th className="px-5 py-3 font-semibold">Task ID</th>
                          <th className="px-5 py-3 font-semibold">Specs</th>
                          <th className="px-5 py-3 font-semibold">Model</th>
                          <th className="px-5 py-3 font-semibold">Vendor Name</th>
                          <th className="px-5 py-3 font-semibold text-center">Type</th>
                          <th className="px-5 py-3 font-semibold text-right">OTC Cost</th>
                          <th className="px-5 py-3 font-semibold text-right">RC Cost</th>
                          <th className="px-5 py-3 font-semibold text-right">Total</th>
                          <th className="px-5 py-3 font-semibold text-center">Valid Till</th>
                          <th className="px-5 py-3 font-semibold text-center">Status</th>
                          <th className="px-5 py-3 font-semibold text-center">Flags</th>
                          <th className="px-5 py-3 font-semibold">No-Bid Reason</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-[#2d3b4a]">
                        <tr className="bg-emerald-50/40 dark:bg-emerald-900/10 hover:bg-emerald-50/70 dark:hover:bg-emerald-900/20">
                          <td className="px-5 py-3 text-center">
                            <span className="material-symbols-outlined text-emerald-600 text-[18px] font-bold">check</span>
                          </td>
                          <td className="px-5 py-3">
                            <a className="text-primary font-medium hover:underline" href="#">V-TSK-4001</a>
                          </td>
                          <td className="px-5 py-3 text-slate-600 dark:text-slate-400">42U, 12kW</td>
                          <td className="px-5 py-3 text-slate-600 dark:text-slate-400">ST-X2000</td>
                          <td className="px-5 py-3 font-bold text-slate-900 dark:text-white">ServerTech Ltd.</td>
                          <td className="px-5 py-3 text-center">
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800">PREF</span>
                          </td>
                          <td className="px-5 py-3 text-right font-mono text-slate-700 dark:text-slate-300">S$ 120,000</td>
                          <td className="px-5 py-3 text-right font-mono text-slate-700 dark:text-slate-300">S$ 2,100</td>
                          <td className="px-5 py-3 text-right font-mono font-bold text-emerald-700 dark:text-emerald-400">S$ 145,200</td>
                          <td className="px-5 py-3 text-center text-slate-600 dark:text-slate-400">Dec 31, 2023</td>
                          <td className="px-5 py-3 text-center">
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400 border border-slate-200 dark:border-slate-700 uppercase">Quoted</span>
                          </td>
                          <td className="px-5 py-3 text-center">
                            <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold text-amber-700 bg-amber-50 border border-amber-200 dark:text-amber-400 dark:bg-amber-900/30 dark:border-amber-800 uppercase">Re-quote</div>
                          </td>
                          <td className="px-5 py-3 text-slate-400 italic text-xs">-</td>
                        </tr>
                        <tr className="bg-white dark:bg-[#1A2633] text-slate-500 hover:bg-slate-50 dark:hover:bg-[#1f2d3d]">
                          <td className="px-5 py-3 text-center"></td>
                          <td className="px-5 py-3">
                            <a className="text-primary font-medium hover:underline" href="#">V-TSK-4002</a>
                          </td>
                          <td className="px-5 py-3">42U, 10kW</td>
                          <td className="px-5 py-3">GIP-RACK-A</td>
                          <td className="px-5 py-3 font-medium">Global Infra Partners</td>
                          <td className="px-5 py-3 text-center">
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400 border border-slate-200 dark:border-slate-700 uppercase">Others</span>
                          </td>
                          <td className="px-5 py-3 text-right font-mono">S$ 128,500</td>
                          <td className="px-5 py-3 text-right font-mono">S$ 2,400</td>
                          <td className="px-5 py-3 text-right font-mono font-bold">S$ 157,300</td>
                          <td className="px-5 py-3 text-center">Nov 30, 2023</td>
                          <td className="px-5 py-3 text-center">
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400 border border-slate-200 dark:border-slate-700 uppercase">Quoted</span>
                          </td>
                          <td className="px-5 py-3 text-center">
                            <span className="text-slate-300 dark:text-slate-600">-</span>
                          </td>
                          <td className="px-5 py-3 text-slate-400 italic text-xs">-</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="bg-slate-50 dark:bg-[#1f2d3d] border-t border-slate-200 dark:border-[#2d3b4a] p-6">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
                      <div className="space-y-4 pr-6">
                        <div className="flex justify-between items-baseline">
                          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Initial Price</p>
                          <p className="text-sm font-mono text-slate-700 dark:text-slate-300">S$ 215,000</p>
                        </div>
                        <div className="flex justify-between items-baseline">
                          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Final Price</p>
                          <p className="text-xl font-bold text-slate-900 dark:text-white font-mono">S$ 198,500</p>
                        </div>
                        <div className="flex justify-between items-baseline pt-2 border-t border-slate-200 dark:border-slate-700">
                          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Final Saving</p>
                          <div className="text-right">
                            <p className="text-lg font-bold text-green-600 font-mono">S$ 16,500</p>
                            <p className="text-[10px] text-green-600 font-medium">7.7% Savings achieved</p>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-4 px-6 border-l border-slate-200 dark:border-slate-700">
                        <div>
                          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Reason for Selection</p>
                          <div className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed bg-white/50 dark:bg-[#1A2633]/50 p-3 rounded border border-slate-200 dark:border-slate-700 min-h-[60px]">
                            Vendor provided the most competitive TCO for the 3-year term. Technical compliance is 100% verified by the architecture team.
                          </div>
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Other Reasons/Comments</p>
                          <div className="text-sm text-slate-600 dark:text-slate-400 italic bg-white/30 dark:bg-[#1A2633]/30 p-3 rounded border border-slate-100 dark:border-slate-800 min-h-[40px]">
                            Negotiated an additional 2 months of free support included in the base OTC.
                          </div>
                        </div>
                      </div>
                      <div className="space-y-4 pl-6 border-l border-slate-200 dark:border-slate-700">
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Attachments</p>
                        <div className="space-y-2">
                          <a className="flex items-center gap-3 p-2 bg-white dark:bg-[#1A2633] border border-slate-200 dark:border-slate-700 rounded hover:border-primary hover:shadow-sm transition-all group" href="#">
                            <span className="material-symbols-outlined text-red-500 text-[20px]">picture_as_pdf</span>
                            <div className="flex-1 min-w-0">
                              <p className="text-[11px] font-bold text-slate-700 dark:text-slate-300 truncate group-hover:text-primary">ServerTech_Proposal_Final.pdf</p>
                              <p className="text-[9px] text-slate-400 uppercase">2.4 MB • PDF</p>
                            </div>
                            <span className="material-symbols-outlined text-slate-300 text-[18px] group-hover:text-primary">download</span>
                          </a>
                          <a className="flex items-center gap-3 p-2 bg-white dark:bg-[#1A2633] border border-slate-200 dark:border-slate-700 rounded hover:border-primary hover:shadow-sm transition-all group" href="#">
                            <span className="material-symbols-outlined text-green-600 text-[20px]">table_view</span>
                            <div className="flex-1 min-w-0">
                              <p className="text-[11px] font-bold text-slate-700 dark:text-slate-300 truncate group-hover:text-primary">Cost_Breakdown_Analysis.xlsx</p>
                              <p className="text-[9px] text-slate-400 uppercase">450 KB • XLSX</p>
                            </div>
                            <span className="material-symbols-outlined text-slate-300 text-[18px] group-hover:text-primary">download</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </section>

            {/* Risk & Compliance Attachments */}
            <section className="bg-white dark:bg-[#1A2633] rounded-xl border border-slate-200 dark:border-[#2d3b4a] shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-200 dark:border-[#2d3b4a] flex items-center justify-between bg-white dark:bg-[#1A2633]">
                <div className="flex items-center gap-3">
                  <div className="size-8 rounded bg-amber-50 dark:bg-amber-900/20 text-amber-600 flex items-center justify-center border border-amber-100 dark:border-amber-900/30">
                    <span className="material-symbols-outlined text-[20px]">verified_user</span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">Risk & Compliance Attachments</h3>
                </div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">Pre-Approval Node Data</span>
              </div>
              <div className="p-5 space-y-8">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="material-symbols-outlined text-slate-400 text-sm">finance</span>
                    <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Vendor Financial Assessment (VFA)</h4>
                  </div>
                  <div className="overflow-x-auto rounded border border-slate-100 dark:border-[#2d3b4a]">
                    <table className="w-full text-xs text-left whitespace-nowrap">
                      <thead className="text-[10px] text-slate-500 uppercase bg-slate-50/50 dark:bg-[#1f2d3d] border-b border-slate-100 dark:border-[#2d3b4a]">
                        <tr>
                          <th className="px-4 py-2.5 font-semibold">File Name</th>
                          <th className="px-4 py-2.5 font-semibold">Uploaded By</th>
                          <th className="px-4 py-2.5 font-semibold">Uploaded Date</th>
                          <th className="px-4 py-2.5 font-semibold">Description</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-[#2d3b4a] bg-white dark:bg-[#1A2633]">
                        <tr className="text-slate-600 dark:text-slate-400">
                          <td className="px-4 py-3">
                            <div className="flex items-center justify-between gap-4">
                              <div className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-red-500 text-[18px]">picture_as_pdf</span>
                                <span className="font-medium">VFA_Report_ServerTech_2023.pdf</span>
                              </div>
                              <button className="text-slate-400 hover:text-primary transition-colors">
                                <span className="material-symbols-outlined text-[18px]">download</span>
                              </button>
                            </div>
                          </td>
                          <td className="px-4 py-3">Michael Wong (Risk)</td>
                          <td className="px-4 py-3">Oct 18, 2023</td>
                          <td className="px-4 py-3 whitespace-normal max-w-xs">Standard credit risk assessment and annual report verification.</td>
                        </tr>
                        <tr className="text-slate-600 dark:text-slate-400">
                          <td className="px-4 py-3">
                            <div className="flex items-center justify-between gap-4">
                              <div className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-blue-500 text-[18px]">description</span>
                                <span className="font-medium">D&B_Business_Credit_Score.pdf</span>
                              </div>
                              <button className="text-slate-400 hover:text-primary transition-colors">
                                <span className="material-symbols-outlined text-[18px]">download</span>
                              </button>
                            </div>
                          </td>
                          <td className="px-4 py-3">Michael Wong (Risk)</td>
                          <td className="px-4 py-3">Oct 18, 2023</td>
                          <td className="px-4 py-3 whitespace-normal max-w-xs">Dun & Bradstreet comprehensive report for Q3 2023.</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="material-symbols-outlined text-slate-400 text-sm">policy</span>
                    <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">ABC Risk Attachments</h4>
                  </div>
                  <div className="overflow-x-auto rounded border border-slate-100 dark:border-[#2d3b4a]">
                    <table className="w-full text-xs text-left whitespace-nowrap">
                      <thead className="text-[10px] text-slate-500 uppercase bg-slate-50/50 dark:bg-[#1f2d3d] border-b border-slate-100 dark:border-[#2d3b4a]">
                        <tr>
                          <th className="px-4 py-2.5 font-semibold">File Name</th>
                          <th className="px-4 py-2.5 font-semibold">Uploaded By</th>
                          <th className="px-4 py-2.5 font-semibold">Uploaded Date</th>
                          <th className="px-4 py-2.5 font-semibold">Description</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-[#2d3b4a] bg-white dark:bg-[#1A2633]">
                        <tr className="text-slate-600 dark:text-slate-400">
                          <td className="px-4 py-3">
                            <div className="flex items-center justify-between gap-4">
                              <div className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-emerald-500 text-[18px]">verified</span>
                                <span className="font-medium">Anti-Bribery_Compliance_Cert.pdf</span>
                              </div>
                              <button className="text-slate-400 hover:text-primary transition-colors">
                                <span className="material-symbols-outlined text-[18px]">download</span>
                              </button>
                            </div>
                          </td>
                          <td className="px-4 py-3">Sarah Tan (Compliance)</td>
                          <td className="px-4 py-3">Oct 19, 2023</td>
                          <td className="px-4 py-3 whitespace-normal max-w-xs">Signed ABC compliance declaration for the current fiscal year.</td>
                        </tr>
                        <tr className="text-slate-600 dark:text-slate-400">
                          <td className="px-4 py-3">
                            <div className="flex items-center justify-between gap-4">
                              <div className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-orange-500 text-[18px]">fact_check</span>
                                <span className="font-medium">Due_Diligence_Questionnaire.xlsx</span>
                              </div>
                              <button className="text-slate-400 hover:text-primary transition-colors">
                                <span className="material-symbols-outlined text-[18px]">download</span>
                              </button>
                            </div>
                          </td>
                          <td className="px-4 py-3">Sarah Tan (Compliance)</td>
                          <td className="px-4 py-3">Oct 19, 2023</td>
                          <td className="px-4 py-3 whitespace-normal max-w-xs">Completed questionnaire regarding third-party intermediaries.</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </section>

            {/* Process Timeline */}
            <section className="mt-8 border-t border-slate-200 dark:border-[#2d3b4a] pt-6">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                <span className="material-symbols-outlined text-slate-500">history</span>
                Process Timeline
              </h3>
              <div className="relative pl-4 ml-2 space-y-0">
                <div className="absolute left-[19px] top-2 bottom-4 w-0.5 bg-slate-200 dark:bg-slate-700 -z-10"></div>
                <div className="relative pb-8 pl-10 group">
                  <div className="absolute left-0 top-1 size-10 rounded-full border-4 border-white dark:border-[#101922] bg-emerald-50 text-emerald-600 flex items-center justify-center z-10 shadow-sm">
                    <span className="material-symbols-outlined text-[18px]">check</span>
                  </div>
                  <div className="bg-white dark:bg-[#1A2633] p-4 rounded-lg border border-slate-200 dark:border-[#2d3b4a] shadow-sm ml-2">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-2">
                      <div>
                        <p className="text-sm font-bold text-slate-900 dark:text-white">Procurement Review</p>
                        <p className="text-xs text-slate-500">Action: <span className="font-medium text-emerald-600">Approved</span></p>
                      </div>
                      <span className="text-xs text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded">Oct 21, 2023 • 09:15 AM</span>
                    </div>
                    <div className="flex items-start gap-3 mt-3">
                      <div className="size-8 rounded-full bg-slate-200 flex-shrink-0 bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA7kKvnaZLFwCpHoUTRallSWeTT6HiYOU0UTqCTr7Q-331Zio6zKrMVFGwJuPy-2vwEADcSZUQD0Tj86beW438_pFtDvAT0QpI3XlkhA6GdzW_Ya2ahaAOWY3EuhkxMPLxgdwVbawCfFnNBbGyKWQx_8EJwtqotxAQ10rqoB54oBWXFu93WAfJn8rdOfM6v-nsUxn0uh_lnlq2dMyDy0XHS31LCzTtIXhjjq2kp5GiXzxCdHdNP1wqrOsFu30sIBvKm-hEPuUFM6xU0')" }}></div>
                      <div>
                        <p className="text-sm font-medium text-slate-800 dark:text-slate-200">Bob Williams <span className="text-slate-400 font-normal text-xs">(Senior Buyer)</span></p>
                        <div className="mt-1.5 p-2 bg-slate-50 dark:bg-slate-800/50 rounded text-sm text-slate-600 dark:text-slate-400 italic border border-slate-100 dark:border-slate-700/50">
                          "Vendor pricing aligns with Q4 budget targets. Proceeding to Finance."
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="relative pb-2 pl-10 group">
                  <div className="absolute left-0 top-1 size-10 rounded-full border-4 border-white dark:border-[#101922] bg-blue-50 text-blue-600 flex items-center justify-center z-10 shadow-sm">
                    <span className="material-symbols-outlined text-[18px]">send</span>
                  </div>
                  <div className="bg-white dark:bg-[#1A2633] p-4 rounded-lg border border-slate-200 dark:border-[#2d3b4a] shadow-sm ml-2">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-2">
                      <div>
                        <p className="text-sm font-bold text-slate-900 dark:text-white">Submission</p>
                        <p className="text-xs text-slate-500">Action: <span className="font-medium text-blue-600">Submitted</span></p>
                      </div>
                      <span className="text-xs text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded">Oct 20, 2023 • 02:30 PM</span>
                    </div>
                    <div className="flex items-start gap-3 mt-3">
                      <div className="size-8 rounded-full bg-slate-200 flex-shrink-0 bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCK8xwIQMGfqx4IB89Wd7ffR2uTFhlXwVavoTRia6Y3imsmf9FGs3z5tVwzpq0U3OUYwy28sswlfPMd9qqt4Czvb2OuUmoQOn73k688d2fUczSLzOkAjHoOYxm92rhvI_ReP2BisTO5paEMtxXMoQN_Ik6Fsl8jBCEhLudL5OK-wB5iy8xJfSqOE5UvtBp7Ma7OFau_C7d3UrwQUgC99qO0LU9YWI-bwqqXEDlu0XD6I2jFQ1ccRB90BoPMEnFb1ZN9ZkuSPhae3iRu')" }}></div>
                      <div>
                        <p className="text-sm font-medium text-slate-800 dark:text-slate-200">Alice Chen <span className="text-slate-400 font-normal text-xs">(Requester)</span></p>
                        <p className="text-xs text-slate-500 mt-0.5">Initiated the approval workflow.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            <div className="h-12"></div>
          </div>
        </main>

        {/* Footer Actions */}
        <footer className="absolute bottom-0 left-0 right-0 bg-white dark:bg-[#1A2633] border-t border-slate-200 dark:border-[#2d3b4a] px-6 py-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-30">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="w-full md:w-1/3">
              <label className="sr-only" htmlFor="comment">Approval Comment</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-slate-400 text-[20px]">chat</span>
                </div>
                <input 
                  className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 dark:border-slate-600 rounded-lg leading-5 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary sm:text-sm" 
                  id="comment" 
                  placeholder="Add optional comments..." 
                  type="text"
                />
              </div>
            </div>
            <div className="flex w-full md:w-auto gap-3">
              <button 
                onClick={onBack}
                className="flex-1 md:flex-none px-4 py-2.5 border border-slate-300 dark:border-slate-600 rounded-lg text-slate-700 dark:text-slate-300 text-sm font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-[18px]">arrow_back</span>
                Back
              </button>
              <button className="flex-1 md:flex-none px-4 py-2.5 border border-slate-300 dark:border-slate-600 rounded-lg text-slate-700 dark:text-slate-300 text-sm font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center justify-center gap-2">
                <span className="material-symbols-outlined text-[18px]">edit</span>
                Req. Change
              </button>
              <button className="flex-1 md:flex-none px-4 py-2.5 border border-red-200 dark:border-red-900/50 rounded-lg text-red-600 dark:text-red-400 text-sm font-bold hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors flex items-center justify-center gap-2">
                <span className="material-symbols-outlined text-[18px]">close</span>
                Reject
              </button>
              <button className="flex-1 md:flex-none px-6 py-2.5 bg-primary hover:bg-blue-600 text-white rounded-lg text-sm font-bold shadow-sm shadow-blue-500/30 transition-all transform active:scale-95 flex items-center justify-center gap-2">
                <span className="material-symbols-outlined text-[18px]">check</span>
                Approve
              </button>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default VendorApprovalTask;
