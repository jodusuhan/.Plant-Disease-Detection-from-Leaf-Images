import { PlantDisease } from '../lib/supabase';

interface DetectionResponse {
  disease: PlantDisease;
  confidence: number;
  historyId: string;
}

export async function detectDisease(imageData: string): Promise<DetectionResponse> {
  const apiUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/detect-disease`;

  const headers = {
    'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
    'Content-Type': 'application/json',
  };

  const response = await fetch(apiUrl, {
    method: 'POST',
    headers,
    body: JSON.stringify({ imageData }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to detect disease');
  }

  return await response.json();
}
