/*
  # Plant Disease Detection Database Schema

  1. New Tables
    - `plant_diseases`
      - `id` (uuid, primary key) - Unique identifier for each disease
      - `name` (text) - Name of the disease
      - `scientific_name` (text) - Scientific name of the disease
      - `description` (text) - Detailed description of the disease
      - `symptoms` (text[]) - Array of symptoms
      - `treatment` (text) - Treatment recommendations
      - `prevention` (text) - Prevention measures
      - `severity` (text) - Severity level (low, medium, high)
      - `affected_plants` (text[]) - Array of affected plant types
      - `image_url` (text) - Reference image URL
      - `created_at` (timestamptz) - Timestamp of creation

    - `detection_history`
      - `id` (uuid, primary key) - Unique identifier for each detection
      - `disease_id` (uuid, foreign key) - Reference to plant_diseases
      - `confidence` (numeric) - Detection confidence score
      - `detected_at` (timestamptz) - Timestamp of detection
      - `image_data` (text) - Base64 encoded image data (optional)

  2. Security
    - Enable RLS on both tables
    - Public read access to plant_diseases (educational data)
    - Public insert access to detection_history (for storing results)
*/

CREATE TABLE IF NOT EXISTS plant_diseases (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  scientific_name text,
  description text NOT NULL,
  symptoms text[] DEFAULT '{}',
  treatment text NOT NULL,
  prevention text NOT NULL,
  severity text DEFAULT 'medium' CHECK (severity IN ('low', 'medium', 'high')),
  affected_plants text[] DEFAULT '{}',
  image_url text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS detection_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  disease_id uuid REFERENCES plant_diseases(id),
  confidence numeric CHECK (confidence >= 0 AND confidence <= 100),
  detected_at timestamptz DEFAULT now(),
  image_data text
);

ALTER TABLE plant_diseases ENABLE ROW LEVEL SECURITY;
ALTER TABLE detection_history ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view plant diseases"
  ON plant_diseases FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Anyone can insert detection history"
  ON detection_history FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anyone can view detection history"
  ON detection_history FOR SELECT
  TO anon
  USING (true);

INSERT INTO plant_diseases (name, scientific_name, description, symptoms, treatment, prevention, severity, affected_plants) VALUES
('Tomato Early Blight', 'Alternaria solani', 'Early blight is a common fungal disease that affects tomato plants, causing dark spots with concentric rings on leaves.', ARRAY['Dark spots on lower leaves', 'Yellow halo around spots', 'Leaf wilting and dropping', 'Stem lesions'], 'Remove affected leaves immediately. Apply fungicide containing chlorothalonil or copper. Ensure proper plant spacing for air circulation.', 'Practice crop rotation. Water plants at soil level to keep leaves dry. Apply mulch to prevent soil splash. Remove plant debris regularly.', 'medium', ARRAY['Tomato', 'Potato', 'Eggplant']),

('Potato Late Blight', 'Phytophthora infestans', 'Late blight is a devastating disease that can quickly destroy entire potato crops. It thrives in cool, wet conditions.', ARRAY['Water-soaked spots on leaves', 'White fuzzy growth on leaf undersides', 'Brown patches on stems', 'Tuber rot'], 'Apply fungicides immediately upon detection. Remove and destroy infected plants. Avoid overhead watering during cool, humid weather.', 'Plant resistant varieties. Ensure good drainage. Space plants adequately. Monitor weather conditions and apply preventive fungicides when conditions favor disease.', 'high', ARRAY['Potato', 'Tomato']),

('Corn Common Rust', 'Puccinia sorghi', 'Common rust appears as small, circular to elongated brown pustules on both leaf surfaces. It is most severe when temperatures are moderate.', ARRAY['Orange-brown pustules on leaves', 'Pustules on both sides of leaves', 'Leaves turning yellow', 'Reduced plant vigor'], 'Apply fungicides if disease is severe. Plant resistant hybrids. Remove volunteer corn plants that may harbor the disease.', 'Use resistant corn varieties. Plant early to avoid peak rust season. Ensure adequate plant nutrition, especially nitrogen and potassium.', 'medium', ARRAY['Corn', 'Sweet Corn']),

('Grape Black Rot', 'Guignardia bidwellii', 'Black rot is a serious disease of grapes that affects leaves, shoots, and fruit. It can cause total crop loss if left unmanaged.', ARRAY['Reddish-brown spots on leaves', 'Black mummified berries', 'Fruit shriveling', 'Lesions on shoots'], 'Prune and destroy infected parts. Apply fungicides during susceptible stages. Remove mummified berries from vines and ground.', 'Prune vines for good air circulation. Remove fallen leaves and fruit. Apply dormant sprays. Use fungicides preventively during wet periods.', 'high', ARRAY['Grape', 'Vineyard crops']),

('Healthy Plant', 'N/A', 'This plant appears to be healthy with no visible signs of disease. Continue regular care and monitoring.', ARRAY['Vibrant green color', 'No spots or lesions', 'Strong growth', 'No wilting'], 'No treatment needed. Continue regular watering, fertilizing, and monitoring for any changes.', 'Maintain good cultural practices: proper watering, adequate nutrition, good air circulation, and regular inspection for early disease detection.', 'low', ARRAY['All plants']);