"use client";

import StatCard from '@/components/ui/StatCard';
import { dashboardStats, systemOverview } from '@/data/mockData';
import {
  Phone,
  Bot,
  AlertCircle,
  Headphones
} from 'lucide-react';

export default function Dashboard() {
  const stats = dashboardStats;
  const overview = systemOverview;

  const cards = [
    { 
      label: 'Total Calls Today', 
      value: stats.total_calls_today, 
      icon: <Phone size={20} />,
      bg: 'bg-blue-50',
      text: 'text-blue-500'
    },
    { 
      label: 'AI Answered', 
      value: stats.ai_answered, 
      icon: <Bot size={20} />,
      bg: 'bg-green-50',
      text: 'text-green-500'
    },
    { 
      label: 'Escalated to Experts', 
      value: stats.escalated_to_experts, 
      icon: <AlertCircle size={20} />,
      bg: 'bg-orange-50',
      text: 'text-orange-500'
    },
    { 
      label: 'Active Helpdesk Case', 
      value: stats.active_helpdesk_cases, 
      icon: <Headphones size={20} />,
      bg: 'bg-purple-50',
      text: 'text-purple-500'
    },
  ];

  return (
    <div className="space-y-8">
      {/* Top Stat Cards row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card) => (
          <StatCard
            key={card.label}
            label={card.label}
            value={card.value}
            icon={card.icon}
            iconBgColorClass={card.bg}
            iconTextColorClass={card.text}
          />
        ))}
      </div>

      {/* Main System Overview Table Card */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden mt-8">
        <div className="px-10 py-8 border-b border-slate-100">
          <h3 className="text-base font-medium text-slate-800">System Overview</h3>
        </div>
        
        <div className="px-10 pb-10 pt-2">
          <div className="divide-y divide-slate-100">
            
            <div className="flex items-center justify-between py-4">
              <span className="text-sm font-medium text-slate-600">AI Confidence Average</span>
              <span className="text-sm font-medium text-green-600">{overview.ai_confidence_average}%</span>
            </div>
            
            <div className="flex items-center justify-between py-4">
              <span className="text-sm font-medium text-slate-600">Average Response Time</span>
              <span className="text-sm font-medium text-blue-600">{overview.average_response_time}s</span>
            </div>
            
            <div className="flex items-center justify-between py-4">
              <span className="text-sm font-medium text-slate-600">Farmer Satisfaction Rate</span>
              <span className="text-sm font-medium text-green-600">{overview.farmer_satisfaction_rate}%</span>
            </div>
            
            <div className="flex items-center justify-between py-4">
              <span className="text-sm font-medium text-slate-600">Knowledge Base Entries</span>
              <span className="text-sm font-medium text-slate-900">{overview.knowledge_base_entries.toLocaleString()}</span>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
