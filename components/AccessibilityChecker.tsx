
import React, { useState } from 'react';
import type { AccessibilityResult } from '../types';
import { checkAccessibility } from '../services/geminiService';
import { Loader } from './Loader';
import { Card } from './Card';

export const AccessibilityChecker: React.FC = () => {
  const [html, setHtml] = useState('');
  const [result, setResult] = useState<AccessibilityResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!html) {
      setError('Please provide an HTML snippet to check.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const analysis = await checkAccessibility(html);
      setResult(analysis);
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
          value={html}
          onChange={(e) => setHtml(e.target.value)}
          placeholder="Paste your HTML snippet here..."
          className="w-full p-3 bg-base-200 border border-base-300 rounded-lg focus:ring-2 focus:ring-brand-primary focus:outline-none font-mono text-sm transition-shadow"
          rows={10}
        />
        <button
          onClick={handleGenerate}
          disabled={isLoading}
          className="w-full sm:w-auto px-6 py-3 bg-brand-primary text-white font-semibold rounded-lg hover:bg-brand-secondary disabled:bg-base-300 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? <Loader /> : 'Check Accessibility'}
        </button>
      </div>

      {error && <p className="mt-4 text-red-400">{error}</p>}
      
      {result && (
        <div className="mt-8">
          {result.issues.length > 0 ? (
            <div className="space-y-4">
              {result.issues.map((issue, i) => (
                <Card key={i}>
                  <h3 className="text-xl font-semibold text-white">{issue.issueTitle}</h3>
                  <p className="text-sm font-medium text-yellow-400 mt-1">Violates: {issue.violates}</p>
                  <p className="text-content-200 mt-2">{issue.explanation}</p>
                  <div className="mt-4">
                    <h4 className="font-semibold text-content-100 mb-2">Suggested Fix:</h4>
                    <pre className="bg-base-100 p-3 rounded-md overflow-x-auto">
                      <code className="text-sm text-green-400">{issue.suggestedCode}</code>
                    </pre>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="mt-8">
              <h3 className="text-xl font-semibold text-green-400">No issues found!</h3>
              <p className="text-content-200 mt-2">The provided HTML snippet appears to be accessible based on the analysis.</p>
            </Card>
          )}
        </div>
      )}
    </div>
  );
};
