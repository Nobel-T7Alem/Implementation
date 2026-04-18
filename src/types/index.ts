export interface FarmerProfile {
  farmer_id: string;
  phone_number: string;
  region: string;
  zone: string;
  woreda: string;
  last_interaction: string;
  registration_date?: string;
  total_calls?: number;
  primary_crops?: string[];
}

export interface CallLog {
  id: string;
  time: string;
  farmer_id: string;
  question_summary: string;
  handler: 'AI' | 'Expert';
  confidence_level: number;
  date: string;
  response_summary?: string;
  duration_seconds?: number;
}

export interface KBEntry {
  id: string;
  title: string;
  category: string;
  content: string;
  created_at?: string;
  updated_at?: string;
}

export interface EscalationCase {
  case_id: string;
  farmer_id: string;
  topic: string;
  status: 'Open' | 'Resolved';
  created_at?: string;
  resolved_at?: string;
  transcript?: string;
  entities?: string[];
  da_response?: string;
}

export interface DashboardStats {
  total_calls_today: number;
  ai_answered: number;
  escalated_to_experts: number;
  active_helpdesk_cases: number;
}

export interface SystemOverview {
  ai_confidence_average: number;
  average_response_time: number;
  farmer_satisfaction_rate: number;
  knowledge_base_entries: number;
}
