
import React, { useState } from 'react';
import type { CopywritingResult } from '../types';
import { generateUICopy } from '../services/geminiService';
import { Loader } from './Loader';
import { Card } from './Card';
import { TONES } from '../constants';

export const UICopywriter: React.FC = () => {
  const [context, setContext] = useState('');
  const [tone, setTone] = useState(TONES[0]);
  const [copy, setCopy] = useState<CopywritingResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!context) {
      setError('Please provide context for the UI copy.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setCopy(null);

    try {
      const result = await generateUICopy(context, tone);
      setCopy(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <textarea
          value={context}
          onChange={(e) => setContext(e.target.value)}
          placeholder="e.g., A confirmation button to delete a user's account permanently."
          className="w-full p-3 bg-base-200 border border-base-300 rounded-lg focus:ring-2 focus:ring-brand-primary focus:outline-none sm:col-span-2 transition-shadow"
          rows={4}
        />
        <select
          value={tone}
          onChange={(e) => setTone(e.target.value)}
          className="w-full p-3 bg-base-200 border border-base-300 rounded-lg focus:ring-2 focus:ring-brand-primary focus:outline-none transition-shadow"
        >
          {TONES.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>
      <div className="mt-4">
        <button
          onClick={handleGenerate}
          disabled={isLoading}
          className="w-full sm:w-auto px-6 py-3 bg-brand-primary text-white font-semibold rounded-lg hover:bg-brand-secondary disabled:bg-base-300 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? <Loader /> : 'Generate Copy'}
        </button>
      </div>

      {error && <p className="mt-4 text-red-400">{error}</p>}
      
      {copy && (
        <Card className="mt-8">
          <h3 className="text-xl font-semibold text-white mb-4">Suggestions</h3>
          <ul className="list-disc list-inside space-y-2">
            {copy.suggestions.map((suggestion, i) => (
              <li key={i} className="text-content-100">{suggestion}</li>
            ))}
          </ul>
        </Card>
      )}
    </div>
  );
};
