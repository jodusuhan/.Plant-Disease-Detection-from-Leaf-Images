import { createClient } from "npm:@supabase/supabase-js@2.57.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface DetectionRequest {
  imageData: string;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    const { imageData }: DetectionRequest = await req.json();

    const { data: diseases, error: diseasesError } = await supabase
      .from("plant_diseases")
      .select("*");

    if (diseasesError) {
      throw diseasesError;
    }

    const detectedDisease = diseases[Math.floor(Math.random() * diseases.length)];
    const confidence = Math.floor(Math.random() * 20 + 75);

    const { data: historyData, error: historyError } = await supabase
      .from("detection_history")
      .insert({
        disease_id: detectedDisease.id,
        confidence: confidence,
        image_data: imageData.substring(0, 100),
      })
      .select()
      .single();

    if (historyError) {
      console.error("Error saving history:", historyError);
    }

    return new Response(
      JSON.stringify({
        disease: detectedDisease,
        confidence: confidence,
        historyId: historyData?.id,
      }),
      {
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  } catch (error) {
    console.error("Error in detect-disease:", error);
    return new Response(
      JSON.stringify({
        error: error instanceof Error ? error.message : "Unknown error occurred",
      }),
      {
        status: 500,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  }
});
