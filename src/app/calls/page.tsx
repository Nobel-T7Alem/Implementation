"use client";

import { useState } from 'react';
import Badge from '@/components/ui/Badge';
import ConfidenceBar from '@/components/ui/ConfidenceBar';
import { callLogs } from '@/data/mockData';

export default function CallLogs() {
  const [dateFilter, setDateFilter] = useState('2026-01-19');
  const filtered = callLogs.filter((log) => log.date === dateFilter);

  return (
    <div>
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden mt-8">
        
        <div className="px-10 py-8 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-base font-medium text-slate-800">Recent Interactions</h3>
          
          <div className="flex items-center gap-2">
            <label htmlFor="date-filter" className="text-sm font-medium text-slate-500">Date:</label>
            <input
              id="date-filter"
              type="date"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="px-3 py-1.5 rounded-md border border-slate-200 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="py-5 px-10 text-sm font-medium text-slate-500">Time</th>
                <th className="py-5 px-10 text-sm font-medium text-slate-500">Farmer ID</th>
                <th className="py-5 px-10 text-sm font-medium text-slate-500">Query Summary</th>
                <th className="py-5 px-10 text-sm font-medium text-slate-500">Handler</th>
                <th className="py-5 px-10 text-sm font-medium text-slate-500">AI Confidence</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.length > 0 ? (
                filtered.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-5 px-10 text-sm font-medium text-slate-900">{log.time}</td>
                    <td className="py-5 px-10 text-sm font-medium text-slate-900">{log.farmer_id}</td>
                    <td className="py-5 px-10 text-sm text-slate-600 max-w-sm truncate">{log.question_summary}</td>
                    <td className="py-5 px-10">
                      <Badge label={log.handler} variant={log.handler === 'AI' ? 'success' : 'warning'} />
                    </td>
                    <td className="py-5 px-10 w-48">
                      <ConfidenceBar value={log.confidence_level} />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="py-16 text-center">
                    <p className="text-sm font-medium text-slate-900">No calls found for this date.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}
