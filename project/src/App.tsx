import { useState } from 'react';
import { ImageUpload } from './components/ImageUpload';
import { ResultsDisplay } from './components/ResultsDisplay';
import { detectDisease } from './services/diseaseDetection';
import { PlantDisease } from './lib/supabase';
import { Leaf, Loader2, BookOpen, Info } from 'lucide-react';

function App() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDetecting, setIsDetecting] = useState(false);
  const [result, setResult] = useState<{ disease: PlantDisease; confidence: number } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelect = (file: File, preview: string) => {
    setSelectedFile(file);
    setSelectedImage(preview);
    setResult(null);
    setError(null);
  };

  const handleClear = () => {
    setSelectedImage(null);
    setSelectedFile(null);
    setResult(null);
    setError(null);
  };

  const handleDetect = async () => {
    if (!selectedImage) return;

    setIsDetecting(true);
    setError(null);

    try {
      const response = await detectDisease(selectedImage);
      setResult({
        disease: response.disease,
        confidence: response.confidence,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to detect disease');
    } finally {
      setIsDetecting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-green-100">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-14 h-14 bg-green-600 rounded-full flex items-center justify-center">
              <Leaf className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-800">Plant Disease Detection</h1>
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Upload an image of a plant leaf to identify diseases and get treatment recommendations
          </p>
        </header>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-green-600" />
                Upload Leaf Image
              </h2>
              <ImageUpload
                onImageSelect={handleImageSelect}
                selectedImage={selectedImage}
                onClear={handleClear}
              />

              {selectedImage && !result && (
                <button
                  onClick={handleDetect}
                  disabled={isDetecting}
                  className="w-full mt-6 px-6 py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
                >
                  {isDetecting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Analyzing Image...
                    </>
                  ) : (
                    'Detect Disease'
                  )}
                </button>
              )}

              {error && (
                <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                  {error}
                </div>
              )}

              {result && (
                <button
                  onClick={handleClear}
                  className="w-full mt-6 px-6 py-3 bg-gray-600 text-white rounded-lg font-medium hover:bg-gray-700 transition-colors"
                >
                  Analyze Another Image
                </button>
              )}
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
                <Info className="w-5 h-5 text-blue-600" />
                How It Works
              </h3>
              <ol className="space-y-3 text-gray-600">
                <li className="flex gap-3">
                  <span className="font-semibold text-green-600 flex-shrink-0">1.</span>
                  <span>Take a clear photo of the plant leaf showing any symptoms</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-semibold text-green-600 flex-shrink-0">2.</span>
                  <span>Upload the image using the upload box above</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-semibold text-green-600 flex-shrink-0">3.</span>
                  <span>Click "Detect Disease" to analyze the image</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-semibold text-green-600 flex-shrink-0">4.</span>
                  <span>Review the results, symptoms, treatment, and prevention tips</span>
                </li>
              </ol>
            </div>
          </div>

          <div>
            {result ? (
              <ResultsDisplay disease={result.disease} confidence={result.confidence} />
            ) : (
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Supported Diseases</h3>
                <div className="space-y-4">
                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <h4 className="font-medium text-green-900 mb-1">Tomato Early Blight</h4>
                    <p className="text-sm text-green-700">Fungal disease causing dark spots with concentric rings</p>
                  </div>
                  <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                    <h4 className="font-medium text-orange-900 mb-1">Potato Late Blight</h4>
                    <p className="text-sm text-orange-700">Devastating disease with water-soaked leaf spots</p>
                  </div>
                  <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                    <h4 className="font-medium text-yellow-900 mb-1">Corn Common Rust</h4>
                    <p className="text-sm text-yellow-700">Orange-brown pustules on corn leaves</p>
                  </div>
                  <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                    <h4 className="font-medium text-red-900 mb-1">Grape Black Rot</h4>
                    <p className="text-sm text-red-700">Serious disease causing black mummified berries</p>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <h4 className="font-medium text-blue-900 mb-1">Healthy Plant</h4>
                    <p className="text-sm text-blue-700">No visible signs of disease detected</p>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600 leading-relaxed">
                    This system helps identify common plant diseases from leaf images. Early detection is crucial for effective treatment and preventing disease spread to other plants.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        <footer className="text-center text-gray-600 text-sm">
          <p>Educational project for plant disease detection and management</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
