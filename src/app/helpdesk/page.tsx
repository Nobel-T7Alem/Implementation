"use client";

import { useState } from 'react';
import Badge from '@/components/ui/Badge';
import { escalationCases as initialCases } from '@/data/mockData';
import type { EscalationCase } from '@/types';

export default function Helpdesk() {
  const [cases] = useState<EscalationCase[]>(initialCases);
  const [selectedCase, setSelectedCase] = useState<EscalationCase | null>(null);

  const openCount = cases.filter(c => c.status === 'Open').length;
  const resolvedCount = cases.filter(c => c.status === 'Resolved').length;

  return (
    <div>
      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8 mt-8">
        <div className="bg-white rounded-xl border border-slate-200 p-8 flex flex-col justify-center shadow-sm">
          <p className="text-sm font-medium text-slate-500 mb-1">Open Cases</p>
          <p className="text-3xl font-medium text-slate-900">{openCount}</p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-8 flex flex-col justify-center shadow-sm">
          <p className="text-sm font-medium text-slate-500 mb-1">Resolved Cases</p>
          <p className="text-3xl font-medium text-slate-900">{resolvedCount}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Case list */}
        <div className="lg:col-span-6 xl:col-span-7">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-10 py-8 border-b border-slate-100">
              <h3 className="text-base font-medium text-slate-800">Case Queue</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-slate-100">
                    <th className="py-5 px-10 text-sm font-medium text-slate-500">Case ID</th>
                    <th className="py-5 px-10 text-sm font-medium text-slate-500">Farmer ID</th>
                    <th className="py-5 px-10 text-sm font-medium text-slate-500">Topic</th>
                    <th className="py-5 px-10 text-sm font-medium text-slate-500">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {cases.map(c => (
                    <tr key={c.case_id} 
                        onClick={() => setSelectedCase(c)}
                        className={`cursor-pointer transition-colors
                          ${selectedCase?.case_id === c.case_id ? 'bg-slate-50' : 'hover:bg-slate-50'}`}
                    >
                      <td className="py-5 px-10 text-sm font-medium text-slate-900">{c.case_id}</td>
                      <td className="py-5 px-10 text-sm text-slate-600">{c.farmer_id}</td>
                      <td className="py-5 px-10 text-sm text-slate-600 max-w-[200px] truncate">{c.topic}</td>
                      <td className="py-5 px-10">
                        <Badge label={c.status} variant={c.status === 'Open' ? 'warning' : 'success'} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Detail panel */}
        <div className="lg:col-span-6 xl:col-span-5">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden sticky top-8">
            {selectedCase ? (
              <div>
                <div className="px-10 py-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                  <div>
                    <h3 className="text-base font-medium text-slate-900">{selectedCase.case_id}</h3>
                    <p className="text-sm text-slate-500 mt-0.5">Farmer {selectedCase.farmer_id}</p>
                  </div>
                  <Badge label={selectedCase.status} variant={selectedCase.status === 'Open' ? 'warning' : 'success'} />
                </div>

                <div className="p-10 space-y-8">
                  <div>
                    <span className="block text-sm font-medium text-slate-500 mb-1">Topic</span>
                    <span className="text-sm font-medium text-slate-900">{selectedCase.topic}</span>
                  </div>

                  {selectedCase.transcript && (
                    <div>
                      <span className="block text-sm font-medium text-slate-500 mb-2">Transcript</span>
                      <div className="bg-slate-50 p-4 rounded-md border border-slate-200 text-sm text-slate-700 leading-relaxed">
                        {selectedCase.transcript}
                      </div>
                    </div>
                  )}

                  {selectedCase.entities && selectedCase.entities.length > 0 && (
                    <div>
                      <span className="block text-sm font-medium text-slate-500 mb-2">Extracted Entities</span>
                      <div className="flex flex-wrap gap-2">
                        {selectedCase.entities.map(e => <Badge key={e} label={e} variant="neutral" />)}
                      </div>
                    </div>
                  )}

                  <div className="pt-6 border-t border-slate-100">
                    {selectedCase.da_response ? (
                      <div>
                        <span className="block text-sm font-medium text-slate-500 mb-2">Resolution Provided</span>
                        <div className="bg-green-50 p-4 rounded-md border border-green-100 text-sm text-green-800 leading-relaxed">
                          {selectedCase.da_response}
                        </div>
                      </div>
                    ) : selectedCase.status === 'Open' ? (
                      <div>
                        <label htmlFor="da-response" className="block text-sm font-medium text-slate-700 mb-2">
                          Draft Resolution
                        </label>
                        <textarea id="da-response" rows={4} placeholder="Type resolution here..."
                          className="w-full p-3 rounded-md border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 resize-none" />
                        <button className="w-full mt-3 h-10 bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium rounded-md transition-colors">
                          Submit Resolution
                        </button>
                      </div>
                    ) : null}
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-16 text-center">
                <p className="text-sm font-medium text-slate-900 mb-1">No case selected</p>
                <p className="text-sm text-slate-500">Select a case from the queue to view details.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
