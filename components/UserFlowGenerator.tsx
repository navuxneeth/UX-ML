
import React, { useState } from 'react';
import type { UserFlowStep } from '../types';
import { generateUserFlow } from '../services/geminiService';
import { Loader } from './Loader';
import { Card } from './Card';

export const UserFlowGenerator: React.FC = () => {
  const [task, setTask] = useState('');
  const [flow, setFlow] = useState<UserFlowStep[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!task) {
      setError('Please describe the user task.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setFlow(null);

    try {
      const result = await generateUserFlow(task);
      setFlow(result);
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
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="e.g., Booking a flight for a holiday."
          className="w-full p-3 bg-base-200 border border-base-300 rounded-lg focus:ring-2 focus:ring-brand-primary focus:outline-none transition-shadow"
          rows={3}
        />
        <button
          onClick={handleGenerate}
          disabled={isLoading}
          className="w-full sm:w-auto px-6 py-3 bg-brand-primary text-white font-semibold rounded-lg hover:bg-brand-secondary disabled:bg-base-300 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? <Loader /> : 'Generate User Flow'}
        </button>
      </div>

      {error && <p className="mt-4 text-red-400">{error}</p>}
      
      {flow && (
        <div className="mt-8 space-y-4">
          {flow.map((step) => (
            <Card key={step.step}>
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-brand-primary rounded-full flex items-center justify-center text-white font-bold text-xl">
                  {step.step}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white">{step.title}</h3>
                  <p className="text-content-200 mt-1">{step.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
