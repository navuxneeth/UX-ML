
import React, { useState } from 'react';
import type { Persona } from '../types';
import { generatePersona } from '../services/geminiService';
import { Loader } from './Loader';
import { Card } from './Card';

export const PersonaGenerator: React.FC = () => {
  const [description, setDescription] = useState('');
  const [persona, setPersona] = useState<Persona | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!description) {
      setError('Please provide a description for the persona.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setPersona(null);

    try {
      const result = await generatePersona(description);
      setPersona(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <div className="space-y-4">
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="e.g., A busy working mother who needs to plan healthy family meals quickly."
          className="w-full p-3 bg-base-200 border border-base-300 rounded-lg focus:ring-2 focus:ring-brand-primary focus:outline-none transition-shadow"
          rows={4}
        />
        <button
          onClick={handleGenerate}
          disabled={isLoading}
          className="w-full sm:w-auto px-6 py-3 bg-brand-primary text-white font-semibold rounded-lg hover:bg-brand-secondary disabled:bg-base-300 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? <Loader /> : 'Generate Persona'}
        </button>
      </div>

      {error && <p className="mt-4 text-red-400">{error}</p>}

      {persona && (
        <Card className="mt-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                <div className="md:col-span-1 flex justify-center">
                    <img src={persona.imageUrl} alt={persona.name} className="w-48 h-48 rounded-full object-cover border-4 border-base-300 shadow-lg"/>
                </div>
                <div className="md:col-span-2">
                    <h2 className="text-3xl font-bold text-white">{persona.name}, {persona.age}</h2>
                    <p className="text-brand-secondary font-medium text-lg">{persona.occupation}</p>
                    <p className="mt-4 text-content-100">{persona.bio}</p>
                </div>
            </div>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <h3 className="text-xl font-semibold text-white mb-2">Goals</h3>
                    <ul className="list-disc list-inside space-y-1 text-content-100">
                        {persona.goals.map((goal, i) => <li key={i}>{goal}</li>)}
                    </ul>
                </div>
                 <div>
                    <h3 className="text-xl font-semibold text-white mb-2">Frustrations</h3>
                    <ul className="list-disc list-inside space-y-1 text-content-100">
                        {persona.frustrations.map((frustration, i) => <li key={i}>{frustration}</li>)}
                    </ul>
                </div>
            </div>
        </Card>
      )}
    </div>
  );
};
