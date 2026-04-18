import type { FarmerProfile, CallLog, KBEntry, EscalationCase, DashboardStats, SystemOverview } from '../types';

export const dashboardStats: DashboardStats = {
  total_calls_today: 247,
  ai_answered: 189,
  escalated_to_experts: 58,
  active_helpdesk_cases: 23,
};

export const systemOverview: SystemOverview = {
  ai_confidence_average: 87,
  average_response_time: 2.4,
  farmer_satisfaction_rate: 92,
  knowledge_base_entries: 1247,
};

export const farmerProfiles: FarmerProfile[] = [
  { farmer_id: 'F001', phone_number: '+251-911-234567', region: 'Oromia', zone: 'East Shewa', woreda: "Ada'a", last_interaction: '2026-01-19 09:45', total_calls: 12, primary_crops: ['Wheat', 'Teff'] },
  { farmer_id: 'F002', phone_number: '+251-922-345678', region: 'Amhara', zone: 'North Gondar', woreda: 'Dabat', last_interaction: '2026-01-19 08:30', total_calls: 8, primary_crops: ['Barley', 'Potato'] },
  { farmer_id: 'F003', phone_number: '+251-933-456789', region: 'SNNPR', zone: 'Hadiya', woreda: 'Lemo', last_interaction: '2026-01-18 16:20', total_calls: 5, primary_crops: ['Enset', 'Coffee'] },
  { farmer_id: 'F004', phone_number: '+251-944-567890', region: 'Tigray', zone: 'Central', woreda: 'Wukro', last_interaction: '2026-01-18 14:15', total_calls: 15, primary_crops: ['Wheat', 'Maize'] },
  { farmer_id: 'F005', phone_number: '+251-955-678901', region: 'Oromia', zone: 'West Shewa', woreda: 'Ambo', last_interaction: '2026-01-17 11:00', total_calls: 3, primary_crops: ['Teff'] },
];

export const callLogs: CallLog[] = [
  { id: 'CL001', time: '09:45', farmer_id: 'F001', question_summary: 'What is the best fertilizer for wheat during winter?', handler: 'AI', confidence_level: 92, date: '2026-01-19' },
  { id: 'CL002', time: '09:30', farmer_id: 'F012', question_summary: 'How to treat mastitis in dairy cows?', handler: 'Expert', confidence_level: 45, date: '2026-01-19' },
  { id: 'CL003', time: '09:15', farmer_id: 'F008', question_summary: 'Current market price for teff in Addis Ababa', handler: 'AI', confidence_level: 88, date: '2026-01-19' },
  { id: 'CL004', time: '08:55', farmer_id: 'F023', question_summary: 'Pest control methods for coffee plants', handler: 'AI', confidence_level: 91, date: '2026-01-19' },
  { id: 'CL005', time: '08:40', farmer_id: 'F005', question_summary: 'When is the right time to plant maize?', handler: 'AI', confidence_level: 95, date: '2026-01-19' },
  { id: 'CL006', time: '08:30', farmer_id: 'F002', question_summary: 'Symptoms of foot and mouth disease in cattle', handler: 'Expert', confidence_level: 52, date: '2026-01-19' },
  { id: 'CL007', time: '08:20', farmer_id: 'F019', question_summary: 'How much water does a tomato farm need daily?', handler: 'AI', confidence_level: 87, date: '2026-01-19' },
];

export const kbEntries: KBEntry[] = [
  { id: 'KB001', title: 'Wheat Fertilizer Application', category: 'Crop', content: 'Apply nitrogen-based fertilizer at 100kg/hectare during planting season...', created_at: '2026-01-10' },
  { id: 'KB002', title: 'Mastitis Prevention in Dairy Cows', category: 'Livestock', content: 'Regular udder cleaning and proper milking hygiene are essential...', created_at: '2026-01-08' },
  { id: 'KB003', title: 'Teff Market Prices - January 2026', category: 'Market', content: 'Current market price ranges from 45-52 Birr per kg in Addis Ababa...', created_at: '2026-01-15' },
];

export const escalationCases: EscalationCase[] = [
  { case_id: 'C001', farmer_id: 'F012', topic: 'Mastitis Treatment', status: 'Open', created_at: '2026-01-19 09:30', transcript: 'Farmer reported persistent mastitis symptoms despite cleaning protocol.', entities: ['mastitis', 'dairy cow', 'treatment'] },
  { case_id: 'C002', farmer_id: 'F002', topic: 'Foot and Mouth Disease', status: 'Open', created_at: '2026-01-19 08:30', transcript: 'Farmer observed blisters on cattle hooves and reduced feeding.', entities: ['foot and mouth', 'cattle', 'symptoms'] },
  { case_id: 'C003', farmer_id: 'F034', topic: 'Coffee Rust Management', status: 'Resolved', created_at: '2026-01-18 14:00', resolved_at: '2026-01-18 16:00', transcript: 'Farmer noticed yellow-orange spots on coffee leaves.', entities: ['coffee rust', 'fungicide', 'management'], da_response: 'Apply copper-based fungicide at 2ml/liter. Remove infected leaves.' },
];
