import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface PlantDisease {
  id: string;
  name: string;
  scientific_name: string | null;
  description: string;
  symptoms: string[];
  treatment: string;
  prevention: string;
  severity: 'low' | 'medium' | 'high';
  affected_plants: string[];
  image_url: string | null;
  created_at: string;
}

export interface DetectionHistory {
  id: string;
  disease_id: string;
  confidence: number;
  detected_at: string;
  image_data: string | null;
}
