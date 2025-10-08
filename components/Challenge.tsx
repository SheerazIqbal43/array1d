
import React, { useState } from 'react';
import { evaluateChallengeCode } from '../services/geminiService';
import { Challenge as ChallengeType } from '../types';

const challenges: ChallengeType[] = [
  { id: '1', title: 'Find Max Element in 1D Array', description: 'Write a C function to find the largest element in a given 1D integer array.' },
  { id: '2', title: 'Sum of 2D Array Elements', description: 'Write a C function that calculates the sum of all elements in a 2x3 integer matrix.' },
  { id: '3', title: 'Transpose a Matrix', description: 'Write C code to transpose a 3x3 matrix. (Swap rows with columns).' },
];

const Challenge: React.FC = () => {
  const [selectedChallenge, setSelectedChallenge] = useState<ChallengeType>(challenges[0]);
  const [userCode, setUserCode] = useState('');
  const [feedback, setFeedback] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    if (!userCode.trim()) {
      setFeedback('Please write some code before submitting.');
      return;
    }
    setIsLoading(true);
    setFeedback('');
    try {
      const result = await evaluateChallengeCode(selectedChallenge.description, userCode);
      setFeedback(result);
    } catch (error) {
      console.error(error);
      setFeedback('An error occurred while evaluating your code.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleChallengeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const challenge = challenges.find(c => c.id === e.target.value);
    if (challenge) {
      setSelectedChallenge(challenge);
      setUserCode('');
      setFeedback('');
    }
  };

  return (
    <div className="p-6 bg-sky-100 rounded-lg shadow-lg">
      <h2 className="text-3xl font-bold text-sky-800 mb-4">Challenge Mode</h2>
      <div className="mb-4">
        <label htmlFor="challenge-select" className="block text-lg font-medium text-gray-700 mb-2">
          Select a Challenge:
        </label>
        <select
          id="challenge-select"
          value={selectedChallenge.id}
          onChange={handleChallengeChange}
          className="w-full p-3 bg-white border border-sky-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500"
        >
          {challenges.map(c => (
            <option key={c.id} value={c.id}>{c.title}</option>
          ))}
        </select>
      </div>

      <div className="bg-white p-4 rounded-lg border border-sky-200 mb-4">
        <h3 className="text-xl font-semibold text-sky-700">Challenge Description</h3>
        <p className="mt-2 text-gray-600">{selectedChallenge.description}</p>
      </div>

      <div className="mb-4">
        <label htmlFor="code-editor" className="block text-lg font-medium text-gray-700 mb-2">
          Your C Code:
        </label>
        <textarea
          id="code-editor"
          rows={10}
          value={userCode}
          onChange={(e) => setUserCode(e.target.value)}
          placeholder="void yourFunction(...) {\n  // Your code here\n}"
          className="w-full p-3 font-mono text-sm bg-gray-800 text-green-300 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>

      <button
        onClick={handleSubmit}
        disabled={isLoading}
        className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-4 rounded-md transition-transform transform hover:scale-105 disabled:bg-gray-400 disabled:cursor-not-allowed"
      >
        {isLoading ? 'Evaluating...' : 'Submit for Feedback'}
      </button>

      {feedback && (
        <div className={`mt-6 p-4 rounded-md ${feedback.startsWith('Correct:') ? 'bg-green-100 border-green-400' : 'bg-orange-200 border-orange-400'} border`}>
          <h4 className="text-lg font-semibold text-gray-800 mb-2">AI Feedback:</h4>
          <pre className="whitespace-pre-wrap font-sans text-gray-700">{feedback}</pre>
        </div>
      )}
    </div>
  );
};

export default Challenge;
