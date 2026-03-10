
import React, { useState, useEffect } from 'react';

interface Props {
  rfqNumber: string;
  onBack: () => void;
}

interface QuoteRow {
  id: string;
  taskId: string;
  vendorName: string;
  vendorType: string;
  spec: string;
  type: string;
  validTill: string;
  currency: string;
  otc: string;
  rc: string;
  total: string;
  status: 'Quoted' | 'No-Bid' | 'Pending';
  flag?: string;
  noBidReason?: string;
}

const VendorSelectionTask: React.FC<Props> = ({ rfqNumber, onBack }) => {
  const [selectedAwards, setSelectedAwards] = useState<Record<string, string>>({
    'offer1': 'TASK-002',
    'offer2': 'TASK-004',
    'offer3': 'TASK-006',
    'offer4': 'TASK-007'
  });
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

  const handleAwardChange = (offerId: string, taskId: string) => {
    setSelectedAwards(prev => ({ ...prev, [offerId]: taskId }));
  };

  const renderQuoteTable = (offerId: string, rows: QuoteRow[], specLabel: string, typeLabel: string) => (
    <div className="w-full overflow-hidden rounded-lg border border-[#cfdbe7] dark:border-gray-700 bg-slate-50 dark:bg-[#1a2632]">
      <div className="overflow-x-auto custom-scrollbar">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 dark:bg-gray-800 border-b border-[#cfdbe7] dark:border-gray-700">
              <th className="px-4 py-3 text-[#4c739a] dark:text-gray-400 text-xs font-bold uppercase tracking-wider text-center whitespace-nowrap">Award</th>
              <th className="px-4 py-3 text-[#4c739a] dark:text-gray-400 text-xs font-bold uppercase tracking-wider whitespace-nowrap">Task ID</th>
              <th className="px-4 py-3 text-[#4c739a] dark:text-gray-400 text-xs font-bold uppercase tracking-wider whitespace-nowrap">{specLabel}</th>
              <th className="px-4 py-3 text-[#4c739a] dark:text-gray-400 text-xs font-bold uppercase tracking-wider whitespace-nowrap">{typeLabel}</th>
              <th className="px-4 py-3 text-[#4c739a] dark:text-gray-400 text-xs font-bold uppercase tracking-wider whitespace-nowrap">Vendor Name</th>
              <th className="px-4 py-3 text-[#4c739a] dark:text-gray-400 text-xs font-bold uppercase tracking-wider whitespace-nowrap">Vendor Type</th>
              <th className="px-4 py-3 text-[#4c739a] dark:text-gray-400 text-xs font-bold uppercase tracking-wider whitespace-nowrap">Valid Till</th>
              <th className="px-4 py-3 text-[#4c739a] dark:text-gray-400 text-xs font-bold uppercase tracking-wider whitespace-nowrap">Currency</th>
              <th className="px-4 py-3 text-[#4c739a] dark:text-gray-400 text-xs font-bold uppercase tracking-wider text-right whitespace-nowrap">OTC Cost</th>
              <th className="px-4 py-3 text-[#4c739a] dark:text-gray-400 text-xs font-bold uppercase tracking-wider text-right whitespace-nowrap">RC Cost</th>
              <th className="px-4 py-3 text-[#4c739a] dark:text-gray-400 text-xs font-bold uppercase tracking-wider text-right whitespace-nowrap">Total Cost</th>
              <th className="px-4 py-3 text-[#4c739a] dark:text-gray-400 text-xs font-bold uppercase tracking-wider text-center whitespace-nowrap">Status</th>
              <th className="px-4 py-3 text-[#4c739a] dark:text-gray-400 text-xs font-bold uppercase tracking-wider text-center whitespace-nowrap">Flags</th>
              <th className="px-4 py-3 text-[#4c739a] dark:text-gray-400 text-xs font-bold uppercase tracking-wider text-center whitespace-nowrap">No-Bid Reason</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#cfdbe7] dark:divide-gray-700">
            {rows.map((row) => {
              const isSelected = selectedAwards[offerId] === row.taskId;
              const isNoBid = row.status === 'No-Bid';
              return (
                <tr 
                  key={row.taskId} 
                  className={`${isSelected ? 'bg-primary/5 dark:bg-primary/10 border-l-4 border-l-primary' : 'bg-white dark:bg-[#1a2632]'} hover:bg-gray-50 dark:hover:bg-gray-800/40 transition-colors ${isNoBid ? 'text-gray-400 italic' : ''}`}
                >
                  <td className="px-4 py-4 text-center whitespace-nowrap">
                    <label className={`flex items-center justify-center ${isNoBid ? 'cursor-not-allowed opacity-30' : 'cursor-pointer'}`}>
                      <input 
                        type="radio" 
                        name={offerId} 
                        disabled={isNoBid}
                        checked={isSelected}
                        onChange={() => handleAwardChange(offerId, row.taskId)}
                        className="sr-only"
                      />
                      <span className={`material-symbols-outlined ${isSelected ? 'text-primary' : 'text-gray-300'}`} style={{ fontVariationSettings: isSelected ? "'FILL' 1" : "" }}>
                        {isSelected ? 'radio_button_checked' : 'radio_button_unchecked'}
                      </span>
                    </label>
                  </td>
                  <td className="px-4 py-4 text-sm font-mono whitespace-nowrap">
                    <a className={`${isNoBid ? 'text-gray-400' : 'text-primary'} hover:underline font-semibold`} href="#">{row.taskId}</a>
                  </td>
                  <td className="px-4 py-4 text-sm whitespace-nowrap">{row.spec}</td>
                  <td className="px-4 py-4 text-sm whitespace-nowrap">{row.type}</td>
                  <td className={`px-4 py-4 text-sm whitespace-nowrap ${isSelected ? 'font-bold text-[#0d141b] dark:text-white' : 'font-medium'}`}>{row.vendorName}</td>
                  <td className="px-4 py-4 text-sm whitespace-nowrap">{row.vendorType}</td>
                  <td className="px-4 py-4 text-sm whitespace-nowrap">{row.validTill}</td>
                  <td className="px-4 py-4 text-sm whitespace-nowrap">{row.currency}</td>
                  <td className="px-4 py-4 text-sm font-medium text-right whitespace-nowrap">{row.otc}</td>
                  <td className="px-4 py-4 text-sm font-medium text-right whitespace-nowrap">{row.rc}</td>
                  <td className={`px-4 py-4 text-sm text-right whitespace-nowrap ${isSelected ? 'font-bold text-primary' : 'font-medium text-gray-700 dark:text-gray-300'}`}>{row.total}</td>
                  <td className="px-4 py-4 text-center whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      row.status === 'Quoted' ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300' : 
                      row.status === 'No-Bid' ? 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400' : 
                      'bg-gray-100 text-gray-500'
                    }`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-center whitespace-nowrap">
                    {row.flag ? (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300">
                        {row.flag}
                      </span>
                    ) : '-'}
                  </td>
                  <td className="px-4 py-4 text-center whitespace-nowrap text-xs text-gray-400">
                    {row.noBidReason || '-'}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );

  const offer1Rows: QuoteRow[] = [
    { id: '1', taskId: 'TASK-001', spec: '1 Gbps', type: 'Fiber', vendorName: 'Global Net Corp', vendorType: 'Approved', validTill: 'Nov 30, 2023', currency: 'USD', otc: '$500.00', rc: '$100.00/mo', total: '$1,700.00', status: 'Quoted' },
    { id: '2', taskId: 'TASK-002', spec: '1 Gbps', type: 'Fiber', vendorName: 'Local Connect', vendorType: 'Preferred', validTill: 'Dec 15, 2023', currency: 'USD', otc: '$0.00', rc: '$120.00/mo', total: '$1,440.00', status: 'Quoted', flag: 'Re-quote' },
    { id: '3', taskId: 'TASK-003', spec: '500 Mbps', type: 'Wireless', vendorName: 'Tech Stream', vendorType: 'Approved', validTill: 'Nov 30, 2023', currency: 'USD', otc: '$200.00', rc: '$90.00/mo', total: '$1,280.00', status: 'Quoted' },
    { id: '4', taskId: 'TASK-008', spec: '-', type: '-', vendorName: 'Speedy Networks', vendorType: 'Others', validTill: '-', currency: 'USD', otc: '-', rc: '-', total: '-', status: 'No-Bid', noBidReason: 'Insufficient Coverage' }
  ];

  const offer2Rows: QuoteRow[] = [
    { id: '5', taskId: 'TASK-004', spec: 'Edge-500', type: 'Gold (24x7)', vendorName: 'Local Connect', vendorType: 'Preferred', validTill: 'Dec 15, 2023', currency: 'USD', otc: '$800.00', rc: '$50.00/mo', total: '$1,400.00', status: 'Quoted' },
    { id: '6', taskId: 'TASK-005', spec: 'Edge-300', type: 'Silver (8x5)', vendorName: 'Tech Solutions', vendorType: 'Approved', validTill: 'Nov 30, 2023', currency: 'USD', otc: '$750.00', rc: '$55.00/mo', total: '$1,410.00', status: 'Quoted' }
  ];

  const nonSiteRows: QuoteRow[] = [
    { id: '7', taskId: 'TASK-006', spec: 'Enterprise SaaS', type: '12 Months', vendorName: 'Cloud Service Inc', vendorType: 'Preferred', validTill: 'Dec 01, 2023', currency: 'USD', otc: '$0.00', rc: '$10.00/user', total: '$6,000.00', status: 'Quoted' }
  ];

  const nonSiteRows2: QuoteRow[] = [
    { id: '8', taskId: 'TASK-007', spec: 'Consultancy', type: 'Fixed Fee', vendorName: 'ProConsult Asia', vendorType: 'Approved', validTill: 'Dec 10, 2023', currency: 'SGD', otc: 'S$4,500.00', rc: 'S$0.00', total: 'S$4,500.00', status: 'Quoted' },
    { id: '9', taskId: 'TASK-009', spec: 'Consultancy', type: 'Hourly', vendorName: 'Expert Group', vendorType: 'Preferred', validTill: 'Dec 05, 2023', currency: 'SGD', otc: 'S$5,200.00', rc: 'S$0.00', total: 'S$5,200.00', status: 'Quoted' }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#f6f7f8] dark:bg-[#101922]">
      <main className="flex-1 overflow-y-auto pb-28">
        <div className="max-w-[1400px] mx-auto px-6 py-8 flex flex-col gap-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-[#0d141b] dark:text-white tracking-tight">Vendor Selection</h1>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                Compare vendor offers, analyze costs, and award business at the site or offer level.
              </p>
            </div>
            {/* Fullscreen Toggle */}
            <button 
              onClick={toggleFullscreen}
              className="p-2.5 rounded-xl bg-white dark:bg-[#1a2632] border border-slate-200 dark:border-gray-700 text-slate-500 hover:text-primary transition-all shadow-sm flex items-center gap-2 text-sm font-bold"
              title="Toggle Fullscreen"
            >
              <span className="material-symbols-outlined text-[20px]">
                {isFullscreen ? 'fullscreen_exit' : 'fullscreen'}
              </span>
              Full View
            </button>
          </div>

          {/* Stepper */}
          <div className="bg-white dark:bg-[#1a2632] rounded-lg border border-[#cfdbe7] dark:border-gray-700 shadow-sm p-4">
            <div className="flex items-center justify-between w-full px-4 overflow-x-auto custom-scrollbar">
              <div className="flex items-center gap-3 shrink-0">
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-400">
                  <span className="material-symbols-outlined text-[20px]">check</span>
                </div>
                <span className="text-sm font-medium text-gray-900 dark:text-gray-100 whitespace-nowrap">RFQ Processing</span>
              </div>
              <div className="h-[2px] flex-1 mx-4 bg-primary min-w-[30px]"></div>
              <div className="flex items-center gap-3 shrink-0">
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-white shadow-md shadow-primary/30">
                  <span className="text-sm font-bold">2</span>
                </div>
                <span className="text-sm font-bold text-primary whitespace-nowrap">Vendor Selection</span>
              </div>
              <div className="h-[2px] flex-1 mx-4 bg-gray-200 dark:bg-gray-700 min-w-[30px]"></div>
              <div className="flex items-center gap-3 shrink-0 opacity-50">
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-500 border border-gray-300 dark:border-gray-600">
                  <span className="text-sm font-medium">3</span>
                </div>
                <span className="text-sm font-medium text-gray-500 whitespace-nowrap">Vendor Approval</span>
              </div>
              <div className="h-[2px] flex-1 mx-4 bg-gray-200 dark:bg-gray-700 min-w-[30px]"></div>
              <div className="flex items-center gap-3 shrink-0 opacity-50">
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-500 border border-gray-300 dark:border-gray-600">
                  <span className="text-sm font-medium">4</span>
                </div>
                <span className="text-sm font-medium text-gray-500 whitespace-nowrap">Submitted</span>
              </div>
            </div>
          </div>

          {/* RFQ Header */}
          <section className="bg-[#f0f4f8] dark:bg-[#151f28] rounded-lg border border-[#cfdbe7] dark:border-gray-700 shadow-sm p-5">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="md:col-span-1 border-r border-gray-200 dark:border-gray-700 pr-4">
                <p className="text-[#4c739a] dark:text-gray-400 text-xs uppercase font-semibold tracking-wide mb-1">RFQ Number</p>
                <p className="text-[#0d141b] dark:text-white text-base font-bold font-mono">{rfqNumber}</p>
              </div>
              <div className="md:col-span-1 border-r border-gray-200 dark:border-gray-700 pr-4">
                <p className="text-[#4c739a] dark:text-gray-400 text-xs uppercase font-semibold tracking-wide mb-1">Created By</p>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xs font-bold">JD</div>
                  <p className="text-[#0d141b] dark:text-white text-sm font-medium">John Doe</p>
                </div>
              </div>
              <div className="md:col-span-1 border-r border-gray-200 dark:border-gray-700 pr-4">
                <p className="text-[#4c739a] dark:text-gray-400 text-xs uppercase font-semibold tracking-wide mb-1">Created Date</p>
                <p className="text-[#0d141b] dark:text-white text-sm font-medium">Oct 24, 2023</p>
              </div>
              <div className="md:col-span-1 flex items-center justify-end">
                <a className="text-primary text-sm font-semibold hover:underline flex items-center gap-1" href="#">
                  View Full RFQ 
                  <span className="material-symbols-outlined text-[16px]">open_in_new</span>
                </a>
              </div>
            </div>
          </section>

          {/* Site 1 Section */}
          <details className="group bg-white dark:bg-[#1a2632] rounded-xl border border-[#cfdbe7] dark:border-gray-700 shadow-sm overflow-hidden" open>
            <summary className="flex cursor-pointer items-center justify-between gap-4 px-6 py-4 bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors select-none">
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 p-2 rounded-lg text-primary">
                  <span className="material-symbols-outlined">apartment</span>
                </div>
                <div className="flex flex-col">
                  <p className="text-[#0d141b] dark:text-white text-base font-bold leading-tight">Site: Shanghai Branch</p>
                  <p className="text-[#4c739a] dark:text-gray-400 text-sm font-normal">123 Nanjing Road, Shanghai, China</p>
                </div>
              </div>
              <div className="flex items-center gap-6 ml-auto">
                <div className="text-[#4c739a] dark:text-gray-400 group-open:rotate-180 transition-transform duration-300 flex items-center">
                  <span className="material-symbols-outlined">expand_more</span>
                </div>
              </div>
            </summary>
            
            <div className="p-6 flex flex-col gap-10 border-t border-[#cfdbe7] dark:border-gray-700">
              {/* Site 1 - Offer 1 */}
              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap items-end justify-between gap-4 pb-2 border-b border-dashed border-gray-200 dark:border-gray-700">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-3">
                      <h3 className="text-lg font-bold text-[#0d141b] dark:text-white">Premium Internet Access - Dedicated Fiber</h3>
                      <div className="flex gap-2">
                        <span className="bg-blue-100 dark:bg-blue-900 text-primary dark:text-blue-200 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">Qty: 1</span>
                        <span className="bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider border border-amber-200/50">Terms: 36 Months</span>
                      </div>
                    </div>
                  </div>
                </div>
                {renderQuoteTable('offer1', offer1Rows, 'Bandwidth', 'Access Type')}
                
                {/* Offer 1 Justification Section */}
                <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                    {/* Left Side: Inputs */}
                    <div className="md:col-span-8 space-y-4">
                      {/* Metrics Row */}
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <label className="block text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase mb-1 tracking-widest">Initial (SGD)</label>
                          <div className="px-3 py-2 bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-lg text-sm font-semibold text-gray-600">S$1,700.00</div>
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase mb-1 tracking-widest">Final (SGD)</label>
                          <div className="px-3 py-2 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg text-sm font-bold text-gray-900 dark:text-white">S$1,440.00</div>
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase mb-1 tracking-widest">Savings</label>
                          <div className="px-3 py-2 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg text-sm font-bold text-green-700 dark:text-green-400">-S$260.00</div>
                        </div>
                      </div>
                      
                      {/* Reason Selection */}
                      <div>
                        <label className="block text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase mb-1 tracking-widest">Reason for Selection <span className="text-rose-500">*</span></label>
                        <select className="w-full bg-white dark:bg-[#1a2632] border border-gray-300 dark:border-gray-600 rounded-lg text-sm text-[#0d141b] dark:text-white px-3 py-2 focus:ring-1 focus:ring-primary outline-none">
                          <option>Lowest Price</option>
                          <option>Best Technical Solution</option>
                          <option>Vendor Reputation</option>
                          <option>Existing Supplier</option>
                        </select>
                      </div>

                      {/* Other Comments */}
                      <div>
                        <label className="block text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase mb-1 tracking-widest">Other Comments</label>
                        <textarea className="w-full bg-white dark:bg-[#1a2632] border border-gray-300 dark:border-gray-600 rounded-lg text-sm p-3 focus:ring-1 focus:ring-primary outline-none" rows={3} placeholder="Provide additional context or justification for this award..."></textarea>
                      </div>
                    </div>

                    {/* Right Side: Attachments */}
                    <div className="md:col-span-4 flex flex-col h-full">
                      <label className="block text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase mb-1 tracking-widest">Attachments</label>
                      <div className="flex-1 flex flex-col items-center justify-center w-full border-2 border-gray-200 dark:border-gray-700 border-dashed rounded-xl bg-gray-50/50 dark:bg-gray-800/30 hover:bg-gray-100 dark:hover:bg-gray-800/50 cursor-pointer group transition-all min-h-[160px]">
                        <span className="material-symbols-outlined text-4xl text-gray-300 dark:text-gray-600 group-hover:text-primary transition-colors">cloud_upload</span>
                        <p className="text-[11px] font-bold text-gray-400 dark:text-gray-500 mt-2 uppercase">Drop files here or click</p>
                        <p className="text-[10px] text-gray-400 mt-1 italic">PDF, XLS, PNG (Max 10MB)</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Site 1 - Offer 2 */}
              <div className="flex flex-col gap-4 pt-8 border-t border-gray-100 dark:border-gray-800">
                <div className="flex flex-wrap items-end justify-between gap-4 pb-2 border-b border-dashed border-gray-200 dark:border-gray-700">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-3">
                      <h3 className="text-lg font-bold text-[#0d141b] dark:text-white">SD-WAN Edge Device</h3>
                      <div className="flex gap-2">
                        <span className="bg-blue-100 dark:bg-blue-900 text-primary dark:text-blue-200 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">Qty: 1</span>
                        <span className="bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider border border-amber-200/50">Terms: 36 Months</span>
                      </div>
                    </div>
                  </div>
                </div>
                {renderQuoteTable('offer2', offer2Rows, 'Model', 'Support Level')}

                <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                    <div className="md:col-span-8 space-y-4">
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <label className="block text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase mb-1 tracking-widest">Initial (SGD)</label>
                          <div className="px-3 py-2 bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-lg text-sm font-semibold text-gray-600">S$1,410.00</div>
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase mb-1 tracking-widest">Final (SGD)</label>
                          <div className="px-3 py-2 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg text-sm font-bold text-gray-900 dark:text-white">S$1,400.00</div>
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase mb-1 tracking-widest">Savings</label>
                          <div className="px-3 py-2 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg text-sm font-bold text-green-700 dark:text-green-400">-S$10.00</div>
                        </div>
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase mb-1 tracking-widest">Reason for Selection</label>
                        <select className="w-full bg-white dark:bg-[#1a2632] border border-gray-300 dark:border-gray-600 rounded-lg text-sm px-3 py-2 focus:ring-1 focus:ring-primary outline-none">
                          <option>Preferred Technical Partner</option>
                          <option>Lowest RC</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase mb-1 tracking-widest">Other Comments</label>
                        <textarea className="w-full bg-white dark:bg-[#1a2632] border border-gray-300 dark:border-gray-600 rounded-lg text-sm p-3 focus:ring-1 focus:ring-primary outline-none" rows={2} placeholder="Add comments..."></textarea>
                      </div>
                    </div>
                    <div className="md:col-span-4">
                      <label className="block text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase mb-1 tracking-widest">Attachments</label>
                      <div className="flex flex-col items-center justify-center w-full h-[140px] border-2 border-gray-200 dark:border-gray-700 border-dashed rounded-xl bg-gray-50/50 dark:bg-gray-800/30 hover:bg-gray-100 transition-all cursor-pointer group">
                        <span className="material-symbols-outlined text-3xl text-gray-300 group-hover:text-primary">upload_file</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </details>

          {/* Non-site Items Section */}
          <details className="group bg-white dark:bg-[#1a2632] rounded-xl border border-[#cfdbe7] dark:border-gray-700 shadow-sm overflow-hidden" open>
            <summary className="flex cursor-pointer items-center justify-between gap-4 px-6 py-4 bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors select-none">
              <div className="flex items-center gap-3">
                <div className="bg-gray-200 dark:bg-gray-700 p-2 rounded-lg text-gray-500 dark:text-gray-300">
                  <span className="material-symbols-outlined">domain_disabled</span>
                </div>
                <div className="flex flex-col">
                  <p className="text-[#0d141b] dark:text-white text-base font-bold leading-tight">Non-site Items</p>
                  <p className="text-[#4c739a] dark:text-gray-400 text-sm font-normal">Global Licenses & Services</p>
                </div>
              </div>
              <div className="flex items-center gap-6 ml-auto">
                <div className="text-[#4c739a] dark:text-gray-400 group-open:rotate-180 transition-transform duration-300 flex items-center">
                  <span className="material-symbols-outlined">expand_more</span>
                </div>
              </div>
            </summary>
            
            <div className="p-6 flex flex-col gap-10 border-t border-[#cfdbe7] dark:border-gray-700">
              {/* Non-site - Item 1 */}
              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap items-end justify-between gap-4 pb-2 border-b border-dashed border-gray-200 dark:border-gray-700">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-3">
                      <h3 className="text-lg font-bold text-[#0d141b] dark:text-white">Cloud Connect License</h3>
                      <div className="flex gap-2">
                        <span className="bg-blue-100 dark:bg-blue-900 text-primary dark:text-blue-200 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">Qty: 50</span>
                        <span className="bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider border border-amber-200/50">Terms: 12 Months</span>
                      </div>
                    </div>
                  </div>
                </div>
                {renderQuoteTable('offer3', nonSiteRows, 'License Type', 'Duration')}
                
                <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                    <div className="md:col-span-8 space-y-4">
                      {/* Metrics Row Added Back */}
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <label className="block text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase mb-1 tracking-widest">Initial (SGD)</label>
                          <div className="px-3 py-2 bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-lg text-sm font-semibold text-gray-600">S$6,000.00</div>
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase mb-1 tracking-widest">Final (SGD)</label>
                          <div className="px-3 py-2 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg text-sm font-bold text-gray-900 dark:text-white">S$6,000.00</div>
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase mb-1 tracking-widest">Savings</label>
                          <div className="px-3 py-2 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg text-sm font-bold text-green-700 dark:text-green-400">S$0.00</div>
                        </div>
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase mb-1 tracking-widest">Reason for Selection</label>
                        <select className="w-full bg-white dark:bg-[#1a2632] border border-gray-300 dark:border-gray-600 rounded-lg text-sm px-3 py-2 focus:ring-1 focus:ring-primary outline-none">
                          <option>Standard Corporate License</option>
                          <option>Required for Connectivity</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase mb-1 tracking-widest">Other Comments</label>
                        <textarea className="w-full bg-white dark:bg-[#1a2632] border border-gray-300 dark:border-gray-600 rounded-lg text-sm p-3 focus:ring-1 focus:ring-primary outline-none" rows={3} placeholder="Final remarks for non-site items..."></textarea>
                      </div>
                    </div>
                    <div className="md:col-span-4 flex flex-col">
                      <label className="block text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase mb-1 tracking-widest">Attachments</label>
                      <div className="flex-1 flex flex-col items-center justify-center w-full border-2 border-gray-200 dark:border-gray-700 border-dashed rounded-xl bg-gray-50/50 dark:bg-gray-800/30 hover:bg-gray-100 cursor-pointer group transition-all min-h-[140px]">
                        <span className="material-symbols-outlined text-4xl text-gray-300 dark:text-gray-600 group-hover:text-primary">upload_file</span>
                        <p className="text-[11px] font-bold text-gray-400 mt-2 uppercase">Upload comparison sheet</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Non-site - Item 2 Added */}
              <div className="flex flex-col gap-4 pt-8 border-t border-gray-100 dark:border-gray-800">
                <div className="flex flex-wrap items-end justify-between gap-4 pb-2 border-b border-dashed border-gray-200 dark:border-gray-700">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-3">
                      <h3 className="text-lg font-bold text-[#0d141b] dark:text-white">Professional Services - Onsite Installation</h3>
                      <div className="flex gap-2">
                        <span className="bg-blue-100 dark:bg-blue-900 text-primary dark:text-blue-200 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">Qty: 1</span>
                        <span className="bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider border border-amber-200/50">Terms: Ad-hoc</span>
                      </div>
                    </div>
                  </div>
                </div>
                {renderQuoteTable('offer4', nonSiteRows2, 'Service Level', 'Duration')}
                
                <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                    <div className="md:col-span-8 space-y-4">
                      {/* Metrics Row for Item 2 */}
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <label className="block text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase mb-1 tracking-widest">Initial (SGD)</label>
                          <div className="px-3 py-2 bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-lg text-sm font-semibold text-gray-600">S$5,200.00</div>
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase mb-1 tracking-widest">Final (SGD)</label>
                          <div className="px-3 py-2 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg text-sm font-bold text-gray-900 dark:text-white">S$4,500.00</div>
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase mb-1 tracking-widest">Savings</label>
                          <div className="px-3 py-2 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg text-sm font-bold text-green-700 dark:text-green-400">-S$700.00</div>
                        </div>
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase mb-1 tracking-widest">Reason for Selection</label>
                        <select className="w-full bg-white dark:bg-[#1a2632] border border-gray-300 dark:border-gray-600 rounded-lg text-sm px-3 py-2 focus:ring-1 focus:ring-primary outline-none">
                          <option>Best Technical Resource</option>
                          <option>Local Expertise</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase mb-1 tracking-widest">Other Comments</label>
                        <textarea className="w-full bg-white dark:bg-[#1a2632] border border-gray-300 dark:border-gray-600 rounded-lg text-sm p-3 focus:ring-1 focus:ring-primary outline-none" rows={3} placeholder="Additional justification for professional services..."></textarea>
                      </div>
                    </div>
                    <div className="md:col-span-4 flex flex-col">
                      <label className="block text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase mb-1 tracking-widest">Attachments</label>
                      <div className="flex-1 flex flex-col items-center justify-center w-full border-2 border-gray-200 dark:border-gray-700 border-dashed rounded-xl bg-gray-50/50 dark:bg-gray-800/30 hover:bg-gray-100 cursor-pointer group transition-all min-h-[160px]">
                        <span className="material-symbols-outlined text-4xl text-gray-300 dark:text-gray-600 group-hover:text-primary">upload_file</span>
                        <p className="text-[11px] font-bold text-gray-400 mt-2 uppercase">Drop SOW or Plan</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </details>
        </div>
      </main>

      <footer className="fixed bottom-0 w-full bg-white dark:bg-[#1a2632] border-t border-gray-200 dark:border-gray-700 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-40">
        <div className="max-w-[1400px] mx-auto px-6 py-4 flex items-center justify-between">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 px-6 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">arrow_back</span>
            Back to Hub
          </button>
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 px-8 py-2.5 rounded-lg bg-primary text-white font-bold hover:bg-primary/90 transition-shadow shadow-lg shadow-primary/20">
              Submit Selection for Approval
              <span className="material-symbols-outlined text-[20px]">send</span>
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default VendorSelectionTask;
