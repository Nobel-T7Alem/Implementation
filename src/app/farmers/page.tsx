"use client";

import { useState } from 'react';
import { farmerProfiles } from '@/data/mockData';
import { X } from 'lucide-react';
import type { FarmerProfile } from '@/types';

export default function FarmerProfiles() {
  const [selectedFarmer, setSelectedFarmer] = useState<FarmerProfile | null>(null);

  return (
    <div>
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-10 py-8 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-base font-medium text-slate-800">Active Profiles</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="py-5 px-10 text-sm font-medium text-slate-500">Farmer ID</th>
                <th className="py-5 px-10 text-sm font-medium text-slate-500">Phone Number</th>
                <th className="py-5 px-10 text-sm font-medium text-slate-500">Region / Zone</th>
                <th className="py-5 px-10 text-sm font-medium text-slate-500">Woreda</th>
                <th className="py-5 px-10 text-sm font-medium text-slate-500">Last Interaction</th>
                <th className="py-5 px-10 text-sm font-medium text-slate-500 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {farmerProfiles.map((farmer) => (
                <tr key={farmer.farmer_id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-5 px-10 text-sm font-medium text-slate-900">{farmer.farmer_id}</td>
                  <td className="py-5 px-10 text-sm text-slate-600">{farmer.phone_number}</td>
                  <td className="py-5 px-10 text-sm text-slate-600">{farmer.region}, {farmer.zone}</td>
                  <td className="py-5 px-10 text-sm text-slate-600">{farmer.woreda}</td>
                  <td className="py-5 px-10 text-sm text-slate-600">{farmer.last_interaction}</td>
                  <td className="py-5 px-10 text-right">
                    <button
                      onClick={() => setSelectedFarmer(farmer)}
                      className="text-sm font-medium text-blue-600 hover:text-blue-700"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Profile Detail Modal */}
      {selectedFarmer && (
        <div className="fixed inset-0 bg-slate-900/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-lg w-full max-w-lg border border-slate-200 overflow-hidden animate-fade-in">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <h3 className="text-base font-medium text-slate-800">Profile Details</h3>
              <button
                onClick={() => setSelectedFarmer(null)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-medium text-xl">
                  {selectedFarmer.farmer_id.slice(-2)}
                </div>
                <div>
                  <h4 className="text-lg font-medium text-slate-900">{selectedFarmer.farmer_id}</h4>
                  <p className="text-sm text-slate-500">{selectedFarmer.phone_number}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-x-8 gap-y-4">
                <DetailRow label="Region" value={selectedFarmer.region} />
                <DetailRow label="Zone" value={selectedFarmer.zone} />
                <DetailRow label="Woreda" value={selectedFarmer.woreda} />
                <DetailRow label="Total Calls" value={String(selectedFarmer.total_calls || 'N/A')} />
                <DetailRow label="Last Interaction" value={selectedFarmer.last_interaction} />
              </div>

              <div>
                <span className="block text-sm font-medium text-slate-500 mb-1">Primary Crops</span>
                <span className="text-sm text-slate-900">{selectedFarmer.primary_crops?.join(', ') || 'N/A'}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <span className="block text-sm font-medium text-slate-500 mb-1">{label}</span>
      <span className="text-sm text-slate-900">{value}</span>
    </div>
  );
}
