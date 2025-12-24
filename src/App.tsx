import { useState, useEffect } from 'react';

interface ScoreData {
  overallScore: number;
  pronunciation: number;
  fluency: number;
  vocabulary: number;
  grammar: number;
}

function App() {
  const [scores, setScores] = useState<ScoreData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('http://localhost:3001/api/scores')
      .then(response => {
        if (!response.ok) {
          throw new Error('Failed to fetch scores');
        }
        return response.json();
      })
      .then(data => {
        setScores(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const getFeedback = (overallScore: number): string => {
    if (overallScore >= 8) {
      return 'Excellent performance with strong control.';
    } else if (overallScore >= 6 && overallScore <= 7) {
      return 'Good performance with minor inaccuracies.';
    } else {
      return 'Needs improvement.';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-600">Loading...</p>
      </div>
    );
  }

  if (error || !scores) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-red-600">Error: {error || 'No data available'}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Student Speaking Assessment Report</h1>

        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Summary of Scores</h2>

          <div className="mb-6">
            <p className="text-gray-600 mb-2">Overall Speaking Score</p>
            <p className="text-4xl font-bold text-gray-900">{scores.overallScore} / 9</p>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-gray-700">Pronunciation</span>
                <span className="text-gray-600">{scores.pronunciation} / 9</span>
              </div>
              <div className="w-full bg-gray-200 rounded h-4">
                <div
                  className="bg-blue-600 h-4 rounded"
                  style={{ width: `${(scores.pronunciation / 9) * 100}%` }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-gray-700">Fluency</span>
                <span className="text-gray-600">{scores.fluency} / 9</span>
              </div>
              <div className="w-full bg-gray-200 rounded h-4">
                <div
                  className="bg-blue-600 h-4 rounded"
                  style={{ width: `${(scores.fluency / 9) * 100}%` }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-gray-700">Vocabulary</span>
                <span className="text-gray-600">{scores.vocabulary} / 9</span>
              </div>
              <div className="w-full bg-gray-200 rounded h-4">
                <div
                  className="bg-blue-600 h-4 rounded"
                  style={{ width: `${(scores.vocabulary / 9) * 100}%` }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-gray-700">Grammar</span>
                <span className="text-gray-600">{scores.grammar} / 9</span>
              </div>
              <div className="w-full bg-gray-200 rounded h-4">
                <div
                  className="bg-blue-600 h-4 rounded"
                  style={{ width: `${(scores.grammar / 9) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Descriptive Feedback</h2>
          <p className="text-gray-700">{getFeedback(scores.overallScore)}</p>
        </div>
      </div>
    </div>
  );
}

export default App;
