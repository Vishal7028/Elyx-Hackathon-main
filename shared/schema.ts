import { z } from "zod";

// Health data schemas based on the provided JSON
export const memberProfileSchema = z.object({
  name: z.string(),
  dob: z.string(),
  residence: z.string(),
  chronic_condition: z.string().optional(),
  goals: z.array(z.object({
    goal: z.string(),
    target_date: z.string().optional(),
    start: z.string().optional(),
  })),
});

export const travelWindowSchema = z.object({
  start: z.string(),
  end: z.string(),
  city: z.string(),
});

export const messageSchema = z.object({
  id: z.string(),
  timestamp: z.string(),
  channel: z.string(),
  sender: z.string(),
  sender_role: z.string(),
  message: z.string(),
  pillar_tags: z.array(z.string()),
  related_decisions: z.array(z.string()),
  member_initiated: z.boolean(),
});

export const monthlySignalsSchema = z.object({
  month: z.string(),
  hrv_median_ms: z.number(),
  sleep_score_avg: z.number(),
  apoB_mg_dL: z.number(),
});

export const monthlyMetricsSchema = z.object({
  month: z.string(),
  adherence_percent: z.number(),
  planned_days: z.number(),
  total_exercise_minutes: z.number(),
  doctor_hours: z.number(),
  coach_hours: z.number(),
  tests_performed: z.number(),
});

export const healthJourneySchema = z.object({
  member_profile: memberProfileSchema,
  period_start: z.string(),
  period_end: z.string(),
  travel_windows: z.array(travelWindowSchema),
  messages: z.array(messageSchema),
  monthly_signals: z.array(monthlySignalsSchema),
  monthly_metrics: z.array(monthlyMetricsSchema),
  notes: z.object({
    timezone: z.string(),
    conversation_style: z.string(),
    constraints_modeled: z.array(z.string()),
  }).optional(),
});

export type MemberProfile = z.infer<typeof memberProfileSchema>;
export type TravelWindow = z.infer<typeof travelWindowSchema>;
export type Message = z.infer<typeof messageSchema>;
export type MonthlySignals = z.infer<typeof monthlySignalsSchema>;
export type MonthlyMetrics = z.infer<typeof monthlyMetricsSchema>;
export type HealthJourney = z.infer<typeof healthJourneySchema>;

// Additional types for the app
export type PillarTag = 'Autonomic' | 'Sleep' | 'Nutrition' | 'Cardio' | 'Metabolic' | 'Movement' | 'Program' | 'Logistics';

export type AIStatus = 'loading' | 'ready' | 'error';

export type ChatMessage = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
};
