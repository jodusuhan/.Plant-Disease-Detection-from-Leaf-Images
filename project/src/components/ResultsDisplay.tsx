import { AlertCircle, CheckCircle, Info, Leaf, Shield, Sparkles } from 'lucide-react';
import { PlantDisease } from '../lib/supabase';

interface ResultsDisplayProps {
  disease: PlantDisease;
  confidence: number;
}

export function ResultsDisplay({ disease, confidence }: ResultsDisplayProps) {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high':
        return 'text-red-600 bg-red-50 border-red-200';
      case 'medium':
        return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'low':
        return 'text-green-600 bg-green-50 border-green-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'high':
        return <AlertCircle className="w-5 h-5" />;
      case 'medium':
        return <Info className="w-5 h-5" />;
      case 'low':
        return <CheckCircle className="w-5 h-5" />;
      default:
        return <Info className="w-5 h-5" />;
    }
  };

  const isHealthy = disease.name === 'Healthy Plant';

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 space-y-6">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <Leaf className={`w-6 h-6 ${isHealthy ? 'text-green-600' : 'text-orange-600'}`} />
            <h2 className="text-2xl font-bold text-gray-800">{disease.name}</h2>
          </div>
          {disease.scientific_name && (
            <p className="text-sm text-gray-500 italic ml-9">{disease.scientific_name}</p>
          )}
        </div>

        <div className="text-right">
          <div className="text-sm text-gray-500 mb-1">Confidence</div>
          <div className="text-2xl font-bold text-green-600">{confidence}%</div>
        </div>
      </div>

      <div className={`flex items-center gap-2 px-4 py-3 rounded-lg border ${getSeverityColor(disease.severity)}`}>
        {getSeverityIcon(disease.severity)}
        <span className="font-medium">Severity: {disease.severity.toUpperCase()}</span>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-800 mb-2">Description</h3>
        <p className="text-gray-600 leading-relaxed">{disease.description}</p>
      </div>

      {disease.symptoms.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-orange-500" />
            Symptoms
          </h3>
          <ul className="space-y-2">
            {disease.symptoms.map((symptom, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="text-orange-500 mt-1">•</span>
                <span className="text-gray-600">{symptom}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
          <h3 className="text-lg font-semibold text-blue-900 mb-2 flex items-center gap-2">
            <AlertCircle className="w-5 h-5" />
            Treatment
          </h3>
          <p className="text-blue-800 text-sm leading-relaxed">{disease.treatment}</p>
        </div>

        <div className="bg-green-50 rounded-lg p-4 border border-green-200">
          <h3 className="text-lg font-semibold text-green-900 mb-2 flex items-center gap-2">
            <Shield className="w-5 h-5" />
            Prevention
          </h3>
          <p className="text-green-800 text-sm leading-relaxed">{disease.prevention}</p>
        </div>
      </div>

      {disease.affected_plants.length > 0 && (
        <div>
          <h3 className="text-sm font-medium text-gray-600 mb-2">Affected Plants:</h3>
          <div className="flex flex-wrap gap-2">
            {disease.affected_plants.map((plant, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
              >
                {plant}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
